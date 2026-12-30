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
- The user puts the rows in another order. Set `sortable`, and sort your own values after the event `changeSort`.
- A press on a row shows its detail in another part of the page. Set `chooseRows`, and give the row back in `currentRow`.
- New rows are on their way. Set `loading` with `loadingLabel`, and keep the old rows.
- The table has columns that a phone can do without. Give them in `narrowHidden`.
- A column can also go away on a tablet. Give it in `middleHidden`. It hides under 880 px of the table width, also at 200% zoom. Put each hidden value in another place too, such as the detail of the chosen row.
- A row counts less, such as a rule that is off. Give it in `mutedRows`, and say why in a cell.
- 1 row matters most. Give it in `markedRow`, with its words in `markedLabel`.
- A number is easier to compare with a bar. Set `barColumn` and `bars`.
- A column holds file names or addresses. Give it in `breakWords`, so a long word breaks.
- Each row is a fact: a name and a value. Set `headHidden`.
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
- To sort in the slot, write `<button type="button" data-ui-sort disabled>` with a `span` for the name and the icons `arrowSort16` and `arrowUp16` in the header cell, and `aria-sort` on the header cell of the sorted column. To choose a row, write `<button type="button" data-ui-choose-row disabled>` around its name. The behaviour starts the buttons.
- To hide a column in the slot, write `data-narrow-hidden` on each of its cells.
- For the other looks in the slot, write `data-middle-hidden` or `data-break-words` on each cell of the column, and `data-muted` or `data-marked` on the row.
- Give a row an `id`, and an address that ends in `#` and that `id` opens its note.

## Accessibility

- `caption` is the name of the table for a screen reader. It is always required.
- The first column names each row. Set `rowHeader` when another column does that.
- The total row is a table footer, and its cell in the column of `rowHeader` names it. A screen reader reads "Total" with each sum.
- A wide table scrolls in its own box, and the keyboard can scroll it. The box is a Tab stop only while it scrolls.
- To move the focus to the table from code, call `tableScroll.focusTable(table)` of the core package.
- A bar is for the eye only. The text of the cell gives the value.
- A row with a note takes the focus. Enter and Space open its note, and Escape closes it. With no script, each note shows.
- `aria-sort` tells a screen reader the sorted column, and `aria-current` the current row. A status region reads `loadingLabel`. With `currentRow` and no `chooseRows`, say in the text of the page which row is current, because some screen readers do not read `aria-current` on a row.
- In the slot, write `scope` on each header cell, and `data-num` on each cell of a number column.

## Mistakes

- A number column that is not in `numeric`. The digits then do not line up. The first column has the index 0.
- `captionHidden` with no title above that says the same. The reader then does not know what the table shows.
- A row with more values than `head`. The build stops. A row with fewer values gets empty cells.
- The total as the last item of `rows`. It looks like one more item, and a screen reader reads it as one. Use `total`.
- A sort of the formatted texts. "12 500 kr" then comes before "2 079 kr". Sort the values, then format them.
- A page that hears `changeSort` and gives only new rows. Give `sortColumn` and `sortDirection` too, or the arrow stays in its place.
- A column in `narrowHidden` that is also in `sortable`. The build stops, because the user of a phone could not sort by it.
- A column in `narrowHidden` with a fact that the page shows nowhere else. The user of a phone then cannot read it.
- A row in `mutedRows` with no word that says why. A screen reader and a user who does not see the colour then miss it.
- `barColumn` with no `bars`, or more bars than rows. The build stops.
- `headHidden` on a table of 3 columns or more. The reader then does not know what each column holds.
- A long column name. The header cells stay on 1 line, so it makes its column wide. Give each column a short name, or set `wrapHead`. With `stickyHead`, a name of more than 3 lines can cover a row that takes the focus.
- `stickyHead` on a table that is wider than its box. The header row then scrolls with the rows. Take columns out, or leave the prop out.
- A `tbody` with notes and no `data-closed-label` or no `data-open-label`. The rows then do not open, and each note shows.
- A total that the Table must compute. It adds no numbers: give each sum as a text with its unit.
- A `tfoot` in the slot `rowsContent` and the prop `total` at the same time. The table then has 2 total rows.
- A FilterBar for the text rows of the prop `rows`. They have no `data-values`, so the FilterBar stays hidden. Use a DataTable, or the slot `rowsContent`.
