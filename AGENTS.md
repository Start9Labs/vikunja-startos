# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Run CLI commands through `withVikunjaCli`, never a bare `SubContainer.withTemp` on the app image** (README § Image and Container Runtime).
- **Keep the `console.error` ahead of the throw on a missing secret in `main`** (README § Health Checks).
- **Read a failed CLI run through `cliFailure`, never from `stderr` alone** (README § Actions).
- **Run `python3 testing/injector.py disable` before committing** — `enable` also edits `startos/manifest/index.ts` and `startos/actions/index.ts`, and only the action file itself is gitignored (`testing/README.md`).
