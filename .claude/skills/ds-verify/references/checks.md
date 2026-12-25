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
| A component, a story or a style in `packages/<library>`, where the library is `astro` or `svelte` | `pnpm --filter @odere-pro/ui-components-kit-<library> run test`, `pnpm --filter @odere-pro/ui-components-kit-<library> run build-storybook` and `pnpm --filter @odere-pro/ui-components-kit-parity run test` |
| A component, a story, a style, a token or an icon, or a file in `visual/` of a library | `make test visual`, then `make test visual-parity`. The first one needs Docker, and `LIBRARY=<library>` runs 1 library. If the new look is intended, run `make test visual-update`, look at each changed image and commit it |
| A story, a style of a component or `.storybook/` | `make test measure`. `LIBRARY=<library>` runs 1 library |
| A test, a story or a fixture page | `make test faults FAULTS=<layer>` for the layer of the test. For a page test, also `make pkg fixture-webkit` |
| A line that a known fault replaces (`scripts/faults.test.mjs` fails) | Correct the fault in `scripts/faults-data.mjs`, `scripts/faults-browser.mjs` or `scripts/faults-svelte.mjs`, then `make test faults FAULTS=<id>` |
| A workflow in `.github/workflows/` | `make dev ci-lint` and `make redline release` |
| `turbo.json`, `pnpm-workspace.yaml` or a package script | `make check-all` and `make test speed` |
| `scripts/faults*.mjs` | `make test faults` and `make test faults FAULTS=image`. The second one needs Docker |
| A Markdown file | `make docs all`. If a package test reads the file, `make test affected` runs that test |
| A skill, an agent or an eval case in `.claude/` | `make skill lint` |
| Before a pull request | `make check-all`, `make redline all`, `make test speed`, `make test visual` and `make pkg pack` |
