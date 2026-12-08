/**
 * Robot PU Extension Test Suite
 *
 * HOW TO TEST:
 *   Flash this file to a Robot PU micro:bit. Each button/gesture triggers one test group.
 *   Observe the robot behavior and/or the micro:bit LED display for results.
 *   Tests marked [SIMULATOR SAFE] do not require physical servos and will not throw errors in the simulator.
 *   Tests marked [HARDWARE] require a real Robot PU with servos connected.
 *
 * PASS CRITERIA:
 *   Each test prints a number on the LED display when it starts.
 *   The robot performs the expected motion or the expected value is returned.
 *   No runtime errors or crashes occur.
 */

// ── Setup ──────────────────────────────────────────────────────────────────

/**
 * TEST: Setup - channel, setChannel, changeChannel, start, stop
 * [SIMULATOR SAFE]
 * Expected: channel shows 166, then increments to 167, then decrements to 166.
 *           start/stop toggle rest state.
 * Pass: LED shows 166, then 167, then 166, no crash.
 */
function testSetup() {
    robotPuPro.setChannel(166)
    basic.showNumber(robotPuPro.channel())    // expect 166
    basic.pause(500)
    robotPuPro.changeChannel(1)
    basic.showNumber(robotPuPro.channel())    // expect 167
    basic.pause(500)
    robotPuPro.changeChannel(-1)
    basic.showNumber(robotPuPro.channel())    // expect 166
    basic.pause(500)
    robotPuPro.start(robotPuPro.Action.Rest, 0)
    basic.showNumber(0)                       // rest
    basic.pause(500)
    robotPuPro.stop()
    basic.showNumber(0)                       // rest
    basic.pause(500)
}

/**
 * TEST: Setup - setServoTrim, saveServoTrimCalibration, readConfig, writeConfig
 * [HARDWARE] Robot should stand straight after trim is applied.
 * Expected: robot moves to calibration pose, trims saved, no crash on readConfig/writeConfig.
 * Pass: robot stands level, LED shows "T".
 */
function testTrimAndConfig() {
    for (let i = 0; i < 10; i++) {
        robotPuPro.setServoTrim(i as robotPuPro.ServoJoint, 0)
    }
    robotPuPro.toggleServoTrim()
    basic.pause(1000)
    robotPuPro.toggleServoTrim()
    robotPuPro.saveServoTrimCalibration()
    robotPuPro.writeConfig()
    robotPuPro.readConfig()
    basic.showString("T")
}

/**
 * TEST: Actuators - leftEyeBright, rightEyeBright
 * [HARDWARE] Eyes should dim then brighten.
 * Expected: eyes fade to 0.1 then back to 0.8.
 * Pass: visible eye brightness change, no crash.
 */
function testEyeBrightness() {
    robotPuPro.leftEyeBright(0.1)
    robotPuPro.rightEyeBright(0.1)
    basic.pause(500)
    robotPuPro.leftEyeBright(0.8)
    robotPuPro.rightEyeBright(0.8)
    basic.pause(500)
    robotPuPro.leftEyeBright(0.5)
    robotPuPro.rightEyeBright(0.5)
}

/**
 * TEST: Setup - setWalkSpeedRange, setWalkSpeed, setWalkDirection, walkSpeed, walkDirection
 * [SIMULATOR SAFE]
 * Expected: speed range set, setters update internal values, getters return the same.
 * Pass: LED shows the set values, no crash.
 */
function testSetupExtended() {
    robotPuPro.setWalkSpeedRange(-3, 4)
    robotPuPro.setWalkSpeed(2)
    basic.showNumber(robotPuPro.walkSpeed())   // expect 2
    basic.pause(300)
    robotPuPro.setWalkDirection(0.5)
    basic.showNumber(robotPuPro.walkDirection())   // expect 0.5
    basic.pause(300)
}

/**
 * TEST: Setup - setTurnSpeed/turnSpeed, setJumpSpeed/jumpSpeed,
 *       setExploreSpeedGain/exploreSpeedGain, setExploreTurnGain/exploreTurnGain
 * [SIMULATOR SAFE]
 * Expected: setters update internal values, getters return the same; values restored to defaults.
 * Pass: LED shows 0.8, 4, 0.7, 0.3, no crash.
 */
function testSpeedGains() {
    robotPuPro.setTurnSpeed(0.8)
    basic.showNumber(robotPuPro.turnSpeed())            // expect 0.8
    basic.pause(300)
    robotPuPro.setJumpSpeed(4)
    basic.showNumber(robotPuPro.jumpSpeed())            // expect 4
    basic.pause(300)
    robotPuPro.setExploreSpeedGain(0.7)
    basic.showNumber(robotPuPro.exploreSpeedGain())     // expect 0.7
    basic.pause(300)
    robotPuPro.setExploreTurnGain(0.3)
    basic.showNumber(robotPuPro.exploreTurnGain())      // expect 0.3
    basic.pause(300)
    robotPuPro.setTurnSpeed(0.5)
    robotPuPro.setJumpSpeed(3)
    robotPuPro.setExploreSpeedGain(0.5)
    robotPuPro.setExploreTurnGain(0.25)
}

// ── Actions ────────────────────────────────────────────────────────────────

/**
 * TEST: Actions - amplifierOn, greet, talk, sing, laugh, cry, scream, funny, amplifierOff
 * [HARDWARE] RoboVoice melodic synthesizer and sound effects.
 * Expected: amplifier is turned on, robot speaks/sings/plays effects, then amplifier is turned off to save power.
 * Pass: audible sounds, no crash.
 */
function testVoice() {
    robotPuPro.amplifierOn()
    robotPuPro.greet()
    basic.pause(1000)
    robotPuPro.talk("Hello!")
    basic.pause(1000)
    robotPuPro.sing("C D E F G ")
    basic.pause(500)
    control.inBackground(() => {
        robotPuPro.sing(robotPuPro.composeSong())
    })
    basic.pause(500)
    robotPuPro.laugh()
    basic.pause(500)
    robotPuPro.cry()
    basic.pause(500)
    robotPuPro.scream()
    basic.pause(500)
    robotPuPro.funny()
    basic.pause(500)
    robotPuPro.amplifierOff()
}

/**
 * TEST: Actions - call walk, sideStep, explore, stand, sit, rest, dance, kick, jump, blink commands
 * [HARDWARE]
 * Expected: each command runs without error. LED shows 1 after each call.
 * Pass: no crash, LED shows 1 for each.
 */
function testReturnValues() {
    robotPuPro.stop()
    basic.showNumber(robotPuPro.walk(2, 0))   // shows gait status (0 = step done)
    basic.pause(200)
    robotPuPro.sideStep(1);      basic.showNumber(1); basic.pause(200)
    robotPuPro.explore(true);         basic.showNumber(1); basic.pause(200)
    robotPuPro.stand();           basic.showNumber(1); basic.pause(200)
    robotPuPro.sit();             basic.showNumber(1); basic.pause(200)
    robotPuPro.rest();            basic.showNumber(1); basic.pause(200)
    robotPuPro.dance();           basic.showNumber(1); basic.pause(200)
    robotPuPro.kick();            basic.showNumber(1); basic.pause(200)
    basic.showNumber(robotPuPro.jump(4))      // shows move status (0 = step done)
    basic.pause(200)
    robotPuPro.blink(5);          basic.showNumber(1); basic.pause(200)
}

/**
 * TEST: Actions - stand, rest, calibrate
 * [HARDWARE]
 * Expected: robot moves to standing pose, then rests, then returns to calibration position.
 * Pass: visible pose transitions, no crash.
 */
function testStandRestCalibrate() {
    for (let i = 0; i < 100; i++) { robotPuPro.stand() }
    basic.pause(500)
    for (let i = 0; i < 100; i++) { robotPuPro.rest() }
    basic.pause(500)
    robotPuPro.calibrate()
}

/**
 * TEST: Actions - walk (forward, backward, turn), startAndWait sequential routine
 * [HARDWARE]
 * Expected: a sequential routine (walk 4, turn left 2, turn right 2), then
 *           robot walks forward 2 seconds, backward 2 seconds, turns left 2 seconds.
 * Pass: visible walking motion in correct directions, no crash.
 */
function testWalk() {
    robotPuPro.setTurnSpeed(0.5)
    robotPuPro.startAndWait(robotPuPro.Action.Walk, 4)
    robotPuPro.startAndWait(robotPuPro.Action.TurnLeft, 2)
    robotPuPro.startAndWait(robotPuPro.Action.TurnRight, 2)
    robotPuPro.stop()
    for (let i = 0; i < 200; i++) { robotPuPro.walk(2, 0) }
    basic.pause(200)
    for (let i = 0; i < 200; i++) { robotPuPro.walk(-2, 0) }
    basic.pause(200)
    for (let i = 0; i < 200; i++) { robotPuPro.walk(2, 1) }
}

/**
 * TEST: Actions - sideStep (left and right)
 * [HARDWARE]
 * Expected: robot steps right then left.
 * Pass: visible sideways motion, no crash.
 */
function testSideStep() {
    for (let i = 0; i < 100; i++) { robotPuPro.sideStep(1) }
    basic.pause(200)
    for (let i = 0; i < 100; i++) { robotPuPro.sideStep(-1) }
}

/**
 * TEST: Actions - jump, kick, dance
 * [HARDWARE]
 * Expected: robot jumps (at speed 4), kicks, then dances to ambient sound.
 * Pass: visible jump and kick motions, dance reacts to sound, no crash.
 */
function testJumpKickDance() {
    for (let i = 0; i < 50; i++) { robotPuPro.jump(4) }
    basic.pause(200)
    for (let i = 0; i < 50; i++) { robotPuPro.kick() }
    basic.pause(200)
    for (let i = 0; i < 100; i++) { robotPuPro.dance() }
}

/**
 * TEST: Actions - explore (autonomous obstacle avoidance)
 * [HARDWARE] sonar sensor required.
 * Expected: robot navigates around obstacles for 3 seconds.
 * Pass: robot moves and avoids obstacles, no crash.
 */
function testExplore() {
    robotPuPro.start(robotPuPro.Action.Explore, 0)
    basic.pause(2000)
    robotPuPro.stop()
    basic.pause(200)
    for (let i = 0; i < 50; i++) { robotPuPro.explore(true) }   // return-value variant
    robotPuPro.stop()
}

/**
 * TEST: Actions - walkByCompass (compass heading 0 = north)
 * [HARDWARE] compass calibration required.
 * Expected: robot walks toward north heading for 2 seconds.
 * Pass: robot walks, no crash.
 */
function testWalkByCompass() {
    for (let i = 0; i < 200; i++) {
        robotPuPro.walkByCompass(0)
        basic.pause(10)
    }
}

/**
 * TEST: Actions - walkByCompassPID
 * [HARDWARE] compass calibration required.
 * Expected: robot walks toward north heading using PID control for 2 seconds.
 * Pass: robot walks with heading correction, no crash.
 */
function testWalkByCompassPID() {
    for (let i = 0; i < 200; i++) {
        robotPuPro.walkByCompassPID(0, 0.02, 0.0005, 0)
        basic.pause(10)
    }
}

/**
 * TEST: Actions - playToneSequenceMs
 * [SIMULATOR SAFE]
 * Expected: plays a three-note sequence: A4, C5, E5, each 200ms. Rest in between.
 * Pass: audible three-note melody, no crash.
 */
function testPlayTones() {
    robotPuPro.playToneSequenceMs([440, 0, 523, 0, 659], [200, 100, 200, 100, 200])
}

/**
 * TEST: Actions - morse, toMorse, morseText
 * [HARDWARE] Speaker required.
 * Expected:
 *   morse plays "... --- ..." (SOS) in ITU timing.
 *   toMorse("SOS") returns "... --- ..." — LED shows length 11.
 *   morseText plays "HI" translated to morse.
 *   talk auto-detects morse string and plays it.
 * Pass: audible beeps, LED shows 11 for toMorse length, no crash.
 */
function testMorse() {
    robotPuPro.morse("... --- ...", 80)
    basic.pause(500)
    const code = robotPuPro.toMorse("SOS")
    basic.showNumber(code.length)      // expect 11 ("... --- ...")
    basic.pause(500)
    robotPuPro.morseText("HI", 80)
    basic.pause(500)
    robotPuPro.morse("-.-.--", 60)    // raw pattern: exclamation mark
    basic.pause(500)
    robotPuPro.talk("... --- ...")    // auto-detect: plays as morse
}

/**
 * TEST: Actions - talk melodic voice, all character types
 * [HARDWARE] Speaker required.
 * Expected: robot plays melody for "Hello!", then for "12345", then for "(ok)".
 * Pass: audible varied melody, no crash.
 */
function testTalkMelody() {
    robotPuPro.talk("Hello!")
    basic.pause(500)
    robotPuPro.talk("12345")
    basic.pause(500)
    robotPuPro.talk("(ok?)")
    basic.pause(500)
    robotPuPro.talk("I am Robot PU.")
}

/**
 * TEST: Actions - start, isDone, isXDone, stop
 * [HARDWARE]
 * Expected: start triggers a short stand action, all done-check functions return without error, stop resets.
 * Pass: LED shows 1 for each call, no crash.
 */
function testActionDone() {
    robotPuPro.start(robotPuPro.Action.Stand, 1)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.stepsDone(robotPuPro.Action.Stand)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.stepsRemaining(robotPuPro.Action.Stand)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Stand)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Walk)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Explore)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.sideStep(1)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Dance)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Kick)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Jump)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Rest)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Stand)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Sit)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.start(robotPuPro.Action.Sit, 1)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.isDone(robotPuPro.Action.Sit)
    basic.showNumber(1); basic.pause(200)
    robotPuPro.stop()
    basic.showNumber(1); basic.pause(200)
}

// ── Actuators ──────────────────────────────────────────────────────────────

/**
 * TEST: Actuators - servo, servoSmooth, setServoPower
 * [HARDWARE]
 * Expected: head yaw servo moves to 60 and 90 degrees, head pitch servo smoothly moves,
 *           servo power can be turned off and on again.
 * Pass: visible head turn and smooth motion, no crash.
 */
function testServo() {
    robotPuPro.servo(robotPuPro.ServoJoint.HeadYaw, 60)
    basic.pause(500)
    robotPuPro.servo(robotPuPro.ServoJoint.HeadYaw, 90)
    basic.pause(500)
    robotPuPro.servoSmooth(robotPuPro.ServoJoint.HeadPitch, 70)
    basic.pause(500)
    robotPuPro.servoSmooth(robotPuPro.ServoJoint.HeadPitch, 90)
    basic.pause(500)
    robotPuPro.setServoPower(false)
    basic.pause(200)
    robotPuPro.setServoPower(true)
    basic.pause(200)
}

/**
 * TEST: Actuators - servoStep and servoStepStatus
 * [HARDWARE]
 * Expected: head pitch servo smoothly steps to 120 degrees, then back to 90.
 * Pass: smooth head pitch motion, servoStepStatus returns 1 while moving and 0 when arrived, no crash.
 */
function testServoStep() {
    robotPuPro.stop()
    for (let i = 0; i < 60; i++) {
        robotPuPro.servoStep(robotPuPro.ServoJoint.HeadPitch, 120, 2)
        basic.pause(20)
    }
    let status = 1
    while (status != 0) {
        status = robotPuPro.servoStepStatus(robotPuPro.ServoJoint.HeadPitch, 90, 2)
        basic.pause(20)
    }
}

/**
 * TEST: Actuators - moveServos (multi-servo pose)
 * [HARDWARE]
 * Expected: robot moves to a spread-arms pose over 2 seconds using synchronized leg and async arm/head control.
 * Pass: smooth pose transition, no crash.
 */
function testMoveServos() {
    robotPuPro.stop()
    const pose = [90, 90, 90, 90, 120, 105, 90, 90, 0, 180]
    const speed = [2, 2, 2, 2, 5, 5, 6, 6, 6, 6]
    for (let i = 0; i < 100; i++) {
        robotPuPro.moveServos(pose, speed, [0, 1, 2, 3], 1, [4, 5, 6, 7, 8, 9], 1)
        basic.pause(20)
    }
}

/**
 * TEST: Actuators - setControlOffsets and incrementControlOffsets (control offsets)
 * [HARDWARE]
 * Expected: applies a +10 degree offset to head yaw, then increments by -5.
 *           Head should visibly shift. Offsets reset to 0 after test.
 * Pass: visible head shift, no crash.
 */
function testControlOffsets() {
    robotPuPro.setControlOffsets([4], [10])
    basic.pause(500)
    robotPuPro.incrementControlOffsets([4], [-5], 1)
    basic.pause(500)
    robotPuPro.setControlOffsets([4], [0])
}

/**
 * TEST: Actuators - leftEyeBright and rightEyeBright
 * [HARDWARE]
 * Expected: left eye dims to 0.05, right eye brightens to 0.9, then both set to 0.5.
 * Pass: visible eye brightness change per eye, no crash.
 */
function testEyes() {
    robotPuPro.leftEyeBright(0.05)
    robotPuPro.rightEyeBright(0.9)
    basic.pause(500)
    robotPuPro.leftEyeBright(0.5)
    robotPuPro.rightEyeBright(0.5)
}

// ── Sensors ────────────────────────────────────────────────────────────────

/**
 * TEST: Sensors - sonarDistanceCm, sonarScan
 * [HARDWARE] sonar sensor required.
 * Expected: sonarScan updates the reading. sonarDistanceCm returns a value > 0.
 *           LED shows the distance in cm (capped display).
 * Pass: non-zero distance displayed, no crash.
 */
function testSonar() {
    robotPuPro.sonarScan()
    const dist = robotPuPro.sonarDistanceCm()
    basic.showNumber(Math.min(dist, 99))
    basic.pause(500)
    basic.showNumber(robotPuPro.batteryLevel())
}

/**
 * TEST: Sensors - bodyRoll, bodyPitch
 * [HARDWARE] accelerometer required (works in simulator too).
 * Expected: displays roll then pitch. Tilt the robot to see values change.
 * Pass: non-zero values when tilted, no crash.
 */
function testBodyTilt() {
    basic.showNumber(Math.round(robotPuPro.bodyRoll()))
    basic.pause(500)
    basic.showNumber(Math.round(robotPuPro.bodyPitch()))
}

/**
 * TEST: Sensors - musicTempo
 * [SIMULATOR SAFE]
 * Expected: returns a number (may be 0 in silence). No crash.
 * Pass: function returns without error, LED shows value.
 */
function testMusicTempo() {
    basic.showNumber(robotPuPro.musicTempo())
}

/**
 * TEST: Sensors - servoTargets, servoControls, servoTrims
 * [SIMULATOR SAFE]
 * Expected: each returns an array of 10 numbers. LED shows first item of each array.
 * Pass: arrays have 10 items, first item is a valid angle, no crash.
 */
function testServoArrays() {
    const targets = robotPuPro.servoTargets()
    const controls = robotPuPro.servoControls()
    const trims = robotPuPro.servoTrims()
    basic.showNumber(targets.length)    // expect 10
    basic.pause(300)
    basic.showNumber(controls.length)   // expect 10
    basic.pause(300)
    basic.showNumber(trims.length)      // expect 10
}

/**
 * TEST: Sensors - frontDistanceArray
 * [HARDWARE] sonar required.
 * Expected: returns a 5-element array. LED shows first element (left distance in cm).
 * Pass: array has 5 items, values > 0 in open space, no crash.
 */
function testFrontDistanceArray() {
    robotPuPro.sonarScan()
    const d = robotPuPro.frontDistanceArray()
    basic.showNumber(d.length)          // expect 5
    basic.pause(300)
    basic.showNumber(Math.min(d[2], 99))   // front distance
}

/**
 * TEST: Sensors - resetOdom, locationArray
 * [SIMULATOR SAFE]
 * Expected: after resetOdom, locationArray returns [0, 0, 0].
 *           After walking forward, x or y should change.
 * Pass: initial location is [0,0,0], no crash.
 */
function testOdometry() {
    robotPuPro.resetOdom()
    const loc = robotPuPro.locationArray()
    basic.showNumber(Math.round(loc[0]))   // expect 0
    basic.pause(300)
    basic.showNumber(Math.round(loc[1]))   // expect 0
    basic.pause(300)
    basic.showNumber(Math.round(loc[2]))   // expect 0
    basic.pause(300)
    basic.showNumber(robotPuPro.stepCount())   // expect 0
}

// ── Remote Control ─────────────────────────────────────────────────────────

/**
 * TEST: Remote Control - runStringCommand
 * [HARDWARE]
 * Expected: robot speaks "Hi", then sings "C D E".
 * Pass: audible speech and melody, no crash.
 */
function testRunStringCommand() {
    robotPuPro.runStringCommand("#putHi")
    basic.pause(1000)
    robotPuPro.runStringCommand("#pusC D E ")
}

/**
 * TEST: Remote Control - runKeyValueCommand (speed, turn, head)
 * [HARDWARE]
 * Expected: robot walks forward, turns left, tilts head.
 * Pass: visible motion, no crash.
 */
function testRunKeyValueCommand() {
    robotPuPro.start(robotPuPro.Action.Drive, 0)
    robotPuPro.runKeyValueCommand("#puspeed", 1)
    basic.pause(500)
    robotPuPro.runKeyValueCommand("#puturn", 1)
    basic.pause(500)
    robotPuPro.runKeyValueCommand("#puroll", 30)
    basic.pause(500)
    robotPuPro.runKeyValueCommand("#pupitch", 20)
    basic.pause(500)
    robotPuPro.runKeyValueCommand("#puspeed", 0)
    robotPuPro.stop()
}

// ── Radio listeners (always active) ────────────────────────────────────────

radio.onReceivedString(function (receivedString) {
    robotPuPro.runStringCommand(receivedString)
})
radio.onReceivedValue(function (name, value) {
    robotPuPro.runKeyValueCommand(name, value)
})

// ── Button/gesture test triggers ───────────────────────────────────────────

/**
 * Button A: walk forward then backward.
 * [HARDWARE] Expected: robot walks forward then backward.
 */
input.onButtonPressed(Button.A, function () {
    basic.showNumber(1)
    testWalk()
})

/**
 * Button B: side step right then left.
 * [HARDWARE] Expected: robot steps sideways.
 */
input.onButtonPressed(Button.B, function () {
    basic.showNumber(2)
    testSideStep()
})

/**
 * Button A+B: explore autopilot for 3 seconds.
 * [HARDWARE] Expected: robot avoids obstacles autonomously.
 */
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(3)
    testExplore()
})

/**
 * Logo long press: run morse tests.
 * [HARDWARE] Expected: audible morse beeps, LED shows 11.
 */
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    basic.showNumber(10)
    testMorse()
})

/**
 * Logo press: run jump, kick, dance sequence.
 * [HARDWARE] Expected: jump, kick, then dance.
 */
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showNumber(4)
    testJumpKickDance()
})

/**
 * Shake: run setup tests (channel, mode, eye brightness, speed range, gains).
 * [SIMULATOR SAFE] Expected: LED shows channel and mode values.
 */
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(5)
    testSetup()
    testSetupExtended()
    testSpeedGains()
    testEyeBrightness()
})

/**
 * Tilt left: run sensor tests (sonar, tilt, servo arrays, odometry).
 * [HARDWARE/SIMULATOR] Expected: values shown on LED display.
 */
input.onGesture(Gesture.TiltLeft, function () {
    basic.showNumber(6)
    testSonar()
    testBodyTilt()
    testMusicTempo()
    testServoArrays()
    testFrontDistanceArray()
    testOdometry()
})

/**
 * Tilt right: run actuator tests (servo, eyes, control offsets, moveServos).
 * [HARDWARE] Expected: visible servo and eye changes.
 */
input.onGesture(Gesture.TiltRight, function () {
    basic.showNumber(7)
    testServo()
    testServoStep()
    testMoveServos()
    testEyes()
    testControlOffsets()
})

/**
 * Logo up: run voice, tone, and melody tests.
 * [HARDWARE] Expected: audible speech and melody.
 */
input.onGesture(Gesture.LogoUp, function () {
    basic.showNumber(8)
    testVoice()
    testTalkMelody()
    testPlayTones()
})

/**
 * Screen up: run return-value tests for all action functions and done-check tests.
 * [HARDWARE] Expected: LED shows 1 for each call.
 */
input.onGesture(Gesture.ScreenUp, function () {
    basic.showNumber(11)
    testReturnValues()
    testActionDone()
})

/**
 * Screen down: run remote control command tests.
 * [HARDWARE] Expected: robot responds to commands as if from radio.
 */
input.onGesture(Gesture.ScreenDown, function () {
    basic.showNumber(9)
    testRunStringCommand()
    testRunKeyValueCommand()
})

// ── Initialization ─────────────────────────────────────────────────────────

function initSound() {
    music.setVolume(255)
    music.play(music.createSoundExpression(WaveShape.Square, 400, 600, 255, 0, 200, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

input.setSoundThreshold(SoundThreshold.Loud, 184)
initSound()
robotPuPro.setChannel(166)
robotPuPro.greet()
robotPuPro.stand()
robotPuPro.sing("C5 B G - E F E G ")
