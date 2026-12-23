---
description: "A row of chips that shows only the rows of a DataTable with 1 value, and tells how many rows show."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# FilterBar

## Use it when

- The user reads the rows of 1 value at a time, such as the orders with the result "Fail".
- The table is a DataTable with many rows. Put the FilterBar directly above it.

## Use something else when

- The table is short: use a Table with no filter.
- The user picks a value in a form: use a Field with `options`.
- The user picks an action: use a Menu.

## Needs

- A DataTable on the same page. The prop `table` is the `id` of that DataTable.
- The prop `filterColumns` on the DataTable. It names the columns that the chips read.

## Accessibility

- `label` names the group of chips for a screen reader, such as "Filter by result".
- `count` is the text that a screen reader hears after each press. It also shows under the chips.
- 1 chip is always on. A press on that chip changes nothing.

## Mistakes

- A `table` that no element has as its `id`. The FilterBar stays hidden, and no error shows.
- A first chip whose `value` is not empty. The build stops, because no chip shows all rows.
- A `count` without `{caption}`, or a chip `value` with a space. The build stops.
- A chip `value` that does not match the cell text exactly. "pass" does not match "Pass", so the chip shows no row.
