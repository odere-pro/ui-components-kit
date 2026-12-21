---
description: "The checks of the design library for each kind of change."
tags: [skills, ds-verify, reference]
timestamp: 2026-12-21T12:54:24Z
---

# The checks for each kind of change

Bottom line: find each row that a changed file matches, and run each command of the row.

| The change touches | Run |
|---|---|
| Any file | `make check` (affected packages only, plus the script tests, `docs-check` and `redlines`) |
| A package in `packages/` | `make check`, then `make pack-check` |
| A component, a story or a style in `packages/astro` | `pnpm --filter @odere-pro/astro run test` and `pnpm --filter @odere-pro/astro run build-storybook` |
| A workflow in `.github/workflows/` | `make ci-lint` and `make redline-release` |
| `turbo.json`, `pnpm-workspace.yaml` or a package script | `make check-all` and `make speed-check` |
| A Markdown file | `make docs-check` |
| A skill, an agent or an eval case in `.claude/` | `make skill-check` |
| Before a pull request | `make check-all`, `make redlines`, `make speed-check` and `make pack-check` |
