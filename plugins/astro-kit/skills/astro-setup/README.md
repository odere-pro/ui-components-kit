---
description: "The guide to the skill astro-setup."
tags: [readme, astro-kit]
timestamp: 2026-12-23T12:00:00Z
---

# astro-setup

Make an Astro app ready for the `@odere-pro` components, and prove it with 1 component on 1 page.

## What it does

The `facts` command reads the installed packages and the pages. It tells what is missing: a package, the theme, the language or the script of the mode. The model adds the missing parts and runs the command again.

## Commands

Run them from the plugin folder:

```bash
PYTHONPATH=src python3 -m ui_astro.facts --root tests/fixtures/shop-clean
```

## Code

| Module | Test |
|---|---|
| `src/ui_astro/facts.py` | `src/ui_astro/test_ui_facts.py`, `src/ui_astro/test_skill_examples.py` |

## Evals

- `astro-setup-trigger`
- `astro-setup-behaviour`
- `astro-setup-no-trigger`

## References and examples

- [references/modes.md](references/modes.md): the 3 kinds of mode and what each one needs.
- [examples/facts-before.md](examples/facts-before.md): an app with 3 faults.
- [examples/facts-after.md](examples/facts-after.md): the same app after the setup.

## Limits

- The skill allows only its Python commands without a question. `npm`, `npx` and the build need the permission of the user.
- The components need Astro 7. For an older Astro, upgrade the app first.
- The command reads files. It cannot see a page that a server makes at run time.
