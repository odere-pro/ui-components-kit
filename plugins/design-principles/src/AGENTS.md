---
description: "Map of the design-principles source folder."
tags: [agents, src]
timestamp: 2026-12-23T12:00:00Z
---

# src

**Bottom line:** `src/` holds one package: `ui_principles`. It computes contrast ratios and checks the references of the plugin. It writes no file.

## Why

One folder per package keeps each change local. The package folder holds its own context and its own open items.

## How

| Package | What it does | Imports |
|---|---|---|
| `ui_principles` | The contrast of colour pairs, and the check of the principles and their sources | none |

- **Tests:** the package keeps its `test_*.py` files next to its modules. The fixtures are in `plugins/design-principles/tests/fixtures/`.

### Add a package

1. Make the folder `src/<package>/` with `__init__.py`.
2. Add `AGENTS.md` and `TODO.md` in the same change.
3. Add `test_*.py` files with a `pytest.mark.req` mark.
4. Add the name to `known-first-party` in the root `pyproject.toml`.
5. Add a row to the map in this file.
