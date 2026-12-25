---
name: ds-verify
description: "Pick and run the checks of the design library for a change, and report each exit code. Use when you are about to say that a change is done, when a check fails, or when asked if the repository is green."
---

# ds-verify

Bottom line: run the smallest set of checks that covers the change. Then report each command with its exit code, in the shape of the template.

## Steps

1. List the changed files with `git status --short` and `git diff --name-only main`.
2. Find the rows of [references/checks.md](references/checks.md) that the files match.
3. Run each command of these rows from the repository root.
4. If a command fails, read its message and fix the cause. Do not skip a check and do not switch tools.
5. Write the report with [templates/report.md](templates/report.md).

## Rules

- A check that you did not run is not green. Write it under "Not run", with the reason.
- The story tests need Chromium: `pnpm --filter @odere-pro/ui-components-kit-astro exec playwright install chromium`.
- `make check` compares with `main`. In CI, `TURBO_SCM_BASE` gives the base.

## References and examples

- [references/checks.md](references/checks.md): the checks for each kind of change.
- [templates/report.md](templates/report.md): the shape of the report.
- [examples/good-report.md](examples/good-report.md): a report with one failed check.
- [examples/bad-report.md](examples/bad-report.md): a report that says "green" with no evidence.
