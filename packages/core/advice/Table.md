---
description: "A short table whose cells you write in the page. A cell can hold a Link, a Button or a Menu. For the rows of a data file, use a DataTable."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Table

## Use it when

- You have a small set of values in rows and columns, such as the commands of a guide.
- A cell needs a Link, a Button, a Menu, code or strong text. Use the slot `rowsContent`.
- The table ends with a sum, such as the price of an order. Give the total row in the prop `total`.
- You write more rows than 1 window shows, and the column names must stay in view. Set `stickyHead`.
- A row has more detail than its cells can hold. Put a note in the next row of the slot.
- The user filters rows that hold a Button or a Link. Put a FilterBar above it, and write `data-values` on each row of the slot.
- The list has more rows than 1 page shows. Put a Pager under the Table.

## Use something else when

- The rows come from a data file or a CSV text: use a DataTable.
- The user filters rows that hold only text: use a DataTable with a FilterBar.
- The reader compares amounts: use a BarChart.
- Each row has only a name and 1 amount to compare: use a BarList.
- There are 2 to 6 main numbers: use StatTiles.
- The items are independent blocks, such as a chart and a list: use a CardGrid.
- The item is 1 thing with a text and its own actions: use a Card.
- Each item has only 1 short text: use a List.
- A line between 2 topics of a text: use a Divider.
- There are no rows: use an EmptyState.

## Slots

- `rowsContent`: a `thead` and a `tbody` in place of the text rows. Give the same words in `head` and `rows`. The prop `total` works with the slot. For a Link or code in the total row, write a `tfoot` in the slot, and leave `total` out. For a FilterBar, write the filter values on each row of the `tbody`, separated by a space: `<tr data-values="waiting">`.
- Write `data-short` on each body cell of the slot with a text of 1 to 32 characters, so that it stays on 1 line. `isShortCell(text)` of the core package gives the answer. The Table does this for the props `rows` and `total`.
- A note of a row is the next `tr`, with `data-part="detail-row"` and 1 `td` that has a `colspan` over all columns. Write `data-closed-label` and `data-open-label` on the `tbody`: they are the texts for a screen reader, such as "Details closed" and "Details open". A press on the row opens the note. A Button in the note with `data-value="dismiss"` closes it.
- Give a row an `id`, and an address that ends in `#` and that `id` opens its note.

## Accessibility

- `caption` is the name of the table for a screen reader. It is always required.
- The first column names each row. Set `rowHeader` when another column does that.
- The total row is a table footer, and its cell in the column of `rowHeader` names it. A screen reader reads "Total" with each sum.
- A wide table scrolls in its own box, and the keyboard can scroll it.
- A row with a note takes the focus. Enter and Space open its note, and Escape closes it. With no script, each note shows.
- In the slot, write `scope` on each header cell, and `data-num` on each cell of a number column.

## Mistakes

- A number column that is not in `numeric`. The digits then do not line up. The first column has the index 0.
- `captionHidden` with no title above that says the same. The reader then does not know what the table shows.
- A row with more values than `head`. The build stops. A row with fewer values gets empty cells.
- The total as the last item of `rows`. It looks like one more item, and a screen reader reads it as one. Use `total`.
- A long column name. The header cells stay on 1 line, so it makes its column wide. Give each column a short name.
- `stickyHead` on a table that is wider than its box. The header row then scrolls with the rows. Take columns out, or leave the prop out.
- A `tbody` with notes and no `data-closed-label` or no `data-open-label`. The rows then do not open, and each note shows.
- A total that the Table must compute. It adds no numbers: give each sum as a text with its unit.
- A `tfoot` in the slot `rowsContent` and the prop `total` at the same time. The table then has 2 total rows.
- A FilterBar for the text rows of the prop `rows`. They have no `data-values`, so the FilterBar stays hidden. Use a DataTable, or the slot `rowsContent`.
