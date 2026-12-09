# Contributing to Robot PU MakeCode Extension

Thanks for your interest in contributing to **pxt-robotpu**.

This extension supports a commercially available micro:bit accessory or sensor, and/or is intended for use in education and is in alignment with the Foundation's mission statement <https://microbit.org/about/#mission-statement>

Contributions typically fall into these areas (micro:bit (V2) only):

- Bug fixes and reliability improvements
- New Blocks / API surface (in `main.ts` and supporting code)
- Tutorials and documentation (especially `tutorials/*.md`)
- Examples and remote-control protocols

---

## Development setup

### 1) Prerequisites

- Node.js (LTS recommended)
- Git

### 2) Get the code

- Fork this repository
- Clone your fork

### 3) Open in MakeCode

MakeCode supports importing extensions by URL.

- Open <https://makecode.microbit.org>
- Extensions → Import URL
- Paste the URL of your fork (or a branch)

---

## Repository layout

- `main.ts`
  - User-facing **Blocks** wrapper (MakeCode `//%` annotations)
- `robotpu.ts`
  - Core Robot PU implementation (behaviors, state machine, sensors)
- `tutorials/`
  - JavaScript / TypeScript tutorials and learning path
- `assets/`
  - Images used in READMEs
- `tools/`
  - Tutorial code-check scripts (`make tutcode`, `make tutlabel`)

---

## Contribution types

### Documentation and tutorials

- Tutorials live in `tutorials/*.md`.
- Prefer a **tutorial style**:
  - clear goals
  - prerequisites
  - step-by-step runnable MakeCode TypeScript
  - tuning/troubleshooting sections
- Label each code fence so the tutorial code check knows what to compile:
  - ` ```typescript ` — a **complete program** that compiles standalone
    (everything it references is declared in the snippet or is extension/MakeCode API)
  - ` ```typescript-fragment ` — a **partial snippet** that references names
    declared elsewhere (methods, continuations of earlier snippets)
  - ` ```typescript-ignore ` — pseudocode or non-compilable illustration
- Run `make tutlabel` to auto-label fences in new/edited tutorials, then
  review the diff — the classifier errs toward `fragment` when unsure.
- All enums and constants live inside the `robotPuPro` namespace:
  write `robotPuPro.Action.Explore`, `robotPuPro.ServoJoint.HeadYaw`, etc.
  Bare `Action.Explore` does not compile.

### Blocks / API changes

- The MakeCode blocks surface is defined in `main.ts`.
- Keep blocks:
  - stable and beginner-friendly
  - grouped appropriately (see `//% groups=...`)
  - with safe parameter ranges (`.min/.max/.defl`) when applicable

If you change block IDs or block text, check that:

- tutorials still match the new blocks
- existing projects won’t break unnecessarily

---

## Coding guidelines

- Keep changes focused (avoid unrelated refactors).
- Prefer readability and consistent naming.
- Do not introduce blocking loops in foreground code when a background task is more appropriate.
- Avoid unnecessary allocations inside tight loops.

---

## Testing checklist

Before opening a PR, verify in MakeCode:

- The extension compiles.
- The Blocks render without errors.
- Basic behaviors still work:
  - `walk`, `explore`, `dance`, `rest`
- Remote control forwarding still works:
  - `robotPu.runKeyValueCommand(name, value)`
  - `robotPu.runStringCommand(text)`

If you changed tutorials:

- Run `make extreview` — the MakeCode extension-approval checklist
  (required files, package config, jsdoc coverage). 0 failures required.
- Run `make tutcode` — it compiles every ` ```typescript ` (full program)
  snippet in `tutorials/*.md` and `README.md` in one `pxt build` and reports
  errors by file and line. `0 error(s)` required before opening a PR.

---

## Pull request checklist

- Describe the change and motivation.
- Link any related issues.
- Include screenshots/GIFs for UI or tutorial improvements if helpful.
- Confirm:
  - [ ] Compiles in MakeCode
  - [ ] Blocks are grouped and named clearly
  - [ ] Tutorials (if affected) are updated
  - [ ] No new secrets/keys are committed

---

## Getting help

If you’re unsure where a change should live:

- Blocks/API surface: `main.ts`
- Robot behavior implementation: `robotpu.ts`
- Learning materials: `tutorials/`
