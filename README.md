# Robot PU — the programmable 10-DOF robot for micro:bit

**Robot PU walks, dances, kicks, jumps, sings, talks, and balances itself — and kids program it in minutes with MakeCode blocks, JavaScript, or Python.**

![Robot PU](https://raw.githubusercontent.com/robotgyms/pxt-robotpu/main/assets/robotpu.png)

## 🛒 Get Robot PU

**[Buy the Robot PU kit on Amazon →](https://www.amazon.com/Robot-Programmable-Interactive-Upgradable-Self-Balancing/dp/B0DR8RGVXN)**

Everything you need is in the box:

- **Robot PU** — pre-built and upgradable
- **2 × micro:bit compatible boards** — one drives the robot, one becomes the **radio gamepad**
- **Gamepad remote control** — including gesture head control (tilt the gamepad to aim PU's head)
- **Free learning content** — [Manual](https://robotgyms.com/courses/the-story-of-pu-book-1-pair-up/), [Tutorials](https://github.com/robotgyms/pxt-robotpu/tree/main/tutorials/README.md), [Games](https://robotgyms.com/courses/the-story-of-pu-book-2-games/), [Classes](https://robotgyms.com/courses/the-story-of-pu-book-3-growth), and [Upgrade Projects](https://robotgyms.com/courses/the-story-of-pu-book-4-journey/)
- **[Robot PU @ TinkerCAD](https://www.tinkercad.com/joinclass/GVDDWHKQW)** — design and 3D-print your own accessories

**Ages 8+ • Classroom-ready • 60+ free learn-then-create projects**

More about PU: [robotgyms.com/pu](https://robotgyms.com/pu) · [YouTube](https://www.youtube.com/@TheStoryofPu-yw8tr) · [TikTok](https://www.tiktok.com/@thestoryofpu) · [Quick-start video](https://youtu.be/aBw55nYjWDg)

## Textbooks

- [Coding Adventures with Robot PU](https://a.co/d/033I8nh0)
- [Robot Pu Coding Camps](https://a.co/d/0gJT58xA)

## Why Robot PU

- **10-DOF advanced motion**: full 10 degrees of freedom for richer poses, steps, jumps, kicks, and dance routines beyond the 6-DOF beginner version
- **Expressive personality**: dance routines, reactions, autopilot, soccer
- **Classroom-ready**: block coding, JavaScript, and [Python](https://github.com/NovaSeq/RobotPu.git) paths
- **Maker-friendly**: free tutorials plus hardware and software projects to upgrade Robot PU
- **Grows with the learner**: from first blocks to SLAM navigation, PID control, AI-camera projects, and multi-robot coordination
- **Open-source** with community resources

## Features at a glance

| Feature | What it does | Blocks |
| --- | --- | --- |
| Walk / turn / side-step | Balanced gait with speed and steering control | `walk`, `sideStep`, `startAndWait` |
| Compass walk | Walk a heading using odometry + IMU | `walkByCompass` |
| Auto-pilot | Sonar obstacle avoidance and exploration | `explore`, `setExploreSpeedGain`, `setExploreTurnGain` |
| Skate | Alternate balanced gait | `skate`, `setWalkMode` |
| Dance | Beat-reactive dance routines | `dance`, `setDanceSpeed` |
| Jump / kick / scream | Dynamic actions and reactions | `jump`, `kick`, `laugh`, `cry`, `scream`, `funny` |
| Talk / sing / morse | Speech and melodies through the amplifier | `talk`, `sing`, `composeSong`, `morseText`, `greet` |
| Music detection | Beat tracking, tempo, loudness gate | `isMusic`, `musicTempo`, `musicBeat`, `detectMusic` |
| Eye emotion | Blinking; eyes pulse on music transients in rest | `leftEyeBright`, `rightEyeBright`, `ledLevel` |
| Rest / sleep mood | Idle sway, sit, stand, fall recovery | `rest`, `sit`, `stand` |
| Gamepad remote | Joystick drive, tilt head control | `connectToGamepad`, `gamepadConnected` |
| Manual servo calibration | Trim mode via gamepad + persisted trims | `setServoTrim`, `toggleServoTrim`, `saveServoTrimCalibration` |
| Auto foot calibration | Self-corrects foot trims while walking | internal — no block needed |
| Sensors | Sonar, IMU tilt, odometry, battery, servo state | `sonarDistanceCm`, `bodyRoll`, `locationArray`, `batteryLevel` |
| Safety | Freeze watchdog, dead-man stop, fall detection | internal — automatic |

## Overview (for developers)

This repository is a MakeCode extension for micro:bit (**V2 only** — micro:bit V1 displays error code 927) that exposes Robot PU's high-level behaviors so learners can build interactive projects in MakeCode. The software was ported from the [Python version](https://github.com/NovaSeq/RobotPu.git).

This is the `robotpu-pro` (advanced) package for **Robot PU with 10-DOF support**. It is backward compatible with the beginner [pxt-PU-Robot](https://github.com/elecfreaks/pxt-PU-Robot.git) package (6 DOF, maintained by ElecFreaks, an authorized vendor). The advanced package exposes more actions, more sensor data, and feedback-control APIs for complex behaviors such as SLAM navigation, multi-robot coordination, and AI-camera projects with [CogniCap](https://github.com/robotgyms/pxt-robotpu-cap), the AI camera for Robot PU.

For the best experience with the retail gamepad (and to ensure the radio protocol matches robotPuPro's `runKeyValueCommand` / `runStringCommand`), flash the official Robot PU gamepad program to the gamepad micro:bit: https://makecode.microbit.org/_JbygU12aCAsU

## The Story Of Robot PU
- [Return to Saduka](https://robotgyms.com/courses/the-saga-of-robot-pu)

## Activities and Use Cases

- **Little AI friend**: walk, dance, navigate, maze solving, chat, generate songs, sing
- **Games**: soccer, hide-and-seek, group dance/chorus
- 60+ **Learn-then-create** projects: programming, electronics, mechanics, 3D printing accessories
- **Community**: share code and parts, collaborate, coordinate multiple robots

## What’s in the optional parts (sold separately)

- **Smart Hat (ESP32-S3)** — adds AI camera, voice interaction, and SLAM navigation to Robot PU. The Smart Hat is an optional upgrade and is **not included in the main Robot PU kit**.

## What you can learn with Robot PU

Robot PU provides a hands-on learning path from first MakeCode programs to advanced robotics. The tutorials start with blocks and JavaScript/TypeScript basics, then grow into sensing, control, autonomy, mapping, and multi-robot projects.
Python package is at [RobotPu Python](https://github.com/NovaSeq/RobotPu.git).

- **Programming fundamentals**
  - Learn MakeCode blocks, JavaScript/TypeScript, and Python-style robotics workflows.
  - Practice variables, functions, arrays, loops, events, state machines, object-oriented design, and clean project structure.

- **Robot hardware and motion**
  - Understand how servos, motors, I2C devices, micro:bit pins, and action APIs work together.
  - Program walking, turning, side stepping, jumping, kicking, dancing, and asynchronous motion sequences.

- **Sensors, perception, and signal processing**
  - Use sonar, IMU/body tilt, microphone/music input, radio messages, and optional AI camera perception.
  - Filter noisy signals and turn observations into reliable robot decisions.

- **Control theory, balance, and kinematics**
  - Explore feedback control, feedforward ideas, PID/PD control, complementary filtering, prediction, and balance.
  - Connect math concepts to real robot motion, pose, heading, and stability.

- **Navigation, mapping, and SLAM (Simultaneous Localization and Mapping) concepts**
  - Build obstacle avoidance, maze solving, autopilot exploration, odometry-lite pose estimation, heading fusion, 2D maps, occupancy grids, path planning, path following, and local planners.
  - Use Robot PU location data as an entry point to SLAM-style robot navigation.

- **Learn AI**
  - Use AI to generate songs and sing them.
  - Use Smart Hat Accessories to do face detection, object tracking, and voice commands.
  
- **Communication and multi-robot systems**
  - Work with radio gamepad control, peer-to-peer chat, synchronized singing, shared maps, task allocation, and formation control.
  - Learn ROS-inspired ideas such as nodes, topics, telemetry, dashboards, diagnostics, safety watchdogs, and recovery behaviors.

- **Creative expression and making**
  - Design behaviors with music, speech, emotion, blinking eyes, body language, choreography, games, and AI-camera interaction.
  - Extend Robot PU with storytelling, classroom activities, 3D design, and 3D-printed upgrades.
  
- **3D Design and 3D Printing**
  - Design and print 3D accessories to upgrade Robot PU.
    - TinkerCAD project: [Robot PU @ TinkerCAD](https://www.tinkercad.com/joinclass/GVDDWHKQW)

Ready to start? **[Get the Robot PU kit on Amazon →](https://www.amazon.com/Robot-Programmable-Interactive-Upgradable-Self-Balancing/dp/B0DR8RGVXN)**

## Tutorial knowledge graphs (JavaScript)

The JavaScript tutorial set includes **knowledge graphs** (mindmaps) that show how topics connect and suggest a learning path.

- The knowledge graphs are maintained in:
  - `tutorials/README.md`
- They include:
  - a general tutorial mindmap (`mindmap.png` + Mermaid source)
  - an advanced, ROS-inspired mindmap (`advanced-ros-mindmap.png` + Mermaid source)

![JavaScript Tutorials Knowledge Graph](https://raw.githubusercontent.com/robotgyms/pxt-robotpu/main/tutorials/mindmap.png)

![Advanced ROS Topics Knowledge Graph](https://raw.githubusercontent.com/robotgyms/pxt-robotpu/main/tutorials/advanced-ros-mindmap.png)

Use these graphs to:

- pick the next tutorial based on your current programming and math level
- understand dependencies (sensors → filtering → state machines → planning)
- navigate the advanced track (telemetry, safety, localization, mapping, planning, multi-robot)

## Quick Start (with the retail gamepad)

1. Flash your **Robot PU micro:bit** with a MakeCode project that uses this test program.
   - https://makecode.microbit.org/_0pKUH5JvWbVL
2. Flash your **gamepad micro:bit** with the official Robot PU gamepad program:
   - https://makecode.microbit.org/S34024-98531-58275-59424
3. Default Gamepad control:
   - PushJoystick: walk (move, turn, side step)
   - Press joystick down: rest
   - Press button B1: autopilot
   - Press button B2: jump
   - Press button B3: soccer kick
   - Press button B4: dance
   - In walk mode, pitch gamepad up/down: head move up/down
   - In walk mode, roll gamepad left/right: head move left/right
4. Ensure both micro:bits use the same radio channel (group):
   - Use `robotPuPro.setChannel(...)` in your Robot PU project, or set the same `radio.setGroup(...)` on both devices.
5. In your Robot PU project, forward radio messages to robotPuPro (see the Remote Control section for example code).

## Installation

1. In MakeCode, open your micro:bit project.
2. Add extension → Import URL (or local path) → point to this repository.
   - https://github.com/robotgyms/pxt-robotpu
   - or simply enter: robotgyms/pxt-robotpu

## Dependencies

- core, radio, neopixel (from MakeCode)
- Billy voice package: [pxt-billy](https://github.com/adamish/pxt-billy)

## The Robot PU ecosystem

`pxt-robotpu` is the motion core of the **Robot PU series** — a family of MakeCode extensions that work together. Mix and match them in one project:

| Extension | Role in the series |
| --- | --- |
| **pxt-robotpu** (this repo) | Motion core — walking, dancing, balance, sonar autopilot, gamepad receiver, servo trim. |
| [pxt-robotpu-voice](https://github.com/robotgyms/pxt-robotpu-voice) | Voice — a hardened port of the 1982 SAM speech engine: non-blocking text-to-speech, voice presets, singing, and `music.play` playables (micro:bit V2). |
| [pxt-robotpu-cap](https://github.com/robotgyms/pxt-robotpu-cap) | Senses and personality — the **CogniCap** AI cap driver (ESP32-S3 camera + mic): face/ball/goal detection, wake-word voice commands, head tracking, object following, and a Q-table that learns a personality (micro:bit V2). |
| [pxt-robotpu-gamepad](https://github.com/robotgyms/pxt-robotpu-gamepad) | Remote control — firmware for a second micro:bit acting as the radio gamepad: joystick, buttons, and channel commands over the micro:bit radio protocol. |

## Development and release setup

For contributor instructions, local build commands, and release steps, see [CONTRIBUTING.md](https://github.com/robotgyms/pxt-robotpu/blob/main/CONTRIBUTING.md).

## Search Engine Optimization

A separate `index.html` file is not required for a MakeCode / PXT extension. MakeCode and GitHub discover and index the package from `README.md`, `pxt.json`, and the GitHub repository's About section. The README's H1 and overview already contain the main keywords (`MakeCode`, `micro:bit`, `Robot PU`, `10-DOF`, `SLAM`, `CogniCap`), and `pxt.json` provides the description shown inside MakeCode.

This extension uses:

- **Descriptive metadata** in `pxt.json` (name, version, description)
- **Keyword-rich content** in `README.md` (H1, overview, features, API reference)
- **GitHub repository About field** for the public description, topics, and website link

The GitHub repository **About** field is the description that MakeCode shows in its extension search results, so it must be concise, accurate, and consistent with the Robot PU product branding. Do not treat it as a free-text keyword dump; changes there directly affect how the package appears when users search for extensions in MakeCode.

If you later publish a dedicated website via GitHub Pages, an `index.html` with Open Graph / JSON-LD tags would help that site, but it is not needed for MakeCode package discovery or GitHub repository search.

## Blocks / API
This extension auto-initializes the robot on the first call to any `robotPuPro.*` API:

- **Creates** an internal `RobotPu` instance
- **Runs** `calibrate()` once
- **Starts** a background loop that continuously updates sensors and runs the internal behavior state machine

Because of this, there is **no separate `init` block** in the current API.

> **Namespace note:** all enums and constants live inside the `robotPuPro` namespace, so TypeScript code must qualify them — `robotPuPro.Action.Explore`, `robotPuPro.ServoJoint.HeadYaw`, `robotPuPro.WalkMode.Skate`. Bare `Action.Explore` does not compile.

The MakeCode blocks are defined in `main.ts` under the `robotPuPro` namespace and are organized into groups:

- **Setup**
- **Sensors**
- **Actuators**
- **Actions**
- **Remote Control**
- **Advanced**

### Setup

#### `channel(): number`

- **Block**: `channel`
- **What it does**: Returns the current radio group/channel used for communication.
- **Return**: `0 .. 255`

#### `setChannel(channel: number): void`

- **Block**: `set channel to %channel`
- **What it does**: Sets the radio group/channel used for communication.
- **Parameter**:
  - `channel`: `0 .. 255`

#### `changeChannel(delta: number): void`

- **Block**: `change channel by %delta`
- **What it does**: Adjusts the radio group/channel by `delta`.
- **Notes**:
  - Values wrap into `0..255`.

#### `setServoTrim(joint: ServoJoint, value: number): void`

- **Block**: `set %joint servo trim to %value`
- **What it does**: Sets a trim offset (in degrees) for a single servo joint, added to that servo's target angle.
- **When to use**: If your robot does not stand level, walks crooked, or the head is not centered.
- **Parameters**:
  - `joint`: one of the `robotPuPro.ServoJoint` values
  - `value`: trim offset in degrees
- **Notes**:
  - Call once for each joint you need to trim.
  - Trims are applied immediately and remain active until changed.
  - Use with the `ServoJoint` enum: `LeftFoot`, `LeftLeg`, `RightFoot`, `RightLeg`, `HeadYaw`, `HeadPitch`, `LeftShoulder`, `LeftArm`, `RightShoulder`, `RightArm`

#### `toggleServoTrim(): void`

- **Block**: `toggle servo trim mode`
- **What it does**: Toggles servo trim calibration mode on or off. Use the gamepad to select and adjust each servo while in calibration mode.

#### Servo calibration / trim mode

Use servo calibration / trim mode to align the robot's feet, legs, neck yaw, and head pitch into a neutral standing position.

- **Enter trim mode**: Press the micro:bit logo button.
- **Robot pose**: The robot moves into calibration stand mode so the foot heels can be aligned.
- **Select servo**:
  - Press gamepad `B2` to move to the next servo.
  - Press gamepad `B3` to move to the previous servo.
  - The selected servo index is shown on the micro:bit display.
- **Adjust trim**:
  - Press gamepad `B1` to move the selected servo one trim step in one direction.
  - Press gamepad `B4` to move the selected servo one trim step in the other direction.
  - Adjust until the robot's feet, legs, neck yaw, and head pitch are in a neutral stand position.
- **Save and exit**: Press the micro:bit logo button again.
- **Saved configuration**:
  - Servo trim values are saved.
  - The current radio channel number is saved.
  - When the robot boots again, it remembers the saved servo trim and radio channel.

The servo index order for 10-DOF is:

| Servo index | Joint | Driver / Pin | Notes |
|-------------|-------|--------------|-------|
| 0 | Left foot | I2C servo driver | Core leg |
| 1 | Left leg | I2C servo driver | Core leg |
| 2 | Right foot | I2C servo driver | Core leg |
| 3 | Right leg | I2C servo driver | Core leg |
| 4 | Head yaw | I2C servo driver | Core head |
| 5 | Head pitch | I2C servo driver | Core head |
| 6 | Left shoulder | I2C servo driver | Optional arms |
| 7 | Right shoulder | I2C servo driver | Optional arms |
| 8 | Left arm | micro:bit **P14** | Optional arms |
| 9 | Right arm | micro:bit **P15** | Optional arms |

Robot PU supports **10 servos** total. Servos 0–7 are driven through the I2C servo controller. The optional arm servos 8 and 9 are driven directly from micro:bit PWM pins P14 (left arm) and P15 (right arm).

For a step-by-step calibration guide, see [tutorials/servo-trim-calibration.md](tutorials/servo-trim-calibration.md).

#### `saveServoTrimCalibration(): void`

- **Block**: `save servo trims`
- **What it does**: Saves the current servo trim values and radio channel, exits trim calibration mode, and returns to normal operation.

#### `readConfig(): void`

- **Block**: `load configuration`
- **What it does**: Loads saved robot configuration, including servo trim values and radio channel.

#### `writeConfig(): void`

- **Block**: `save configuration`
- **What it does**: Saves current robot configuration, including servo trim values and radio channel.

#### `setWalkSpeedRange(min: number, max: number): void`

- **Block**: `set walk speed range from %min to %max`
- **What it does**: Sets the robot's internal maximum speed scalars used by autonomous behaviors and remote control.
- **Parameters**:
  - `min`: backward max speed (typically negative)
  - `max`: forward max speed (typically positive)
- **Notes**:
  - This affects `explore()` speed planning and remote-control mapping.

#### `setWalkSpeed(speed: number): void`

- **Block**: `set walk speed to %speed`
- **What it does**: Sets the forward/backward walking speed.
- **Parameters**:
  - `speed`: walking speed from `-5` (full backward) to `5` (full forward)

#### `setWalkDirection(direction: number): void`

- **Block**: `set walk direction to %direction`
- **What it does**: Sets the left/right turning bias.
- **Parameters**:
  - `direction`: turn bias from `-1` (full left) to `1` (full right), `0` is straight

#### `walkSpeed(): number`

- **Block**: `walk speed`
- **What it does**: Returns the current walking speed.

#### `walkDirection(): number`

- **Block**: `walk direction`
- **What it does**: Returns the current walking direction.

#### `setWalkMode(mode: WalkMode): void`

- **Block**: `set walking mode to %mode`
- **What it does**: Selects the gait the robot uses in drive (joystick) mode: `robotPuPro.WalkMode.Walk` or `robotPuPro.WalkMode.Skate`.
- **Parameters**:
  - `mode`: the walking mode, e.g. `robotPuPro.WalkMode.Skate`

#### `amplifierOn(): void`

- **Block**: `amplifier on`
- **What it does**: Powers the PCB's audio amplifier (I2C `0x35`) — the external speaker driver. Separate from the micro:bit's built-in speaker.

#### `amplifierOff(): void`

- **Block**: `amplifier off`
- **What it does**: Powers down the audio amplifier (I2C `0x34`) to save battery and avoid driver heating. Sound actions (`talk`, `sing`, `morse`, `greet`, `laugh`, …) turn the amp on and off automatically — you only need this for manual control.

#### `speakerOn(): void`

- **Block**: `speaker on`
- **What it does**: Turns the micro:bit's **onboard speaker** on (`music.setBuiltInSpeakerEnabled(true)`). For the external speaker, use `amplifierOn` — the two are independent switches.

#### `speakerOff(): void`

- **Block**: `speaker off`
- **What it does**: Turns the micro:bit's onboard speaker off (routes audio to P0). Amplifier power is unaffected — use `amplifierOff` to power down the external amp and save battery.

### Sensors

#### `sonarDistanceCm(): number`

- **Block**: `sonar distance (cm)`
- **What it does**: Returns the current ultrasonic distance reading in centimeters.

#### `frontDistanceArray(): number[]`

- **Block**: `front distances`
- **What it does**: Returns a 5-element array describing the forward "distance profile" used by explore:
  - `[left, leftFront, front, rightFront, right]`

#### `bodyRoll(): number`

- **Block**: `body roll`
- **What it does**: Returns current body roll estimate.

#### `bodyPitch(): number`

- **Block**: `body pitch`
- **What it does**: Returns current body pitch estimate.

#### `musicTempo(): number`

- **Block**: `music tempo`
- **What it does**: Returns the internal beat tracker tempo estimate.

#### `servoTargets(): number[]`

- **Block**: `servo targets`
- **What it does**: Returns the servo target angles array. Items: left foot, left leg, right foot, right leg, head yaw, head pitch, left shoulder, right shoulder, left arm, right arm.

#### `servoControls(): number[]`

- **Block**: `servo controls`
- **What it does**: Returns the servo control output angles array. Items: left foot, left leg, right foot, right leg, head yaw, head pitch, left shoulder, right shoulder, left arm, right arm.

#### `servoTrims(): number[]`

- **Block**: `servo trims`
- **What it does**: Returns the servo trim offsets array. Items: left foot, left leg, right foot, right leg, head yaw, head pitch, left shoulder, right shoulder, left arm, right arm.

#### `resetOdom(): void`

- **Block**: `reset robot position`
- **What it does**: Resets the odometry so Robot PU's position is (0, 0) and heading is 0 degrees (north).

#### `locationArray(): number[]`

- **Block**: `robot position`
- **What it does**: Returns Robot PU's estimated location as `[x, y, heading]`. x and y are in millimeters, heading is in degrees.

#### `stepCount(): number`

- **Block**: `step count`
- **What it does**: Returns the number of walking steps counted by the odometry pedometer.

#### `batteryLevel(): number`

- **Block**: `battery level (%)`
- **What it does**: Returns the battery charge percentage. Returns `-1` if the battery reading failed.

#### `musicBeat(): boolean`

- **Block**: `music beat`
- **What it does**: Returns `true` when the internal beat tracker detects a beat. Call `musicTempo()` regularly to keep the tracker updated.

#### `isMusic(): boolean`

- **Block**: `is music playing`
- **What it does**: Returns `true` when music is currently detected. Call `musicTempo()` regularly to keep the tracker updated.

#### `ledLevel(pulseLevel: number = 4, decay: number = 0.86): number`

- **Block**: `led level %pulseLevel %decay`
- **What it does**: Returns a `0-1` level that pulses on louder sounds — use with `leftEyeBright` or `rightEyeBright`.
- **Parameters**:
  - `pulseLevel`: `1` = VU meter, `4` = strong pulse (default)
  - `decay`: `0` = instant off, `0.86` = quick fade (default), `0.95` = slow fade

### Actuators

#### `servo(joint: ServoJoint, angle: number): void`

- **Block**: `move %joint servo to %angle`
- **Parameters**:
  - `joint`: one of the `ServoJoint` values
  - `angle`: `0 .. 180`
- **What it does**: Directly moves a selected joint servo to the given angle.

#### `servoStep(joint: ServoJoint, target: number, stepSize: number): void`

- **Block**: `move %joint servo to %target with step size %stepSize`
- **Parameters**:
  - `target`: `0 .. 180`
  - `stepSize`: `1 .. 20`
- **What it does**: Moves a servo toward a target using progressive stepping (useful for smoother gestures).

#### `servoStepStatus(joint: ServoJoint, target: number, stepSize: number): number`

- **Block**: `status of %joint moving to %target using step %stepSize`
- **Parameters**:
  - `target`: `0 .. 180`
  - `stepSize`: `1 .. 20`
- **What it does**: Moves a servo toward a target using progressive stepping and returns `1` while moving, `0` when arrived.

#### `moveServos(targets: number[], speeds: number[], syncList: number[], syncSpeedGain: number, asyncList: number[], asyncSpeedGain: number): boolean`

- **Block**: `move servos to %targets with speeds %speeds sync indexes %syncList gain %syncSpeedGain async indexes %asyncList gain %asyncSpeedGain`
- **What it does**: Moves multiple servos toward target angles simultaneously, with separate synchronous and asynchronous servo groups.
- **Parameters**:
  - `targets`: array of 10 target angles (0 to 180)
  - `speeds`: array of 10 maximum step sizes
  - `syncList`: array of servo joint indices that must arrive before returning
  - `syncSpeedGain`: speed multiplier for the synchronous group
  - `asyncList`: array of servo joint indices that move in the background
  - `asyncSpeedGain`: speed multiplier for the asynchronous group
- **Return**: `boolean` true when the synchronous servos have arrived

#### `setControlOffsets(indexes: number[], values: number[]): void`

- **Block**: `set control offsets for indexes %indexes to values %values`
- **What it does**: Sets servo control offsets for feedback or feedforward control. Each value is an angle offset added to the servo motion target.

#### `incrementControlOffsets(indexes: number[], values: number[], gain: number): void`

- **Block**: `increment control offsets for indexes %indexes by values %values with gain %gain`
- **What it does**: Increments servo control offsets smoothly. Each value is multiplied by gain and added to the current offset.

#### `leftEyeBright(brightness: number): void`

- **Block**: `set left eye brightness to %brightness`
- **Parameters**:
  - `brightness`: `0 .. 1`
- **What it does**: Sets left eye LED brightness.

#### `rightEyeBright(brightness: number): void`

- **Block**: `set right eye brightness to %brightness`
- **Parameters**:
  - `brightness`: `0 .. 1`
- **What it does**: Sets right eye LED brightness.

#### `servoSmooth(joint: ServoJoint, angle: number): void`

- **Block**: `smooth move %joint servo to %angle`
- **What it does**: Moves a servo joint smoothly to an angle (0-180) using the PCB's smooth motion command.
- **Parameters**:
  - `joint`: the servo joint to move, e.g. `robotPuPro.ServoJoint.HeadYaw`
  - `angle`: target angle `0 .. 180`

#### `setServoPower(on: boolean): void`

- **Block**: `set servo power to %on`
- **What it does**: Turns the servo power rail on or off.
- **Parameters**:
  - `on`: `true` to power the servos, `false` to cut power

#### `dcMotor(motor: number, speed: number): void`

- **Block**: `run DC motor %motor at speed %speed`
- **What it does**: Runs a DC motor channel.
- **Parameters**:
  - `motor`: motor number (`1` or `2`)
  - `speed`: motor speed `-100 .. 100`

### Actions

#### `start(action: Action, steps: number): void`

- **Block**: `start %action for %steps steps`
- **What it does**: Starts a robot action and runs it for the given number of steps. Use `0` or less for continuous execution.
- **Parameters**:
  - `action`: one of the `robotPuPro.Action` values, e.g. `robotPuPro.Action.Walk`
  - `steps`: number of steps to run (`0` or less for forever)

#### `isDone(action: Action): boolean`

- **Block**: `is %action done?`
- **What it does**: Checks if the chosen action has finished.
- **Parameters**:
  - `action`: the action to check
- **Return**: `true` when the action is done

#### `startAndWait(action: Action, steps: number): void`

- **Block**: `start %action for %steps steps and wait`
- **What it does**: Starts a robot action and blocks until the counted steps complete (or the action is pre-empted).
- **Parameters**:
  - `action`: one of the `robotPuPro.Action` values
  - `steps`: number of steps to run

#### `stepsDone(action: Action): number`

- **Block**: `steps done for %action`
- **What it does**: Returns the number of steps completed for a running or just-finished action.
- **Parameters**:
  - `action`: the action to check
- **Return**: step count

#### `stepsRemaining(action: Action): number`

- **Block**: `steps remaining for %action`
- **What it does**: Returns the number of steps remaining for a running action.
- **Parameters**:
  - `action`: the action to check
- **Return**: step count

#### `stop(): void`

- **Block**: `stop robot`
- **What it does**: Stops the current action and resets to rest.

#### `greet(): void`

- **Block**: `greet`
- **What it does**: Speaks an introduction using Billy voice (includes the robot serial string and name).
- **Return**: `void`

#### `sonarScan(): void`

- **Block**: `sonar scan`
- **What it does**: Takes one sonar reading and updates the internal front distance array. Call this before reading the front distance array.

#### `playToneSequenceMs(frequencies: number[], durations: number[]): void`

- **Block**: `play tones with frequencies %frequencies and durations (ms) %durations`
- **What it does**: Plays a sequence of tones using arrays of frequencies in Hz and durations in milliseconds. Use frequency `0` for a rest.

#### `walk(speed: number, turn: number): void`

- **Block**: `walk at speed %speed, turning %turn`
- **Parameters**:
  - `speed`: `-5 .. 5`
    - Positive = forward
    - Negative = backward
  - `turn`: `-1 .. 1`
    - `-1` = hard left
    - `0` = straight
    - `1` = hard right
- **What it does**: Executes a self-balancing walking gait using the micro:bit accelerometer.
- **Notes**:
  - This is designed to be called repeatedly (e.g. inside `basic.forever`).
  - You may use speed higher than 5 to make the robot move faster but the robot will be less stable because it cannot balance well due to the limited sampling rate of IMU and servo action speed.

#### `skate(speed: number, turn: number): void`

- **Block**: `skate at speed %speed, turning %turn`
- **What it does**: Executes a self-balancing skating gait. Reuses the same balance engine as `walk()` but steps through the skate poses (gait states 27–32). Call repeatedly in a loop to keep skating.
- **Parameters**:
  - `speed`: `-5 .. 5` (negative = backward, positive = forward)
  - `turn`: `-1 .. 1` (negative = left, positive = right), `0` is straight
- **Notes**:
  - To skate from joystick/drive mode instead, select it with `setWalkMode(robotPuPro.WalkMode.Skate)`.

#### `walkByCompass(headingDeg: number): number`

- **Block**: `walk by compass heading %headingDeg`
- **What it does**: Walks toward a target compass heading while avoiding obstacles.
- **Parameters**:
  - `headingDeg`: target heading in degrees (0 = north, 90 = east)
- **Return**: `number` motion status

#### `walkByCompassPID(headingDeg: number, kp: number, ki: number, kd: number): number`

- **Block**: `walk by compass PID heading %headingDeg with proportional gain %kp integral gain %ki derivative gain %kd`
- **What it does**: Walks toward a target compass heading using PID control while avoiding obstacles.
- **Parameters**:
  - `headingDeg`: target heading in degrees
  - `kp`: proportional gain
  - `ki`: integral gain
  - `kd`: derivative gain
- **Return**: `number` motion status

#### `explore(): void`

- **Block**: `explore`
- **What it does**: Autonomous obstacle avoidance using the onboard ultrasonic sensor (HCSR04).
  - Samples distance ahead while sweeping and steers toward the most open direction.
  - Internally calls `walk(...)` with computed speed/turn.
- **Notes**:
  - The explore speed range is influenced by `setWalkSpeedRange(min, max)`.

#### `sideStep(direction: number): void`

- **Block**: `side step %direction`
- **Parameters**:
  - `direction`: `-1 .. 1` (negative = left, positive = right)
- **What it does**: Performs a sideways step.

#### `dance(): void`

- **Block**: `dance`
- **What it does**: Beat-reactive dancing.
  - Uses `input.soundLevel()` to detect beats and vary movement.
  - Animates the NeoPixel LEDs during high beats.

#### `kick(): void`

- **Block**: `kick`
- **What it does**: A quick kick-like burst using an accelerated forward gait.

#### `jump(): void`

- **Block**: `jump`
- **What it does**: Executes a jump sequence.
  - Uses an auxiliary servo during the sequence.

#### `blink(alertLevel: number): void`

- **Block**: `blink with alert level %alertLevel`
- **Parameters**:
  - `alertLevel`: `0 .. 10` (higher values make the eyes blink faster and brighter)
- **What it does**: Updates the eye blink animation.
- **Notes**:
  - Call repeatedly in a loop for continuous blinking.

#### `rest(): void`

- **Block**: `rest`
- **What it does**: Balanced idle / rest pose.
  - Keeps balance using the accelerometer.
  - Reacts to sound level with subtle motion.

#### `stand(): void`

- **Block**: `stand`
- **What it does**: Moves the robot into a standing pose (balanced / ready).

#### `sit(): void`

- **Block**: `sit`
- **What it does**: Moves the robot into a sitting pose.

#### `calibrate(): void`

- **Block**: `calibrate`
- **What it does**: Moves to a calibration pose and flashes the eyes.
- **Notes**:
  - Calibration is already run once automatically on first use; call this again if you changed trim or hardware.

#### `talk(text: string): void`

- **Block**: `talk %text`
- **What it does**: Speaks text aloud as a melodic robotic voice. If the text contains only morse characters it is played as morse code instead.
- **Parameters**:
  - `text`: Text to speak.

#### `sing(song: string, bpm: number = 120): void`

- **Block**: `sing %song at %bpm bpm`
- **What it does**: Sings a musical note sequence using the built-in music engine.
- **Parameters**:
  - `song`: Note sequence string. Notes are written as letter names (A-G) with optional octave number, separated by spaces. Use `-` for a rest.
  - `bpm`: Tempo in beats per minute (40–240).

#### `composeSong(style: SongStyle = robotPuPro.SongStyle.Disco): string`

- **Block**: `compose song %style`
- **What it does**: Composes a new song string in the chosen style. Pass the result to `sing()`.
- **Parameters**:
  - `style`: the song style, e.g. `robotPuPro.SongStyle.Disco`, `robotPuPro.SongStyle.Cute`
- **Return**: `string` song

#### `setDanceSpeed(speed: number): void`

- **Block**: `set dance speed to %speed`
- **What it does**: Sets the dance speed multiplier. `1.0` is default; higher is faster/more energetic.
- **Parameters**:
  - `speed`: speed multiplier, e.g. `1.5`

#### `morse(code: string, unitMs: number): void`

- **Block**: `play morse code %code|| at speed %unitMs ms`
- **What it does**: Plays a morse code string using ITU-standard timing.

#### `toMorse(text: string): string`

- **Block**: `translate %text to morse`
- **What it does**: Translates plain text into a morse code string.
- **Return**: `string` morse code

#### `morseText(text: string, unitMs: number): void`

- **Block**: `play %text in morse|| at speed %unitMs ms`
- **What it does**: Translates plain text to morse code and plays it immediately.

#### `laugh(): void`

- **Block**: `laugh`
- **What it does**: Plays a laughing sound effect. Call it when Robot PU feels happy.

#### `cry(): void`

- **Block**: `cry`
- **What it does**: Plays a crying sound effect. Call it when Robot PU feels sad.

#### `scream(): void`

- **Block**: `scream`
- **What it does**: Plays a screaming sound effect. Call it when Robot PU gets surprised.

#### `funny(): void`

- **Block**: `funny`
- **What it does**: Plays a funny sound effect. Call it when Robot PU feels funny.

### I2C helpers

Robot PU's servos, sensors, and gait loop share the micro:bit's I2C bus with any user code and extensions (e.g. CogniCap). Calling raw `pins.i2c*` from a second fiber can interleave transactions mid-transfer and corrupt the bus. Always use these serialized helpers instead — each holds a cooperative lock for one transaction, so an uncontended call costs only a flag check. JavaScript/Python only — not exposed as blocks.

#### `i2cWriteBuffer(addr: number, buf: Buffer, repeated?: boolean): void`

- **What it does**: Serialized `pins.i2cWriteBuffer` — writes `buf` to `addr` under the bus lock.

#### `i2cReadBuffer(addr: number, size: number, repeated?: boolean): Buffer`

- **What it does**: Serialized `pins.i2cReadBuffer` — reads `size` bytes from `addr` under the bus lock.
- **Return**: the received buffer; empty on failure

#### `i2cWriteNumber(addr: number, value: number, format: NumberFormat, repeated?: boolean): void`

- **What it does**: Serialized `pins.i2cWriteNumber` — packs `value` per `format` and writes it under the bus lock.

#### `i2cReadNumber(addr: number, format: NumberFormat, repeated?: boolean): number`

- **What it does**: Serialized `pins.i2cReadNumber` — reads `pins.sizeOf(format)` bytes and decodes under the bus lock.
- **Return**: decoded value; `0` on a short read

#### `i2cTransaction(addr: number, tx?: Buffer, rxLen?: number, repeated?: boolean): Buffer`

- **What it does**: Optional write of `tx` followed by a read of `rxLen` bytes, all under **one** lock — use this when a write→read pair must not be split by other bus traffic (e.g. repeated-start register reads). Pass `repeated = true` to keep control of the bus between the write and the read.
- **Return**: the received buffer (empty if `rxLen` is 0 or the read failed)

> Separate `i2cWriteBuffer` + `i2cReadBuffer` calls are each serialized, but other traffic can interleave between them. Use `i2cTransaction` when the pair must be atomic.

### Remote Control

These APIs are intended for advanced integrations (custom gamepads / phone apps / another micro:bit sending commands).

If you have the retail Robot PU gamepad, use the official gamepad program (it is designed to be compatible with Robot PU's command keys and message formats).

#### Radio control protocol (micro:bit radio, including BLE-to-radio bridges)

Robot PU can be controlled over the micro:bit radio protocol by sending either:

- **Value messages** (recommended for joysticks / continuous control)
  - Send using `radio.sendValue(name, value)`
  - Receive using `radio.onReceivedValue((name, value) => ...)`
  - Forward to robotPuPro using `robotPuPro.runKeyValueCommand(name, value)`
- **String messages** (recommended for text, singing, and simple triggers)
  - Send using `radio.sendString(text)`
  - Receive using `radio.onReceivedString((text) => ...)`
  - Forward to robotPuPro using `robotPuPro.runStringCommand(text)`

**Important note about `radio.sendValue`**:

- micro:bit radio "value" packets are transmitted as integers.
- For **movement control** (`#puspeed`, `#puturn`), Robot PU expects a value roughly in `-1 .. 1`.
  - If your controller sends a different scale (for example `-100 .. 100`), scale it on the receiver before calling `robotPuPro.runKeyValueCommand`.
- For **gesture head control** (`#puroll`, `#pupitch`), values are treated as angles (degrees) to yaw/pitch PU's head.

**Channel / pairing**:

- Robot PU uses the micro:bit radio **group** as its channel.
- Use `robotPuPro.channel()` / `robotPuPro.setChannel(...)` (or `radio.setGroup(...)` on the sender) so both devices are on the same group (0..255).

**Receiver (Robot PU micro:bit) example**:

```ts
robotPuPro.connectToGamepad()
```

`connectToGamepad()` registers both radio handlers for you. It is equivalent to:

```ts
radio.onReceivedValue(function (name, value) {
    robotPuPro.runKeyValueCommand(name, value)
})
radio.onReceivedString(function (text) {
    robotPuPro.runStringCommand(text)
})
```

If you register your own `radio.onReceivedValue` / `radio.onReceivedString` handlers to intercept messages, they replace the ones `connectToGamepad()` installs — forward anything you don't handle yourself.

**Sender (gamepad micro:bit) example**:

```ts
// movement (normalized)
radio.sendValue("#puspeed", 1)
radio.sendValue("#puturn", -1)

// gesture remote control (head): send micro:bit roll/pitch as degrees
// Robot PU maps #puroll/#pupitch to head yaw/pitch offsets (smoothed internally)
radio.sendValue("#puroll", input.rotation(Rotation.Roll))
radio.sendValue("#pupitch", input.rotation(Rotation.Pitch))
// text actions
radio.sendString("#putHello!")
```

**Gesture remote control (gamepad)**:

- The retail gamepad program reads the gamepad micro:bit's tilt:
  - **Roll** (left/right tilt) → sends `#puroll`
  - **Pitch** (forward/back tilt) → sends `#pupitch`
- Robot PU uses these values to control its head orientation:
  - `#puroll` controls head **yaw** (left/right)
  - `#pupitch` controls head **pitch** (up/down)
- Values are interpreted as **degrees of offset** and are smoothed internally.
- Recommended range: `-90 .. 90` (values outside this range may saturate at servo limits).

**Custom controller scaling (optional)**:

If your controller sends larger integers for movement (for example `-100 .. 100`), scale them before forwarding:

```ts
radio.onReceivedValue(function (name, value) {
    if (name == "#puspeed" || name == "#puturn") {
        robotPuPro.runKeyValueCommand(name, value / 100)
    } else {
        robotPuPro.runKeyValueCommand(name, value)
    }
})
```

If your controller is a phone/app over BLE, the typical architecture is:

- Phone/app (BLE)
- Controller micro:bit receives BLE events and converts them to `radio.sendValue(...)` / `radio.sendString(...)`
- Robot PU micro:bit receives radio and calls `robotPuPro.runKeyValueCommand(...)` / `robotPuPro.runStringCommand(...)`

#### `connectToGamepad(): void`

- **Block**: `connect to gamepad`
- **What it does**: Connects Robot PU to a gamepad over radio. Call once at startup — it registers the `radio.onReceivedValue` → `runKeyValueCommand` and `radio.onReceivedString` → `runStringCommand` handlers for you.
- **Notes**:
  - Only one handler of each type can be active at a time: a custom `radio.onReceivedValue` / `radio.onReceivedString` registered after this call replaces the forwarding handler.

#### `watchDogOn(): void`

- **Block**: `watchdog on`
- **What it does**: Enables the dead-man watchdog for external control channels (radio / I2C / Bluetooth / gamepad). The robot stops and returns to idle if no command arrives for ~2 seconds. Use this when streaming movement commands from a controller.

#### `watchDogOff(): void`

- **Block**: `watchdog off`
- **What it does**: Disables the dead-man watchdog.

#### `runStringCommand(s: string): void`

- **Block**: `run string command %command`
- **What it does**: Parses and executes a string command.
- **Supported command formats**:
  - `#put<text>`: speak `<text>` (text-to-speech)
  - `#pus<song>`: sing `<song>`
  - `#puhi<name>`: speak "My friend <name> is here"
  - `#pun<sn>`: set the robot serial/name string to `<sn>` and then `greet()`

#### `runKeyValueCommand(key: string, v: number): void`

- **Block**: `execute command with key %key and value %value`
- **What it does**: Executes a key/value command (mostly used for joystick-style control).
- **Supported keys**:
  - `#puspeed`: forward/back command.
    - Recommended normalized range: `-1 .. 1` (after scaling/normalization)
    - A deadzone of about `±0.2` is applied.
    - Internally scaled by the configured max speeds (see `setWalkSpeedRange(min, max)`).
  - `#puturn`: turn command.
    - Recommended normalized range: `-1 .. 1` (after scaling/normalization)
    - Smoothed internally (low-pass).
  - `#puroll`: roll bias (head/body side tilt).
    - Recommended range: `-90 .. 90`
    - Smoothed internally.
  - `#pupitch`: pitch bias (head/body up/down).
    - Recommended range: `-90 .. 90`
    - Smoothed internally; sign is inverted internally.
  - `#puB`: set internal behavior/state (advanced).
    - Examples: `1` explore, `3` dance, `4` kick, `2` jump.
  - `#pulogo`: speak serial/name (advanced).
  - `#purs`: set rest pose index (advanced).
    - Example: send `26` for the rest pose.

## Example (JavaScript)

```ts
// Initialize robot by ask it to greet
robotPuPro.greet()

// press button A to walk forward in circles
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 400; index++) {
        robotPuPro.walk(3, -0.5)
    }
})
// logo up to sing
input.onGesture(Gesture.LogoUp, function () {
    robotPuPro.sing("E D G F B A C5 B ")
})
// tilt left to kick
input.onGesture(Gesture.TiltLeft, function () {
    robotPuPro.kick()
})
// face down to talk
input.onGesture(Gesture.ScreenDown, function () {
    robotPuPro.talk("Put me down")
})
// press button A+B to do autopilot
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4000; index++) {
        robotPuPro.explore(true)
    }
})
// Register the event listener for incoming string messages
radio.onReceivedString(function (receivedString) {
    robotPuPro.runStringCommand(receivedString)
})
// press button B to walk backward in circles
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 400; index++) {
        robotPuPro.walk(-1, -0.5)
    }
})
// tilt right to jump
input.onGesture(Gesture.TiltRight, function () {
    robotPuPro.jump()
})
// listen to radio messages for commands of key value pairs
radio.onReceivedValue(function (name, value) {
    robotPuPro.runKeyValueCommand(name, value)
})
// logo down to rest
input.onGesture(Gesture.LogoDown, function () {
    robotPuPro.rest()
})
// press logo button to enter/exit servo trim mode
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    robotPuPro.toggleServoTrim()
})
// shake to dance using start action
input.onGesture(Gesture.Shake, function () {
    robotPuPro.start(robotPuPro.Action.Dance, 0)
})
```

## Memory Profile

Robot PU targets micro:bit V2 (V1 is disabled in `pxt.json`).

| Build output | File | Approximate size |
|--------------|------|------------------|
| V2 flash image | `built/mbcodal-binary.hex` | ~650 KB actual (ASCII `.hex` ~1.3 MB). Most of this is the CODAL runtime; the compiled extension code is a small fraction. |
| V1 flash image | `built/mbdal-binary.hex` | ~400 KB actual, but V1 is not supported by this extension. |

### Runtime RAM estimate (micro:bit V2, 128 KB RAM)

| Structure | Approximate size | Notes |
|-----------|------------------|-------|
| `Parameters.stateTargets` (27 × 10 boxed numbers) | ~4–5 KB | Largest single structure; every pose target for the 10 servos. |
| `Parameters.speedCandidates` (11 × 10 boxed numbers) | ~1.5–2 KB | Per-state speed multipliers. |
| Other `Parameters` arrays | ~0.5–1 KB | `stateSpeedIndices`, walk/dance state lists, etc. |
| `PCB` servo arrays | ~0.5–1 KB | `servoCtrl`, `servoTarget`, `servoTrim`, `servoErr`. |
| `Odometry`, `MusicLib`, `Content`, `RoboVoice` | ~1–2 KB | 3×3 transformation, 43-sample beat buffer, sentence/phrase lists, pitch maps. |
| `RobotPu` fields and objects | ~1–2 KB | State machine variables, dictionaries, name/serial, etc. |
| **Total extension data** | **~10–15 KB** | User-allocated heap for the Robot PU objects. |
| pxt/CODAL runtime, heap, stack | ~30–50 KB | Base runtime overhead. |
| **Total at runtime** | **~45–70 KB** | Leaves a safe margin inside the 128 KB V2 RAM. |

The biggest opportunity to reduce RAM is `Parameters.stateTargets`. Reducing the number of stored poses, or storing them as `uint8`/`int8` instead of full boxed `number` values, would be the first place to optimize.

## Tips

- **Speed and turning**: positive speed walks forward, negative walks backward; `turn` is −1 (left) to 1 (right).
- **Explore** uses the onboard ultrasonic sensor (HCSR04) for obstacle avoidance.
- **Voice**: `talk` and `sing` require the Billy voice dependency.

## License

- MIT License. See `LICENSE`.
- Robot PU name and logos are trademarks of Robot Gyms Inc. See `TRADEMARK.md`.
- Copyright © 2025 Robot Gyms Inc.

## Acknowledgments

- PU robot concept and kit by Robot Gyms. This MakeCode extension wraps the robot behaviors for education and rapid prototyping.
