# 🐤 Lesson: Follow You — a line of Robot PUs following each other

With `explore(false)` Robot PU flips its autopilot: instead of steering around obstacles, it **steers toward the nearest thing its sonar sees and keeps pushing into it**.

In an open space the only thing the sonar can see is the robot ahead — so one `explore(false)` loop turns Robot PU into a follower. Chain several of them and you get a conga line: you drive the first robot with the gamepad, and every other PU follows the one in front.

This lesson covers:

- how `explore(false)` follows an object
- the follower program (one loop)
- the leader program (gamepad-driven)
- running the demo and tuning tips

> **Assumption:** run this demo in an **open space** — no walls, furniture, or other obstacles nearby. `explore(false)` chases whatever dominates the sonar's view; in a cluttered room it will chase the wrong thing.

---

## 1. How `explore(false)` follows an object

Recall from [autopilot-pu.md](autopilot-pu.md) that `explore(avoidObstacles)` does three things each call:

1. **Sonar scan** — updates a 4-bin point cloud of distances in front
2. **Update explore parameters** — computes `exploreSpeed` and `exploreDirection` from the cloud
3. **Walk** — drives `walk(exploreSpeed, exploreDirection)`

With `avoidObstacles = false` ("hit mode"):

- the steering target is **negated** — instead of aiming for the center of open space, it aims for the center of the *closest stuff*
- the speed never drops below `explorePushSpeed`, even at point-blank range — it keeps pushing instead of backing off

In an empty room, the "closest stuff" is simply the robot ahead — PU locks onto its back and follows.

---

## 2. The follower program

Flash this to **every robot except the first**:

```typescript
basic.forever(function () {
    robotPuPro.explore(false)
})
```

That is the whole program. Each follower scans, steers toward the back of the robot in front, and keeps walking into it.

Because the push floor is always on, a follower never stops at a "safe" distance — when it catches up it gently shoves the leader forward. That is the conga-line behavior: the whole line keeps rolling.

---

## 3. The leader program

Flash this to the **first robot** in the line — it is driven by the retail gamepad (or a second micro:bit running `pxt-robotpu-gamepad`):

```typescript
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    robotPuPro.toggleServoTrim()
})
robotPuPro.setChannel(9)
robotPuPro.connectToGamepad()
```

- `setChannel(9)` — pick any channel; the gamepad must match it
- `connectToGamepad()` — wires `radio.onReceivedValue` / `radio.onReceivedString` into `runKeyValueCommand` / `runStringCommand`, so gamepad joystick and buttons drive the robot
- logo press toggles the servo-trim panel (handy if a robot drifts)

The leader needs no sonar logic — it just walks where you steer it, and the followers keep up.

---

## 4. Running the demo

1. **Pick an open floor** — a few meters of clear space in every direction.
2. **Flash** the leader program to robot #1 and the follower program to robots #2, #3, …
3. **Line them up** nose-to-tail, each follower facing the back of the robot in front, about 20–50 cm apart.
4. **Drive the leader** with the gamepad — walk forward, curve left and right.
5. Each follower's sonar sees only the robot ahead, so it steers onto it and follows.

You only control robot #1 — the rest of the line organizes itself.

---

## 5. Variant: keep a following distance

`explore(false)` always pushes. If you'd rather have followers *hover* at a distance instead of touching, build the loop yourself and gate the speed:

```typescript
basic.forever(function () {
    robotPuPro.sonarScan()
    robotPuPro.setExploreParam(false)
    const cm = robotPuPro.sonarDistanceCm()
    if (cm > 0 && cm < 15) {
        robotPuPro.walk(0, robotPuPro.exploreDirection())   // too close: just steer
    } else {
        robotPuPro.walk(robotPuPro.exploreSpeed(), robotPuPro.exploreDirection())
    }
})
```

- `setExploreParam(false)` still computes a direction that points **at** the robot ahead
- you decide whether to move: here the follower only walks when the leader is farther than 15 cm
- adjust `15` to change the following gap

---

## 6. Tips and limits

- **Chain length**: 3–5 robots work nicely. Errors accumulate down the line — each follower adds a little lag and wander, so the tail end snakes more than the head. That's part of the charm.
- **Leader speed**: keep the leader at a moderate walking speed; followers top out near the normal forward walk speed, so a sprinting leader will outrun them.
- **Lost follower**: if a follower loses sight of the leader (leader turned a sharp corner, or someone stepped between), it pushes toward whatever the sonar last saw. Just steer the leader back into its view.
- **It really does push**: at contact range the follower keeps walking at `explorePushSpeed`. If the leader is cornered, the line physically pushes it — that's the mode working as designed, not a bug.
- **Indoors only sonar**: `sonarDistanceCm()` returns `0` or a big number when nothing is in range — the point cloud treats that as "open", which in hit mode means "nothing to chase", so a lost follower slows and drifts rather than running off.

---

## 7. Summary

- `robotPuPro.explore(false)` steers **toward** the nearest object and keeps pushing — instant follow behavior
- Leader: `setChannel` + `connectToGamepad`, driven by the gamepad
- Follower: a one-line `forever` loop — no coordination needed between robots
- For gap-keeping, build the loop from `sonarScan` + `setExploreParam(false)` + your own speed logic
- Open space only — the sonar can't tell a robot from a wall
