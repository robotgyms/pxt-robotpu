/*
 * Bounded I2C driver for the Robot PU external bus.
 *
 * codal's NRF52I2C::waitForStop() spins forever when the TWIM SHORTS
 * errata workaround keeps re-arming (locked=0 resets) on a latched
 * EVENTS_LASTTX — triggered by a slave brownout mid-write or heavy
 * background IRQ load. Every extension I2C call (servo board, CogniCap,
 * amp, battery) funnels through the wrappers in robotpu.ts, so swapping
 * pins.i2c* for these bounded shims fixes the whole bus at once.
 *
 * Worst case is now a ~50ms scheduler pause per transaction instead of a
 * freeze: on timeout the bus is reset and the proven 9-SCL-pulse unstick
 * runs, so a slave that browns out mid-transaction gets released without
 * a reboot. Callers see DEVICE_I2C_ERROR and can retry or degrade.
 *
 * Internal sensors (LSM303 etc.) live on the other bus and are untouched.
 */

#include "pxt.h"
#include "nrf.h"
#include "hal/nrf_twim.h"

using namespace pxt;

namespace pupro {

// micro:bit V2 edge-connector I2C (edge pins 19/20) — codal-microbit-v2
// MicroBitIO.h MICROBIT_PIN_EXT_SCL / MICROBIT_PIN_EXT_SDA.
#define PU_I2C_SCL_PIN 26   // P0.26
#define PU_I2C_SDA_PIN 32   // P1.00 (port 1 => pin id + 32)

// Hard cap per transaction. A servo write is ~100us at 100kHz; the cap
// poll reads ~20 bytes. 50ms is generous headroom yet far below human
// perception of a "freeze".
#define PU_I2C_WAIT_US 50000

// Bounded stand-in for the codal SHORTS errata workaround: kick STOP /
// SUSPEND manually when LASTTX latched but the short didn't fire.
#define PU_I2C_ERRATA_RETRIES 3

static NRF_TWIM_Type *bus = NULL;

static void pinDelay() {
    for (volatile int i = 0; i < 1000; i++)
        ;
}

// Releases a slave holding the bus mid-transaction: 9 SCL clocks so it
// can finish its byte, then a STOP condition. Cannot help if the slave
// holds SCL low — that needs a slave power-cycle. Shared with
// watchdog.cpp's static-init early unstick.
void unstickExtBus() {
    NRF_P0->PIN_CNF[PU_I2C_SCL_PIN] =
        (GPIO_PIN_CNF_DIR_Input << GPIO_PIN_CNF_DIR_Pos) |
        (GPIO_PIN_CNF_PULL_Pullup << GPIO_PIN_CNF_PULL_Pos);
    NRF_P1->PIN_CNF[PU_I2C_SDA_PIN - 32] =
        (GPIO_PIN_CNF_DIR_Input << GPIO_PIN_CNF_DIR_Pos) |
        (GPIO_PIN_CNF_PULL_Pullup << GPIO_PIN_CNF_PULL_Pos);
    NRF_P0->OUTCLR = (1 << PU_I2C_SCL_PIN);
    NRF_P1->OUTCLR = (1 << (PU_I2C_SDA_PIN - 32));
    pinDelay();

    bool sdaLow = !(NRF_P1->IN & (1 << (PU_I2C_SDA_PIN - 32)));
    bool sclLow = !(NRF_P0->IN & (1 << PU_I2C_SCL_PIN));
    if (!sdaLow && !sclLow)
        return;

    for (int i = 0; i < 9; i++) {
        NRF_P0->DIRSET = (1 << PU_I2C_SCL_PIN);   // drive SCL low
        pinDelay();
        NRF_P0->DIRCLR = (1 << PU_I2C_SCL_PIN);   // release SCL high
        pinDelay();
    }
    NRF_P1->DIRSET = (1 << (PU_I2C_SDA_PIN - 32));  // SDA low
    pinDelay();
    NRF_P1->DIRCLR = (1 << (PU_I2C_SDA_PIN - 32));  // release => STOP
    pinDelay();
}

// codal allocates I2CM peripherals in construction order: internal _i2c
// gets instance 0, external uBit.i2c gets instance 1 (TWIM1). Match by
// PSEL if codal already configured it, else take TWIM1 and configure it.
static NRF_TWIM_Type *claimBus() {
    if (bus)
        return bus;
    bus = (NRF_TWIM0->PSEL.SCL == PU_I2C_SCL_PIN) ? (NRF_TWIM_Type *)NRF_TWIM0
                                                : (NRF_TWIM_Type *)NRF_TWIM1;
    bus->ENABLE = TWIM_ENABLE_ENABLE_Disabled << TWIM_ENABLE_ENABLE_Pos;
    bus->PSEL.SCL = PU_I2C_SCL_PIN;
    bus->PSEL.SDA = PU_I2C_SDA_PIN;
    bus->FREQUENCY = TWIM_FREQUENCY_FREQUENCY_K100;
    bus->SHORTS = 0;
    bus->ENABLE = TWIM_ENABLE_ENABLE_Enabled << TWIM_ENABLE_ENABLE_Pos;
    return bus;
}

static void clearEvents() {
    bus->EVENTS_STOPPED = 0;
    bus->EVENTS_ERROR = 0;
    bus->EVENTS_LASTTX = 0;
    bus->EVENTS_LASTRX = 0;
    bus->EVENTS_TXSTARTED = 0;
    bus->EVENTS_RXSTARTED = 0;
}

// Bounded version of NRF52I2C::waitForStop(): the same errata kicks but
// capped, and any over-run falls into recover() instead of looping
// forever. Returns DEVICE_OK when `event` latches in time.
static int waitEvent(volatile uint32_t *event, uint32_t shortMask) {
    int kicked = 0;
    for (int i = 0; i < PU_I2C_WAIT_US / 10; i++) {
        if (*event)
            return DEVICE_OK;
        if (bus->EVENTS_ERROR)
            return DEVICE_I2C_ERROR;
        if (i >= 10 && kicked < PU_I2C_ERRATA_RETRIES && bus->EVENTS_LASTTX &&
            (bus->SHORTS & shortMask) && !*event) {
            bus->TASKS_STOP = (shortMask & NRF_TWIM_SHORT_LASTTX_STOP_MASK) ? 1 : 0;
            bus->TASKS_SUSPEND = (shortMask & NRF_TWIM_SHORT_LASTTX_SUSPEND_MASK) ? 1 : 0;
            kicked++;
        }
        target_wait_us(10);
    }
    return DEVICE_I2C_ERROR;
}

// Fault path: STOP, then drop the peripheral, bit-bang the unstick, and
// restore. Leaves the bus ready for the next call instead of wedged.
static void recover() {
    uint32_t err = bus->ERRORSRC;
    bus->ERRORSRC = err;
    bus->EVENTS_ERROR = 0;
    bus->TASKS_RESUME = 1;
    bus->TASKS_STOP = 1;
    for (int i = 0; i < 1000 && !bus->EVENTS_STOPPED; i++)
        target_wait_us(10);
    bus->ENABLE = TWIM_ENABLE_ENABLE_Disabled << TWIM_ENABLE_ENABLE_Pos;
    unstickExtBus();
    bus->PSEL.SCL = PU_I2C_SCL_PIN;
    bus->PSEL.SDA = PU_I2C_SDA_PIN;
    bus->SHORTS = 0;
    bus->ENABLE = TWIM_ENABLE_ENABLE_Enabled << TWIM_ENABLE_ENABLE_Pos;
}

/**
 * Bounded replacement for pins.i2cWriteBuffer on the external bus.
 * `address` is the 7-bit slave address, same convention as pins.i2c*.
 */
//%
int i2cWriteBuffer(int address, Buffer buf, bool repeated = false) {
    claimBus();
    nrf_twim_address_set(bus, address & 0x7f);
    clearEvents();
    nrf_twim_tx_buffer_set(bus, buf->data, buf->length);
    nrf_twim_shorts_set(bus, repeated ? NRF_TWIM_SHORT_LASTTX_SUSPEND_MASK
                                     : NRF_TWIM_SHORT_LASTTX_STOP_MASK);
    nrf_twim_task_trigger(bus, NRF_TWIM_TASK_STARTTX);
    if (bus->EVENTS_SUSPENDED) {
        nrf_twim_task_trigger(bus, NRF_TWIM_TASK_RESUME);
        bus->EVENTS_SUSPENDED = 0;
    }
    int res = waitEvent(repeated ? &bus->EVENTS_SUSPENDED : &bus->EVENTS_STOPPED,
                        repeated ? NRF_TWIM_SHORT_LASTTX_SUSPEND_MASK
                                 : NRF_TWIM_SHORT_LASTTX_STOP_MASK);
    if (res != DEVICE_OK)
        recover();
    return res;
}

/**
 * Bounded replacement for pins.i2cReadBuffer on the external bus.
 */
//%
Buffer i2cReadBuffer(int address, int size, bool repeated = false) {
    Buffer out = pins::createBuffer(size);
    if (size <= 0)
        return out;
    claimBus();
    nrf_twim_address_set(bus, address & 0x7f);
    clearEvents();
    nrf_twim_rx_buffer_set(bus, out->data, size);
    nrf_twim_shorts_set(bus, repeated ? 0 : NRF_TWIM_SHORT_LASTRX_STOP_MASK);
    nrf_twim_task_trigger(bus, NRF_TWIM_TASK_STARTRX);
    if (bus->EVENTS_SUSPENDED) {
        nrf_twim_task_trigger(bus, NRF_TWIM_TASK_RESUME);
        bus->EVENTS_SUSPENDED = 0;
    }
    int res;
    if (!repeated) {
        res = waitEvent(&bus->EVENTS_STOPPED, NRF_TWIM_SHORT_LASTRX_STOP_MASK);
    } else {
        res = waitEvent(&bus->EVENTS_LASTRX, 0);
        if (res == DEVICE_OK) {
            nrf_twim_task_trigger(bus, NRF_TWIM_TASK_SUSPEND);
            res = waitEvent(&bus->EVENTS_SUSPENDED,
                            NRF_TWIM_SHORT_LASTTX_SUSPEND_MASK);
        }
    }
    if (res != DEVICE_OK) {
        recover();
        return pins::createBuffer(0);
    }
    return out;
}

}
