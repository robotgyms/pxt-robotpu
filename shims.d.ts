// Auto-generated. Do not edit.
declare namespace pupro {

    /**
     * Bounded replacement for pins.i2cWriteBuffer on the external bus.
     * `address` is the 7-bit slave address, same convention as pins.i2c*.
     */
    //% repeated.defl=0 shim=pupro::i2cWriteBuffer
    function i2cWriteBuffer(address: int32, buf: Buffer, repeated?: boolean): int32;

    /**
     * Bounded replacement for pins.i2cReadBuffer on the external bus.
     */
    //% repeated.defl=0 shim=pupro::i2cReadBuffer
    function i2cReadBuffer(address: int32, size: int32, repeated?: boolean): Buffer;
}
declare namespace pupro {

    /**
     * Arm the WDT and start its feeder only — no progress watcher. Called
     * from the extension's own top-level so the WDT stays fed even when a
     * program includes the extension but never starts the robot.
     */
    //% shim=pupro::wdFeed
    function wdFeed(): void;

    /**
     * Start the WDT feeder + progress watcher. Idempotent; called from
     * robot.start() — and from a soul's boot sequence for boot-park coverage.
     */
    //% shim=pupro::wdStart
    function wdStart(): void;

    /**
     * Report channel alive; call once per loop iteration. The first call
     * arms the channel and lazily starts the watcher.
     */
    //% shim=pupro::wdBeat
    function wdBeat(channel: int32): void;

    /**
     * Disarm a channel — for loops that legitimately shut down (e.g.
     * stopCogniCap), so their silence doesn't trigger a reset.
     */
    //% shim=pupro::wdRelease
    function wdRelease(channel: int32): void;

    /**
     * Mark the reboot reason — for TS-level reset paths (cap poll stall,
     * wedged handlers) so they identify themselves like the watcher does.
     */
    //% shim=pupro::rebootMark
    function rebootMark(code: int32): void;

    /**
     * Read and clear the reboot reason from the previous reset.
     * 0 = clean boot / power cycle.
     */
    //% shim=pupro::rebootReason
    function rebootReason(): int32;
}

// Auto-generated. Do not edit. Really.
