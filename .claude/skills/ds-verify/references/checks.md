---
description: "The checks of the design library for each kind of change."
tags: [skills, ds-verify, reference]
timestamp: 2026-12-21T12:54:24Z
---

# The checks for each kind of change

Bottom line: find each row that a changed file matches, and run each command of the row.

| The change touches | Run |
|---|---|
| Any file | `make check` (`make test gates`, `make test lint`, `make test affected` and `make pkg fixture-changed`) |
| A package in `packages/` | `make check`, then `make pkg pack` |
| A component, a story or a style in `packages/astro` | `pnpm --filter @odere-pro/astro run test` and `pnpm --filter @odere-pro/astro run build-storybook` |
| A component, a story, a style, a token or an icon, or a file in `packages/astro/visual/` | `make test visual`. It needs Docker. If the new look is intended, run `make test visual-update`, look at each changed image and commit it |
| A workflow in `.github/workflows/` | `make dev ci-lint` and `make redline release` |
| `turbo.json`, `pnpm-workspace.yaml` or a package script | `make check-all` and `make test speed` |
| A Markdown file | `make docs all`. If a package test reads the file, `make test affected` runs that test |
| A skill, an agent or an eval case in `.claude/` | `make skill lint` |
| Before a pull request | `make check-all`, `make redline all`, `make test speed`, `make test visual` and `make pkg pack` |
