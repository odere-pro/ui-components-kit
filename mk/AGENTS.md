---
description: "The make files of the design-library repo: the targets that each file holds."
tags: [agents, make]
timestamp: 2026-12-21T09:00:00Z
---

# mk

**Bottom line:** each file of this folder, with its targets. `Makefile` includes each file.

## Why

The root `AGENTS.md` has a limit of 120 lines. This table moved here from it.

## How

| Path | Role |
|---|---|
| `mk/gates.mk` | Targets `check` and `docs-check` |
| `mk/redlines.mk` | Targets `redlines` and one target for each red line |
| `mk/skills.mk` | Targets `skill-check` (added to `check` and `check-all`) and `skill-evals` |
| `mk/docs.mk` | The make targets of the standards register and the vocabulary, and their hooks into `docs-check`, `check` and `check-all` |
| `mk/hooks.mk` | Target `hooks`: points git at `.githooks` |
| `mk/workspace.mk` | Targets `install`, `affected` (added to `check`), `check-all`, `speed-check`, `pack-check`, `size-check` and `ci-lint` |
| `mk/design.mk` | Targets `design-check`, `design-check-all`, `design-refs` and `design-refs-check`, and their hooks into `check` and `docs-check` |
| `mk/release.mk` | Targets `fixture-check` (added to `check-all`), `fixture-affected` (added to `check`) and `release-dry-run` |
| `mk/specs.mk` | Targets `spec-check` (spec check on each spec, added to `check-all`) and `spec-check-changed` (spec check on the changed `specs/` files only, added to `check`) |
| `mk/tokens.mk` | Targets `figma-check` and `token-lint` (both added to `check`), and `token-lint-all` (not in `check-all`). Until `packages/tokens/tokens.json` exists, both targets print that the file is missing and exit 0 |
