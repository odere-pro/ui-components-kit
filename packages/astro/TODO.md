---
description: "The open items of the Astro package: the parts that wait for an owner answer or for another component."
tags: [astro, todo]
timestamp: 2026-12-22T09:30:00Z
---

# TODO: astro

**Bottom line:** 3 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| The `InlineDiff` writes native `button.ui-button` elements, not the `Button` | The `Button` passes no `aria-describedby` on. Use the `Button` when it does | The owner of the Button spec |
| The `InlineDiff` gives Undo only to an accepted hunk | InlineDiff Q-7 asks if a rejected hunk also has Undo. The answer changes `InlineDiff.astro` and `diffDecisions` | Owner |
| Put the DataTable in place of the plain table of `src/test/FilterBarTable.astro` | The DataTable is not on `main` yet. The FilterBar stories use a plain `table` with `data-values` on each row | The data batch, when the DataTable merges |
