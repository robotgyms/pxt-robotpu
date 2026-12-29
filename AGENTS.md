# pxt-robotpu — agent notes

## Branches

- `main` — release line; everything ships from here.
- `autotrim`, `balance` — **scratch branches for testing ideas**;
  unmerged commits there are experiments, not pending work.
- Short-lived feature branches (`music`, `pushball`, ...) get
  fast-forwarded into `main` after release.

## Checks

- `make test` — checkpkgcfg + build + checkdocs + doclinks + tutcode + extreview
- `make tutcode` — compile all full-program tutorial snippets (one pxt build)
- `make tutlabel` — re-label tutorial code fences (typescript vs -fragment)
- `make extreview` — MakeCode extension-approval checklist
- `make release VERSION=vX.Y.Z` — runs `make test` first, then bump/commit/push/tag

## Conventions

- Never reuse or move pushed tags (MakeCode caches by tag) — bump to the
  next version instead.
- All enums/constants live inside `robotPuPro` — generated/pasted code must
  qualify them (`robotPuPro.Action.Explore`).
- mvp-release.hex: set test.ts to the MVP program, `pxt build`, copy
  `built/binary.hex` to `tutorials/hex/mvp-release.hex`, restore test.ts.
