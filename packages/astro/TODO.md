---
description: "The open items of the Astro package: the parts that wait for an owner answer or for another component."
tags: [astro, todo]
timestamp: 2026-12-22T09:30:00Z
---

# TODO: astro

**Bottom line:** 2 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| The `InlineDiff` writes native `button.ui-button` elements, not the `Button` | The `Button` has `describedBy` now (BT-5). Move the 4 buttons to the `Button`, with `value` for the action that `diffDecisions` reads | The agent review batch |
| Put the DataTable in place of the plain table of `src/test/FilterBarTable.astro` | The DataTable is not on `main` yet. The FilterBar stories use a plain `table` with `data-values` on each row | The data batch, when the DataTable merges |
