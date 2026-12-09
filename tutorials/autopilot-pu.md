# 🧭 Lesson: Autopilot Navigation with Sonar (Explore)

Robot PU can navigate using an ultrasonic **sonar distance sensor**. The extension provides an `explore(avoidObstacles)` action that implements a simple sonar-based “autopilot”.

This lesson explains:

- what sonar data Robot PU uses
- how `robotPuPro.explore(true)` works internally
- how to use it safely in your own programs

---

## 1. Sonar distance sensor

Robot PU uses an **HCSR04**-style ultrasonic sensor.

In this extension:

- Read distance (cm): `robotPuPro.sonarDistanceCm()`
- Default wiring pins used by the extension:
  - Trigger: `P2`
  - Echo: `P8`

---

## 2. The simplest autopilot: call `explore(true)` repeatedly

`robotPuPro.explore(avoidObstacles)` is an **action** (it advances when called repeatedly). The simplest “autopilot” loop is:

```typescript
basic.forever(function () {
    robotPuPro.explore(true)
})
```

Notes:

- `explore(true)` reads sonar, updates its internal navigation state, then calls `walk(speed, turn)`.
- `turn` is a bias in the range `-1.0 .. 1.0`.
- Pass `false` to flip the behavior: the robot steers **toward** obstacles and keeps pushing at close range instead of backing off — useful for pushing a ball around.

---

## 3. How `explore()` works (high-level)

Internally (in `robotpu.ts`), `explore()` does these steps:

### A. Build a small “point cloud” of distances

Robot PU maintains an internal distance array:

- `pr.exploreDistance` (length 4)

Think of it as 4 directional “bins” from left to right.

Each time `explore()` runs:

- it decides which bin index `d_i` to update (0..3)
- it reads current sonar distance
- it updates only that bin using a rolling average:

`exploreDistance[d_i] = (exploreDistance[d_i] + sonarCm) * 0.5`

This acts like a simple low-pass filter to reduce noise.

### B. Convert the point cloud into steering

The helper `getTurnFromSonar(distances, turnGain)` computes a weighted “center of mass” of the distance readings:

- if open space is more on the right, turn right
- if open space is more on the left, turn left

It returns a turn value in `[-1, 1]`.

### C. Convert obstacle distance into speed

`setExploreParam(avoidObstacles)` looks at the minimum distance and computes a target speed:

- if there is room, it approaches a forward speed
- if too close, it slows down or backs up
- with `avoidObstacles = false` it never backs off — speed stays at least `explorePushSpeed` so the robot keeps pushing

It also smooths both speed and direction with low-pass filters so motion is less jittery.

### D. Execute the motion

Finally:

- `explore(...)` calls `walk(exploreSpeed, exploreDirection)`

So you can think of `explore(...)` as:

- sonar perception → steering decision → walking output

---

## 3.5. Building your own autopilot loop

`explore(...)` is just the three steps above wired together — and each step is also a block, so you can build a custom loop:

```typescript
basic.forever(function () {
    robotPuPro.sonarScan()                        // update the point cloud
    robotPuPro.setExploreParam(true)              // compute speed + direction
    robotPuPro.walk(robotPuPro.exploreSpeed(), robotPuPro.exploreDirection())
})
```

This is exactly what `explore(true)` does internally. The value of doing it by hand: you can modify the parameters before walking — for example, add your own heading correction to `exploreDirection()`, clamp `exploreSpeed()`, or drive something other than `walk` (like `skate`).

---

## 4. Example: start/stop autopilot with buttons

```typescript
let enabled = false

input.onButtonPressed(Button.A, function () {
    enabled = !enabled
})

basic.forever(function () {
    if (enabled) {
        robotPuPro.explore(true)
    } else {
        robotPuPro.stand()
    }
})
```

---

## 5. Example: safety stop if sonar is too close

Even when using autopilot, it can be helpful to add your own “emergency stop”:

```typescript
basic.forever(function () {
    const cm = robotPuPro.sonarDistanceCm()

    if (cm > 0 && cm < 8) {
        // Too close: stop and stand for a moment
        for (let i = 0; i < 200; i++) {
            robotPuPro.stand()
        }
    } else {
        robotPuPro.explore(true)
    }
})
```

---

## 6. Summary

- `robotPuPro.sonarDistanceCm()` gives distance in cm.
- `robotPuPro.explore(true)` implements a sonar-based autopilot:
  - builds a 4-bin distance “point cloud”
  - computes steering using a weighted center-of-mass
  - computes speed from obstacle distance
  - drives motion via `walk(speed, turn)`
