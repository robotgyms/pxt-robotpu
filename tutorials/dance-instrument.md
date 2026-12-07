```typescript
// TODO: Add your code here
// .start(robotPuPro.Action.Explore,0)
// Tempo helper
function bpmToBeatMs (bpm: number) {
    return 60000 / bpm
}
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    robotPuPro.toggleServoTrim()
})
let beat = 0
let accent = false
// robotPuPro.setServoTrim(robotPuPro.ServoJoint.LeftFoot, -4)
// robotPuPro.setServoTrim(robotPuPro.ServoJoint.RightFoot, -7)
// robotPuPro.setServoTrim(robotPuPro.ServoJoint.HeadYaw, -5)
// Set the radio channel to 166
robotPuPro.setChannel(169)
// Connect to the gamepad
robotPuPro.connectToGamepad()
let bpm = 120
// helper from the first program
let beatMs = bpmToBeatMs(bpm)
// job 1: the metronome, ticking on the bpm
basic.forever(function () {
    accent = beat % 4 == 0
    music.playTone(accent ? 880 : 440, 40)
    basic.pause(Math.round(beatMs - 40))
    beat += 1
})
// job 2: Twinkle Twinkle — 16 beats = 4 bars, same bpm
basic.forever(function () {
    music.playMelody("C C G G A A G:2 F F E E D D C:2", bpm)
})
// job 3: the dance, one new move every beat
basic.forever(function () {
    robotPuPro.start(robotPuPro.Action.Walk, 0)
    basic.pause(beatMs)
    robotPuPro.start(robotPuPro.Action.WalkBackward, 0)
    basic.pause(beatMs)
    robotPuPro.start(robotPuPro.Action.TurnLeft, 0)
    basic.pause(beatMs)
    robotPuPro.start(robotPuPro.Action.TurnRight, 0)
    basic.pause(beatMs)
})
basic.forever(function () {
    robotPuPro.start(robotPuPro.Action.Walk, 1)
})

```