---
description: "A short table whose cells you write in the page, with a caption and number columns."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Table

## Use it when

- You have a small set of values in rows and columns, such as the commands of a guide.
- A cell needs a Link, a Button, a Menu, code or strong text. Use the slot `rowsContent`.
- The table ends with a sum, such as the price of an order. Give the total row in the prop `total`.
- The user filters rows that hold a Button or a Link. Put a FilterBar above it, and write `data-values` on each row of the slot.

## Use something else when

- The rows come from a data file or a CSV text: use a DataTable.
- The user filters rows that hold only text: use a DataTable with a FilterBar.
- The reader compares amounts: use a BarChart.
- Each row has only a name and 1 amount to compare: use a BarList.
- There are 2 to 6 main numbers: use StatTiles.

## Slots

- `rowsContent`: a `thead` and a `tbody` in place of the text rows. Give the same words in `head` and `rows`. The prop `total` works with the slot. For a Link or code in the total row, write a `tfoot` in the slot, and leave `total` out. For a FilterBar, write the filter values on each row of the `tbody`, separated by a space: `<tr data-values="waiting">`.

## Accessibility

- `caption` is the name of the table for a screen reader. It is always required.
- The first column names each row. Set `rowHeader` when another column does that.
- The total row is a table footer, and its cell in the column of `rowHeader` names it. A screen reader reads "Total" with each sum.
- A wide table scrolls in its own box, and the keyboard can scroll it.
- In the slot, write `scope` on each header cell, and `data-num` on each cell of a number column.

## Mistakes

- A number column that is not in `numeric`. The digits then do not line up. The first column has the index 0.
- `captionHidden` with no title above that says the same. The reader then does not know what the table shows.
- A row with more values than `head`. The build stops. A row with fewer values gets empty cells.
- The total as the last item of `rows`. It looks like one more item, and a screen reader reads it as one. Use `total`.
- A total that the Table must compute. It adds no numbers: give each sum as a text with its unit.
- A `tfoot` in the slot `rowsContent` and the prop `total` at the same time. The table then has 2 total rows.
- A FilterBar for the text rows of the prop `rows`. They have no `data-values`, so the FilterBar stays hidden. Use a DataTable, or the slot `rowsContent`.
