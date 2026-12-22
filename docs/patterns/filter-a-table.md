---
description: "The pattern to filter a table: a FilterBar above a DataTable, with do and do not."
tags: [design, patterns]
timestamp: 2026-12-21T21:00:00Z
---

# Pattern: filter a table

Bottom line: put a [FilterBar](../../specs/FilterBar.md) above a DataTable, and set the prop `table` of the FilterBar to the `id` of the DataTable. The user then shows the rows of one value with one press.

## When to use it

- The page shows a large data file with many rows, for example the results of a batch of checks.
- The user reads the rows of one value at a time.
- Do not use it for a short table. Use a Table.

## Parts

| Part | Job |
|---|---|
| DataTable | Shows the rows. The `id` prop names the table. `filterColumns` names the columns that give the filter values |
| [FilterBar](../../specs/FilterBar.md) | Shows one chip for each value. The `table` prop holds the `id` of the table |
| [Badge](../../specs/Badge.md) | Shows a result word in a cell, with the `badges` prop of the DataTable |

## How it works

1. The build makes the table from the CSV text. The rows and the text show with no script.
2. The DataTable writes the filter values of each row from the columns of `filterColumns`.
3. The user presses a chip. The behaviour `filters` takes each row out of view that does not hold the chip value.
4. The FilterBar writes the count of shown rows and the caption of the table in its live region, so a screen reader hears the result and the table that changed.

## Do

- Give the first chip the empty value, so one chip shows all rows.
- Put the FilterBar directly above the DataTable it filters.
- Give the DataTable a `caption`. The table takes the keyboard focus, so it needs a name.
- Keep each chip value to one word. A space in a cell text makes 2 filter values.
- Let the Badge word carry the result. Colour is never the only sign.
- Test each chip: press it and count the rows that stay in view.

## Don't

- Don't give two tables the same `id`. The `table` prop then finds the wrong table.
- Don't add a second control that filters the same table. One FilterBar is enough.
- Don't colour a whole row for a result. The Badge word carries it (S-3, K-5).
- Don't build the table in a script. The text and the data must show with no JavaScript.
- Don't let the user clear all chips. A press on the pressed chip changes nothing.
- Don't write text in the FilterBar or the DataTable. Each text comes from a prop.

## Open choices

The specs list the questions for the owner. This pattern waits on them and makes no choice.

- The look of a pressed chip: SQ-5 in [the spec index](../../specs/README.md#questions-to-the-owner).
- The tone colours of a Badge: SQ-1 in the same list.
- The space between the FilterBar and the table: Q-3 in the FilterBar spec.
