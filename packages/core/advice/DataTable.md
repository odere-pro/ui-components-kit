---
description: "A table that a CSV text fills at build time, with a badge or an agent state for known cell texts, and rows that a FilterBar can filter."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# DataTable

## Use it when

- The rows come from a data file or from a list with many rows.
- The table ends with a sum. Give the total row in the prop `total`, one text for each column. A filter never hides it.
- A long table loses its column names on a scroll. Set `stickyHead`.
- The user filters the rows: put a FilterBar above it, and give its prop `table` the `id` of the DataTable.

## Use something else when

- The table is short and you write each cell: use a Table.
- The user compares amounts: use a BarChart.
- The figures are 2 to 6 totals: use StatTiles.

## Accessibility

- `caption` is the name of the table for a screen reader. It is always required.
- The first column names each row, so put the name or the id of the row there.
- The first value of `total` names the total row for a screen reader. Do not leave it empty.
- A wide table scrolls in its own box, and the keyboard can scroll it.

## Mistakes

- A cell text with a space in a filter column. "Not started" gives 2 filter values, so use 1 word.
- A row with fewer or more cells than the header row. The build stops and names the line.
- A `badges` key that does not match the cell text exactly. "pass" does not match "Pass".
- The total as the last line of the CSV text. A filter then hides it, and the count holds it. Use `total`.
- The name "Total" in a table with a FilterBar. The total row does not change with the filter, so write what it adds, such as "Total of all orders".
- A long column name. The header cells stay on 1 line, so it makes its column wide.
- `stickyHead` on a table that is wider than its box. The header row then scrolls with the rows.
- A number column with no entry in `columns`. Set it to `number`, so the digits line up.
