---
description: "The pattern to filter a table: a FilterBar above a DataTable, or above a Table with a control in each row, with do and do not."
tags: [design, patterns]
timestamp: 2026-12-21T21:00:00Z
---

# Pattern: filter a table

Bottom line: put a [FilterBar](../../specs/FilterBar.md) above a DataTable, and set the prop `table` of the FilterBar to the `id` of the DataTable. The user then shows the rows of one value with one press. If a row holds a Button or a Link, use a Table and write `data-values` on each row.

## When to use it

- The page shows a large data file with many rows, for example the results of a batch of checks.
- The user reads the rows of one value at a time.
- Do not use it for a short table. Use a Table with no filter.

## Parts

| Part | Job |
|---|---|
| DataTable | Shows the rows. The `id` prop names the table. `filterColumns` names the columns that give the filter values |
| [Table](../../specs/Table.md) | Shows the rows when a cell holds a Button, a Link or a Menu. The page writes the rows in the slot `rowsContent` |
| [FilterBar](../../specs/FilterBar.md) | Shows one chip for each value. The `table` prop holds the `id` of the table |
| [Pager](../../specs/Pager.md) | Goes through the rows when they do not fit on 1 page |
| [CopyButton](../../specs/CopyButton.md) | Copies the command of a row, when the user needs it |
| [Badge](../../specs/Badge.md) | Shows a result word in a cell, with the `badges` prop of the DataTable |

## How it works

1. The build makes the table from the CSV text. The rows and the text show with no script.
2. The DataTable writes the filter values of each row in `data-values`, from the columns of `filterColumns`. In a Table, the page writes `data-values` on each `tr` of the `tbody`.
3. The user presses a chip. The behaviour `filters` takes each row out of view that does not hold the chip value.
4. The FilterBar writes the count of shown rows and the caption of the table in its live region, so a screen reader hears the result and the table that changed.

## Groups of rows

A long table of commands or files has groups, for example 43 commands in 6 groups.

1. Give the table a column with the name of the group. Do not put a row with a title between the rows: a filter then leaves titles with no rows.
2. Give each group 1 chip, and write the value of the group in `data-values` of each of its rows.
3. If the user copies a command from each row, put a [CopyButton](../../specs/CopyButton.md) with `labelHidden` in the cell. Give each one its own `description`.
4. If a row has a note, use the note of the [Table](../../specs/Table.md) (Q-21 of that spec).

On a phone, the table scrolls in its own box. A row is not a stack there (Q-25 of the Table).

## Examples

| Example | What it shows |
|---|---|
| `Compositions/Overlays/Examples/Filter in a popover` in Storybook | 2 filters at the same time for a Table, in a [Popover](../../specs/Popover.md) |

## Do

- Give the first chip the empty value, so one chip shows all rows.
- Put the FilterBar directly above the table it filters.
- Give the table a `caption`. The table takes the keyboard focus, so it needs a name.
- Keep each chip value to one word. A space in a cell text or in `data-values` makes 2 filter values.
- In a Table, write `data-values` on each row, such as `<tr data-values="waiting">`. A row without it shows only with the first chip.
- Let the Badge word carry the result. Colour is never the only sign.
- Test each chip: press it and count the rows that stay in view.

## Don't

- Don't put a FilterBar above the text rows of a Table. The prop `rows` writes no filter values, so the FilterBar stays hidden. Use a DataTable.
- Don't give two tables the same `id`. The `table` prop then finds the wrong table.
- Don't add a second control that filters the same table. One FilterBar is enough.
- Don't colour a whole row for a result. The Badge word carries it (S-3, K-5).
- Don't build the table in a script. The text and the data must show with no JavaScript.
- Don't let the user clear all chips. A press on the pressed chip changes nothing.
- Don't write text in the FilterBar or the table. Each text comes from a prop.
