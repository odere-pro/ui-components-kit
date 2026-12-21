---
name: ds-verify
description: Pick and run the checks of the design library for a change, and report each exit code. Use before you say a change is done, when a check fails, or when asked if the repo is green.
---

# ds-verify

Bottom line: run the smallest set of checks that covers the change, then report each command with its exit code and the tail of its output.

## Map the change to the checks

| The change touches | Run |
|---|---|
| Any file | `make check` (affected packages only, plus the script tests, `docs-check` and `redlines`) |
| A package in `packages/` | `make check`, then `make pack-check` |
| A component, a story or a style in `packages/astro` | `pnpm --filter @odere-pro/astro run test` and `pnpm --filter @odere-pro/astro run build-storybook` |
| A workflow in `.github/workflows/` | `make ci-lint` and `make redline-release` |
| `turbo.json`, `pnpm-workspace.yaml` or a package script | `make check-all` and `make speed-check` |
| A Markdown file | `make docs-check` |
| Before a pull request | `make check-all`, `make redlines`, `make speed-check` and `make pack-check` |

## Steps

1. List the changed files with `git status --short` and `git diff --name-only main`.
2. Pick the rows of the table that the files match.
3. Run each command from the repo root.
4. If a command fails, read its message and fix the cause. Do not skip a check and do not switch tools.
5. Report each command, its exit code and the last lines of its output.

## Rules

- A check that you did not run is not green. Say that it did not run.
- The story tests need Chromium: `pnpm --filter @odere-pro/astro exec playwright install chromium`.
- `make check` compares with `main`. In CI, `TURBO_SCM_BASE` gives the base.
