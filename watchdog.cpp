/*
 * Hardware + progress watchdog for the Robot PU platform.
 *
 * Layer 1 — nRF52 WDT: armed in a C++ static initializer, before ANY
 * TypeScript top-level code — that wins the first-arm race against
 * pxt-robotpu-voice's startWatchdog(5), which would otherwise lock the
 * config with HALT set (pausing the WDT exactly when a halted CPU needs
 * it). A feeder fiber keeps RR0 reloaded while the scheduler lives.
 *
 * Layer 2 — progress watcher: a fiber that resets the chip when an
 * armed channel stops beating. Channels mirror watchdogHeartbeat() in
 * robotpu.ts — WD_CH_MAIN (soul loop), WD_CH_CAP (CogniCap poll),
 * WD_CH_GAIT (state-machine tick, beats inside updateStates() so every
 * robot gets coverage for free). A channel arms on its first beat and
 * disarms via wdRelease() for loops that legitimately shut down. The
 * watcher itself never touches serial or I2C so the wedge cannot park
 * it; target_reset() is the same reset control.reset() performs.
 *
 * The static initializer also runs the 9-SCL-pulse bus unstick while the
 * pins are still plain GPIO — before the TWI driver claims them — so a
 * slave that died holding the bus can't park the next boot.
 */

#include "pxt.h"
#include "nrf.h"

using namespace pxt;

namespace pupro {

// Defined in i2c.cpp — shared 9-pulse unstick for the external bus.
void unstickExtBus();

#define PUWD_WDT_SECONDS 3
#define PUWD_STALL_MS 2500
#define PUWD_BOOT_GRACE_MS 30000
#define PUWD_CHANNELS 4

static volatile uint32_t beats[PUWD_CHANNELS];
static volatile uint32_t armed = 0; // bitmask of armed channels
static volatile bool everBeat = false;
static uint32_t startedAt = 0;
static bool feederStarted = false;
static bool watcherStarted = false;

// Feeds RR0 forever — proves the scheduler runs. If it stops, WDT bites.
static void wdtFeeder(void *) {
    while (true) {
        NRF_WDT->RR[0] = WDT_RR_RR_Reload;
        fiber_sleep(250);
    }
}

// Reboot-reason marker: POWER.GPREGRET survives a soft reset, so the next
// boot can read why the chip reset. Codes: 0 = clean, 1 = cap poll stall,
// 2 = cap wedged handlers, 128+channel = progress-WD channel silence,
// 144 = boot-grace timeout.
static void markReset(uint32_t code) {
    NRF_POWER->GPREGRET = code;
}

// Resets the chip when an armed channel parks, or when nothing ever
// beats within the boot grace window (a parked boot fiber).
static void watcher(void *) {
    while (true) {
        fiber_sleep(250);
        uint32_t now = system_timer_current_time();
        for (int i = 0; i < PUWD_CHANNELS; i++) {
            if ((armed & (1 << i)) && now - beats[i] > PUWD_STALL_MS) {
                markReset(0x80 + i);
                target_reset();
            }
        }
        if (!everBeat && now - startedAt > PUWD_BOOT_GRACE_MS) {
            markReset(0x90);
            target_reset();
        }
    }
}

static void startWatcher() {
    target_disable_irq();
    bool start = !watcherStarted;
    watcherStarted = true;
    target_enable_irq();
    if (start) {
        startedAt = system_timer_current_time();
        create_fiber(watcher, NULL);
    }
}

// Arm the WDT unless it is already running — config registers lock once
// it starts, so the first arm since power-on wins.
static void armWdt(int seconds) {
    if (seconds < 3) seconds = 3;
    if (seconds > 120) seconds = 120;
    if (!(NRF_WDT->RUNSTATUS & WDT_RUNSTATUS_RUNSTATUS_Msk)) {
        NRF_WDT->RREN = WDT_RREN_RR0_Msk;
        // SLEEP only — no HALT. HALT pauses the WDT while the CPU is
        // halted, which is exactly the freeze mode this exists for: a
        // halted chip would pause its own watchdog and stay dead forever.
        // (Trade-off: SWD debug/flash sessions now trip the WDT.)
        NRF_WDT->CONFIG = WDT_CONFIG_SLEEP_Msk;
        NRF_WDT->CRV = seconds * 32768;
        NRF_WDT->TASKS_START = 1;
    }
    target_disable_irq();
    bool start = !feederStarted;
    feederStarted = true;
    target_enable_irq();
    if (start)
        create_fiber(wdtFeeder, NULL);
}

// Runs before ALL TypeScript top-level code: arms the WDT with the
// no-HALT config (beating voice's top-level arm to the config lock) and
// unstucks the external bus while its pins are still plain GPIO.
namespace {
struct EarlyWdtArm {
    EarlyWdtArm() {
        if (!(NRF_WDT->RUNSTATUS & WDT_RUNSTATUS_RUNSTATUS_Msk)) {
            NRF_CLOCK->TASKS_LFCLKSTART = 1;
            NRF_WDT->RREN = WDT_RREN_RR0_Msk;
            NRF_WDT->CONFIG = WDT_CONFIG_SLEEP_Msk;
            NRF_WDT->CRV = PUWD_WDT_SECONDS * 32768;
            NRF_WDT->TASKS_START = 1;
        }
        unstickExtBus();
    }
};
static EarlyWdtArm earlyWdtArm;
}

/**
 * Arm the WDT and start its feeder only — no progress watcher. Called
 * from the extension's own top-level so the WDT stays fed even when a
 * program includes the extension but never starts the robot.
 */
//%
void wdFeed() {
    armWdt(PUWD_WDT_SECONDS);
}

/**
 * Start the WDT feeder + progress watcher. Idempotent; called from
 * robot.start() — and from a soul's boot sequence for boot-park coverage.
 */
//%
void wdStart() {
    armWdt(PUWD_WDT_SECONDS);
    startWatcher();
}

/**
 * Report channel alive; call once per loop iteration. The first call
 * arms the channel and lazily starts the watcher.
 */
//%
void wdBeat(int channel) {
    if (channel < 0 || channel >= PUWD_CHANNELS)
        return;
    beats[channel] = system_timer_current_time();
    armed |= (1 << channel);
    everBeat = true;
    startWatcher();
}

/**
 * Disarm a channel — for loops that legitimately shut down (e.g.
 * stopCogniCap), so their silence doesn't trigger a reset.
 */
//%
void wdRelease(int channel) {
    if (channel >= 0 && channel < PUWD_CHANNELS)
        armed &= ~(1 << channel);
}

/**
 * Mark the reboot reason — for TS-level reset paths (cap poll stall,
 * wedged handlers) so they identify themselves like the watcher does.
 */
//%
void rebootMark(int code) {
    markReset((uint32_t)code);
}

/**
 * Read and clear the reboot reason from the previous reset.
 * 0 = clean boot / power cycle.
 */
//%
int rebootReason() {
    int r = (int)(NRF_POWER->GPREGRET & 0xFF);
    NRF_POWER->GPREGRET = 0;
    return r;
}

}
