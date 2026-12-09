# Where Am I? — Odometry Lite

How does a robot know where it is? GPS won't fit on a micro:bit, so Robot PU
does what ships and airplanes have done for centuries: **dead reckoning**. It
counts every step it takes, adds them up, and estimates its position on the
floor. In this lesson you will make Robot PU walk a curved path and read its
self-reported `(x, y)` position — then you'll measure how much you should trust it.

## The coordinate system

Robot PU reports its position in a **right-handed coordinate system**:

- **+x** — to the robot's right
- **+y** — forward, the direction the robot faces
- **+z** — up, out of the floor

It's called *right-handed* because of the **right hand rule**: lay your right
hand flat on the floor with your thumb pointing up (+z). Your index finger
points along +x, your middle finger along +y. Now curl your fingers from the
+x direction toward the +y direction — that curling direction is a **positive
rotation**.

So when the robot stands at `(0, 0)` facing north (+y):

- turning **left** (counter-clockwise, seen from above) → heading θ increases
- turning **right** (clockwise) → heading θ decreases

The blocks that read this frame:

| Block | Returns |
| --- | --- |
| `reset robot position` | — sets position to `(0, 0)`, heading to `0` (north) |
| `robot position` | array `[x, y, theta]` — x and y in **millimeters**, theta in **degrees** |
| `step count` | walking steps counted since the last reset |

## Demo: walk a 20-step arc

This program resets the odometry, sets a right turn bias
(`set turn speed` = `0.5`), walks exactly 20 steps
(`start and wait` → `Walk, 20`), then rests. A `forever` loop keeps printing
the live position so you can watch the numbers change as it walks.

```typescript
robotPuPro.resetOdom()
basic.forever(function () {
    let loc = robotPuPro.locationArray()
    serial.writeLine("x:" + loc[0] + " y:" + loc[1] + " h:" + loc[2])
    basic.showString("x:" + Math.round(loc[0] / 10) + " y:" + Math.round(loc[1] / 10) + " h:" + Math.round(loc[2]))
    basic.pause(1000)
})
robotPuPro.setTurnSpeed(0.5)
robotPuPro.startAndWait(robotPuPro.Action.Walk, 20)
robotPuPro.start(robotPuPro.Action.Rest, 0)
```

Before you run it, **predict the signs**: the robot turns right while moving
forward, so expect `x > 0`, `y > 0`, and `θ < 0` — a clockwise arc in the
right-handed frame.

The LED matrix scrolls `x`, `y`, `h` in centimeters (rounded). The serial
console prints exact millimeters and degrees — use serial when you need
precision for the challenge below.

## Challenge: how good is your odometry?

Two different questions hide inside "is it accurate?":

- **Accuracy** — how close is the *reported* position to the *true* position?
- **Precision** — if you run the same program again, how close together are
  the results?

A sensor can be precise but inaccurate (consistently wrong the same way), or
accurate on average but imprecise (scattered around the truth). Measure both:

1. **Accuracy.** Tape a small cross on the floor under the robot before
   pressing reset — that's the true `(0, 0)`. Run the program. When it stops,
   measure the real displacement with a ruler: `Δx` (sideways) and `Δy`
   (forward) in mm, plus the final heading with a protractor. Compare with the
   serial values. How far off is the estimate, in mm? As a percentage of the
   path length?
2. **Precision.** Run the same program 3–5 times from the same mark. Do the
   *reported* end positions agree with each other? Now look at where the robot
   *physically* ends up each run — mark each landing spot. Is the physical
   spread bigger or smaller than the reported spread?

**Think about it:** odometry only knows what the legs were *commanded* to do.
It cannot feel a foot slipping on carpet, a wheel-like skid on smooth tile,
or a nudge against furniture. If every step slips 2 mm, the robot reports a
perfectly consistent — and consistently wrong — position. That invisible,
systematic error is called **drift**, and it's why real robots fuse odometry
with other sensors (compass, sonar, camera) for long distances.

**Bonus:** re-run the accuracy test on carpet vs. hard floor. Which surface
gives better odometry, and why?

## What's next

- [SLAM odometry](slam-odometry-pu.md) — stream the pose while you drive with the gamepad
- [Transformation matrix](transformation-matrix.md) — the SE(2) math inside `Odometry`
- `walk by compass heading` — fuse odometry's dead reckoning with a real heading sensor
