---
description: "A short table whose cells you write in the page, with a caption and number columns."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Table

## Use it when

- You have a small set of values in rows and columns, such as the commands of a guide.
- A cell needs a Link, code or strong text. Use the slot `rowsContent`.

## Use something else when

- The rows come from a data file or a CSV text: use a DataTable.
- The user filters the rows: use a DataTable with a FilterBar.
- The reader compares amounts: use a BarChart.
- There are 2 to 6 main numbers: use StatTiles.

## Slots

- `rowsContent`: a `thead` and a `tbody` in place of the text rows. Give the same words in `head` and `rows`.

## Accessibility

- `caption` is the name of the table for a screen reader. It is always required.
- The first column names each row. Set `rowHeader` when another column does that.
- A wide table scrolls in its own box, and the keyboard can scroll it.
- In the slot, write `scope` on each header cell, and `data-num` on each cell of a number column.

## Mistakes

- A number column that is not in `numeric`. The digits then do not line up. The first column has the index 0.
- `captionHidden` with no title above that says the same. The reader then does not know what the table shows.
- A row with more values than `head`. The build stops. A row with fewer values gets empty cells.
- A FilterBar for a Table. The text rows have no filter values, so each chip except the first shows no row.
