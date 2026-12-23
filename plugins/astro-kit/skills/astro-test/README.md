---
description: "The guide to the skill astro-test."
tags: [readme, astro-kit]
timestamp: 2026-12-23T12:00:00Z
---

# astro-test

Prove a page with the build first, then with a browser test that uses it as a person does.

## What it does

The build checks the props of each component. A browser test then finds the parts by their role and name, uses the keyboard and checks both modes. The `facts` command finds a fault of the setup before a test hides it.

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

- `astro-test-trigger`
- `astro-test-behaviour`
- `astro-test-no-trigger`

## References and examples

- [references/browser.md](references/browser.md): how to test a page in a browser.
- [examples/page-test.md](examples/page-test.md): a browser test of a page.
- [examples/facts.md](examples/facts.md): the setup before the tests.

## Limits

- The tests of the library cover the components. Test your page: its texts, its data and its joins.
- A test of the final state does not see a flash of the wrong mode. The `facts` command finds the missing script.
- The skill allows only its Python commands without a question. `npm`, `npx` and the build need the permission of the user.
