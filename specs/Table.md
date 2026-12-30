---
description: "The spec of the Table: a native data table with a caption, a header row and number columns, in a scroll box of its own on a narrow screen."
tags: [spec, component]
timestamp: 2026-12-22T13:30:00Z
---

# Table

Bottom line: a Table is a native data table that shows the rows of its props, with a caption, a header row and number columns.

## Purpose

- A Table shows a small set of values in rows and columns. The page gives the rows in the props.
- Use a Table for the values of each row. For the rows of a CSV text, use a DataTable with a FilterBar.
- A [FilterBar](FilterBar.md) can filter the rows of the slot `rowsContent`. The page writes `data-values` on each `tr` of the `tbody`: the filter values of the row, separated by one space. A chip with one of these values shows the row.
- The text rows of the prop `rows` have no `data-values`, so no FilterBar filters them. For text rows with a filter, use a DataTable.
- The Table writes the native elements `table`, `caption`, `thead`, `tbody`, `tr`, `th` and `td`.
- Each cell of the header row is a `th` with `scope="col"`. Then a screen reader reads the column name with each cell.
- The Table writes `data-num` on each `th` and `td` of a number column. The prop `numeric` gives these columns.
- A short cell stays on 1 line. A short cell is a body cell or a row header cell whose text has 1 to 32 characters. The Table counts the text with no white space at its ends, and counts a run of white space as 1 character (Q-19).
- The Table writes `data-short` on each short cell. The attribute has no value. A header cell never has it, because each header cell stays on 1 line (Q-20).
- A cell of 33 characters or more has no `data-short`. It wraps, as in Q-6.
- The rule reads the text only. It needs no prop and no place of a column, so a new column order changes nothing.
- The cells of a row align on their first line of text, so a short value sits next to the first line of a long note. A row with 1 line of text in each cell keeps its text in the centre of the row (Q-20).
- The Table formats no value. The page formats each value before it gives the value to the Table.
- The Table holds no logic of the data: the page sorts the rows, chooses the current row and loads the values. It writes no style attribute and no inline handler.
- The Table holds no fixed text. The caption, the header cells and the cells come from the props, or the cells come from the slot `rowsContent`.
- Narrow screen: the Table is never wider than its container. When the columns need more width, the Table scrolls to the side in its own box. The page does not scroll to the side.
- This is the one exception to WCAG 1.4.10 Reflow at 320 px: only a Table can scroll in its own box ([accessibility.md](../docs/design/principles/accessibility.md)).
- The scroll box is a box around the native table. It has `role="region"`, a `tabindex` and `aria-labelledby` with the id of the caption (Q-9). It is a tab stop only while it scrolls (Q-35). Q-13 gives where the id comes from.
- The scroll box is the tab stop of the scroll, and only while it scrolls (Q-35). The behaviour `tableScroll` of core compares the box and the table, also after a change of the size. When nothing scrolls, it writes `tabindex="-1"`. The server writes `tabindex="0"`, so the keyboard can scroll the table with no script too.
- A page can move the focus to the scroll box from code, for example after the user closes the detail of a row. It calls `tableScroll.focusTable(part)` with the `table` or a part in it. This also works when nothing scrolls. A Link in a cell of the slot `rowsContent` is a tab stop of its own. The table stays a native table.
- The scroll box cuts what is outside it. So while a Link, a Button or another control in a cell has the keyboard focus, a box that scrolls is 8 px larger on each side, and the focus ring shows on each side. No text and no line moves, and the next part of the page stays in its place (L-4).
- The caption is required (Q-8). So the table and the scroll box always have a name.
- If a title directly above the Table says the same as the caption, the page sets `captionHidden`. The caption is then for a screen reader only (K-7, Q-8).
- For logs and dense data, the page sets `compact`. The rows are then 34 px high (K-7, Q-1).
- The Table sets no outer space. The parent layout sets the gap around it (L-3, Q-10).
- Keyboard: when the table scrolls, Tab moves the focus to the scroll box. The Left and Right arrow keys then scroll it. The browser gives these keys.
- Screen reader: it reads the caption as the name of the table, and the count of rows and columns. It reads the column name with each cell.
- The header row scrolls with the rows (Q-5). With `stickyHead`, it stays at the top of the window while the user reads the table (Q-22).
- The header row can stay only while the table is not wider than its container, because a scroll box holds it back. The behaviour `stickyHeads` of core compares the 2 widths, also after a change of the size. It writes `data-fits` on the scroll box when the table fits. The style then turns off the scroll box and keeps the header row in place. With no script, the header row scrolls with the rows.
- On the top bar step of a [Frame](Frame.md), the header row stays under the top bar, 55 px from the top of the window. The slot `top` of a Frame stays in view on each width. So with a slot `top`, the header row stays under it on each width, also 55 px from the top of the window.
- A [Dialog](Dialog.md) and a [Popover](Popover.md) scroll their own content. In them, the header row stays at the top edge of the layer, over its padding, so no row shows above it. The top bar of a Frame does not move it.
- A side column of a [Frame](Frame.md) scrolls its own content too, so the header row stays at the top edge of the column. With `sideControls`, it stays 55 px lower, so the toggle covers no column name. A right slot under the content scrolls with the window, so its header row stays under the top bar.
- Each body cell with no `data-short` and with a text has a least width of 144 px (`space.9`), so a long text does not become a column of 3 words (Q-23).
- A row can have a note that opens under it. See [The note of a row](#the-note-of-a-row).
- In print, the scroll box shows each column (Q-15).
- The prop `total` gives a total row at the end of the table (Q-18). The page computes each total. The Table adds no numbers.
- The total row is in a `tfoot`, after the `tbody`. A FilterBar reads only the rows of the `tbody`, so it never hides the total row and never counts it.
- The cell in the column of `rowHeader` names the total row. It is a `th` with `scope="row"`, so a screen reader reads "Total" with each sum.
- With the slot `rowsContent`, the prop `total` still gives the total row. A page that needs a Link or code in the total row writes its own `tfoot` in the slot, and gives no `total`.
- In print, the total row shows 1 time, at the end of the table. A browser repeats a `tfoot` on each page, and a total under a part of the rows is wrong.

### Sort, the current row, loading and hidden columns

- `sortable` gives the columns that the user can sort. Each of their header cells holds a native `button` with the column name (Q-26).
- A press sends the event `changeSort`. The page sorts its own values, because a cell is a formatted text such as "2 079 kr". Then the page gives the rows in the new order, with `sortColumn` and `sortDirection`.
- The header cell of the sorted column has `aria-sort`, and an arrow up or down. Each other sortable column has the sort icon, so the state never depends on the colour.
- `chooseRows` puts the name of each row in a native `button`. A press on that button, or on another place of the row, sends the event `chooseRow` (Q-27). A press on a Link or a Button of the row does only the action of that part.
- `currentRow` gives the row that the page shows now, for example in a panel next to the table. The row has `aria-current="true"`. A table with no `chooseRows` can have a current row too.
- `loading` says that the page waits for new rows. The Table keeps the old rows in the muted colour, sets `aria-busy` on the `table` and shows `loadingLabel` in a status region under the table (Q-28). The region is outside the busy `table`, so a screen reader reads the words at once. A press on a column name sends no event while the table loads.
- With `loadingLabel` and no `loading`, the line of the status stays free. So nothing moves when the loading starts, and a screen reader hears the words.
- `narrowHidden` gives the columns that do not show in a container under 440 px (Q-29). The name of the row always shows, and so does a column that sorts, because a user of a phone must reach each function (WCAG 1.4.10). In print, each column shows. Put a hidden value in another place too, such as the detail of the chosen row.
- With no script, each `button` is disabled and has the look of a text.
- In the slot `rowsContent`, the page writes the same markup: `button[data-ui-sort]` in a header cell, `button[data-ui-choose-row]` in a row, `aria-sort`, `aria-current` and `data-narrow-hidden`.
- The behaviour `tableChoices` of core sends the 2 events. A page of Astro changes the table with `showSort`, `showCurrentRow` and `setLoading` of the same behaviour.
- Keyboard: Tab goes to each column name and each row name. Enter and Space do the same as a press.

### More looks of a row, a column and the header row

- `middleHidden` gives the columns that do not show in a container under 880 px (Q-31). They also do not show under 440 px. The rules of `narrowHidden` apply: the name of the row and a column that sorts always show, and print shows each column. A column is in 1 of the 2 lists only. A wide screen at 200% zoom is under 880 px too, so the page puts each hidden value in another place, such as the detail of the chosen row.
- `mutedRows` gives the rows that count less, such as a supplier that the shop does not use now (Q-32). Their text has the muted colour. The page says the reason in a cell, because the colour is only for the eye.
- `markedRow` gives the 1 row that matters, with the words in `markedLabel`, such as "Your store" (Q-33). A line in the seal is at its start, and its text has weight 500. A screen reader reads the words after the name of the row. This is the rule of the marked row of a [BarList](BarList.md).
- `barColumn` and `bars` put a bar after the number of each cell of 1 column (Q-34). A bar is 89 px wide and 8 px high. With a `limit`, it is ink on a grey track. With no `limit`, it is grey, and the largest value is a full bar. A row with no bar keeps the space, so the digits line up. The text of the cell says the value, so a screen reader does not read the bar.
- In a container under 440 px, the bar is under its number.
- `breakWords` gives the columns whose text always wraps and whose long words break, such as a column of file names (Q-37). These columns are 89 px wide or more. Each other column keeps Q-19 and Q-23.
- With `wrapHead`, the column names wrap at a space (Q-38). With no value, they stay on 1 line, as Q-20 says. With `stickyHead`, the row that takes the focus has room for a name of 3 lines or less. The page gives names that fit in 3 lines.
- `headHidden` is for a list of facts: a name and a value in each row (Q-36). The header row does not show, and a screen reader still reads the column names. No other part of the library shows such a list: [StatTiles](StatTiles.md) shows 2 to 6 main numbers, and a [List](List.md) has no second column.
- In the slot `rowsContent`, the page writes the same markup: `data-middle-hidden` and `data-break-words` on each cell of the column, and `data-muted` or `data-marked` on the row. A marked row also has a [VisuallyHidden](VisuallyHidden.md) with its words after the name.
- A bar in the slot is an `svg` with `data-part="bar"` and `aria-hidden="true"` after the number. It holds a `rect` for the track and a `rect` with the width from `barListRows` of core. A header row in the slot with `headHidden` has a VisuallyHidden in each header cell.

### The note of a row

A page with rows in the slot `rowsContent` can give a row a note: more detail that opens in the table, directly under the row (Q-21).

- The row itself is the control. A press on a place of the row opens its note, and a second press closes it. A press on a Link or a Button in the row does only the action of that part. A press that ends a selection of text does nothing.
- The behaviour writes `tabindex="0"` on the row. Enter and Space do the same as a press (WCAG 2.1.1).
- A chevron at the start of the first cell shows that the row opens. It has the muted colour and `aria-hidden="true"`. It points down while the note is open.
- After a press or a key on the row, a status region after the table says the new state 1 time. The focus stays on the row.
- The `tr` has no `aria-expanded` and no role. ARIA permits `aria-expanded` on a row only in a `treegrid`, and axe reports it. A role such as `button` would take the cells away from a screen reader.
- So the first cell holds a [VisuallyHidden](VisuallyHidden.md) text with the state, such as "Details closed" and "Details open". The page gives the 2 texts in `data-closed-label` and `data-open-label` on the `tbody`. The behaviour writes the text, and stops with no change of the table when one is missing.
- The note is the next `tr`, with `data-part="detail-row"` and an `id`. It has 1 `td` with a `colspan` over each column. The `td` holds a heading with the name of the row, the content and a quiet Button that closes the note.
- The behaviour `rowNotes` of core opens and closes the notes. 1 note is open at a time.
- Escape in the note and the close Button close it, and the focus goes back to the row (WCAG 2.4.3). When the note opens, the focus stays on the row, and the next Tab goes into the note.
- An address with the `id` of the row, such as `#case-10`, opens its note, also when the page loads. If a filter hides the row, the note opens when the row shows again.
- A [FilterBar](FilterBar.md) does not count a note. When it hides the row, the note closes.
- The note is as wide as the part of the table that shows, so the user does not scroll to the side to read it.
- With no script, each note shows, and no row has a chevron or a `tabindex`. The style hides a closed note only in `@media (scripting: enabled)`. In print, only the open note shows.

## Anatomy

| Part | Definition |
|---|---|
| scroll box | The box that holds the table, with `role="region"`, a `tabindex` and `aria-labelledby` to the caption. It scrolls to the side when the table is wider than the container, and it is then a tab stop (Q-35) |
| caption | The text of the table, from the required prop `caption`. It is also the name of the table and of the scroll box. It has the `id` that the scroll box points to. With `captionHidden`, the `caption` element holds a [VisuallyHidden](VisuallyHidden.md) and takes no space (Q-8) |
| header row | One row of header cells, one for each item of `head`. A line in the line colour is under it (K-7, L-4). Each of its texts stays on 1 line (Q-20) |
| header cell | A `th` with `scope="col"`. Its text uses the type role Label, 8 px above the line (K-7, T-2) |
| row | One `tr` for each item of `rows`. It has a 1 px line under it, inside the row size (L-4, K-7) |
| row header cell | A `th` with `scope="row"` in the column of `rowHeader`. It has the look of a cell. In a compact row, its weight is 500 (K-7, Q-14) |
| cell | One `td` for each value of a row. Its text uses the type role Body, centred in the row (K-7, T-2) |
| total row | One `tr` in the `tfoot`, from the prop `total`. All its cells have weight 500 (K-7, Q-18). It has no line of its own. The line of the last row is above it |
| note | The `tr` with `data-part="detail-row"` under its row. Only in the slot `rowsContent` (Q-21) |
| number column | A column whose index is in `numeric`. Its cells use tabular figures (T-1, K-7). Its cells and its header cell align to the end (Q-2) |
| column button | The `button` in the header cell of a sortable column. It is 29 px high, and its icon is 5 px from the name. In a number column the icon is before the name, so the name stays above the digits (Q-26) |
| row button | The `button` in the row header cell with `chooseRows`. It has the line of a [Link](Link.md) (Q-27) |
| marked words | A VisuallyHidden with `markedLabel` after the name of the marked row (Q-33) |
| bar | An `svg` with `data-part="bar"` after the number of a cell (Q-34) |
| status | The line under the table with `role="status"` and `loadingLabel` while the table loads (Q-28) |
| focus ring | The 2 px ring on the scroll box on `:focus-visible`, 2 px outside the edge (L-4) |

- The slot `rowsContent` shows in place of the text rows. It holds the `thead` and the `tbody`, for cells with a Link, a Button, code or strong text (Q-11). It has one form in each library. Astro: the named slot. Svelte: the snippet. React: the prop, a React node.
- With the slot, `head` and `rows` hold the same words as plain text. The page writes `scope` and `data-num` on its cells, as the Table does.
- In the slot, the Table cannot read the text of a cell. So the page writes `data-short` on each short cell. The core package gives the function `isShortCell(text)` for this rule (Q-19).
- With no slot, each text comes from a prop.
- The Table and its rows stay square (L-5, K-7). The Table has no fill and no outer edge. K-7 gives only the header line and the row lines.
- The Table has no coloured row and no row tone (S-3, K-5).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `head` | `string[]`, required | None | The text of each header cell, from left to right |
| `rows` | `string[][]`, required | None | The values of each row. Each inner list has one value for each header cell, or fewer. See the bullets under this table |
| `caption` | `string`, required | None | The text of the caption. It is also the accessible name of the table and of the scroll box. See Q-8 |
| `captionHidden` | `boolean` | `false` | The caption does not show, and a screen reader still reads it. Use it when a heading above the table shows the same words (K-7, Q-8, Q-16) |
| `id` | `string` | No value | The id of the `table` element. A [FilterBar](FilterBar.md) finds the table with it, by its prop `table`. With no value, the `table` element has no `id` attribute |
| `numeric` | `number[]` | `[]` | The indexes of the number columns. The first column has the index 0 |
| `rowHeader` | `number` | `0` | The index of the column whose cells name each row. Each of those cells is a `th` with `scope="row"` (Q-14) |
| `total` | `string[]` | No value | The values of the total row, one for each header cell, or fewer. With no value or an empty list, the Table has no total row (Q-18) |
| `compact` | `boolean` | No value | The compact row of K-7: 34 px high, 13 px between columns and a row header cell of weight 500. With no value, each row is the comfortable row of 55 px (Q-1) |
| `stickyHead` | `boolean` | `false` | The header row stays at the top of the window while the table fits in its container (Q-22). Use it for a table that is higher than the window |
| `sortable` | `number[]` | `[]` | The indexes of the columns that the user can sort (Q-26) |
| `sortColumn` | `number` | No value | The index of the sorted column |
| `sortDirection` | `"ascending"`, `"descending"` | `ascending` | The direction of the sorted column. It needs `sortColumn`. |
| `chooseRows` | `boolean` | `false` | The user can choose a row (Q-27) |
| `currentRow` | `number` | No value | The index of the current row in `rows`. An index with no row shows no current row |
| `loading` | `boolean` | `false` | The table waits for new rows (Q-28). It needs `loadingLabel` |
| `loadingLabel` | `string` | No value | The words of the status while the table loads, such as "Loading the orders" |
| `narrowHidden` | `number[]` | `[]` | The indexes of the columns that do not show in a container under 440 px (Q-29). It cannot hold the column of `rowHeader` or a column of `sortable` or `sortColumn` |
| `middleHidden` | `number[]` | `[]` | The indexes of the columns that do not show in a container under 880 px (Q-31). It has the limits of `narrowHidden`, and no column of that list |
| `headHidden` | `boolean` | `false` | The header row does not show, and a screen reader still reads it (Q-36). Not with `sortable` |
| `wrapHead` | `boolean` | `false` | The column names wrap at a space (Q-38) |
| `breakWords` | `number[]` | `[]` | The indexes of the columns whose text wraps and whose long words break (Q-37) |
| `mutedRows` | `number[]` | `[]` | The indexes of the rows in the muted colour (Q-32) |
| `markedRow` | `number` | No value | The index of the 1 row that matters (Q-33). It needs `markedLabel` |
| `markedLabel` | `string` | No value | What the marked row is, for a screen reader |
| `barColumn` | `number` | No value | The index of the column with a bar in each cell (Q-34). It needs `bars` |
| `bars` | List of `{ value, limit? }` | No value | The value of each bar, in the order of `rows`. `limit` is the value of a full bar |

- A row with fewer values than header cells renders an empty `td` for each missing value. Then each row has one cell for each header cell.
- `rows` can be empty, and a cell of a row or of the header row can be an empty text.
- The total row follows the rule of a row: fewer values give empty cells, and more values are an error. The value in the column of `rowHeader` is required, because it names the total row.
- A row with more values than header cells is an error. The component reports the error and renders no extra cell.
- Each prop name is an approved term or a plain word. `captionHidden` is the term caption with the state hidden.
- The core contract makes `caption` required (owner answer to Q-8, 2026-12-22).
- The Table writes `data-compact` on the scroll box and `data-hidden` on the hidden caption. Each attribute has no value, and it is absent when the prop is not true.
- The import source has no row header. This spec adds the prop `rowHeader` (Q-14), so each row has a name.

| Event | Payload | When |
|---|---|---|
| `changeSort` | `{ column, direction }` | The user presses a column name. The sorted column turns round. Each other column starts with `"ascending"` |
| `chooseRow` | `{ row }` | The user presses a row. The index counts the rows of the table, with no note |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). The Table changes nothing itself: the page owns the order and the current row.

## States

| State | When it applies | Look and rule |
|---|---|---|
| hover | The pointer is on a body row | The row has `color.surface`, with the fade of M-3 (Q-24) |
| hover on a button | The pointer is on a column name or a row name | The column name fades to the text colour. The line under a row name fades to the strong edge, as a Link (K-11, M-3) |
| sorted | The column of `sortColumn` | The name and the arrow have the text colour. `aria-sort` gives the direction (K-7) |
| current | The row of `currentRow` | `color.surface`, and a 1 px line in the strong edge at its start, 8 px from the text, as the current [Link](Link.md) (L-4) |
| muted | A row of `mutedRows` | Its text has the muted colour (C-1, Q-32) |
| marked | The row of `markedRow` | A 1 px line in the seal at its start, 8 px from the text, and weight 500 (C-3, Q-33). A row that is current and marked has the fill of the current row and the line of the marked row |
| loading | `loading` | The text of the body has the muted colour. The words show under the table (K-7) |
| disabled | A button with no script | The look of a text, with no icon and no line (K-7) |
| focus-visible | The scroll box has the keyboard focus | A 2 px ring in the focus colour, 2 px outside the edge. The layout does not move (L-4) |

- When the columns are wider than the container, the scroll box scrolls to the side. The scrollbar is a thin thumb in the line colour on a clear track (M-4, Q-12). The base style gives these colours to each scroll area, so the Table style sets only the thin width.
- A row with a note is a control. On hover it has `color.surface`, with the fade of M-3 and the pointer `pointer`. On `:focus-visible` it has the 2 px ring inside its edge, because the scroll box cuts a ring outside it (L-4). The first cell and the last cell of each row have 8 px at the side (`space.3`), so the ring crosses no text.
- A control in a cell keeps its own focus ring, 2 px outside its edge. The scroll box has 8 px of room for it, also in the first and the last column, in the header row and in the last row (L-4). The room is only there while the control has the focus. With `data-fits` the box cuts nothing, so it needs no room.
- The parent layout gives the Table 8 px of space or more on each side. With less space at the edge of the window, the page can scroll to the side while a control has the focus.
- While a working [AgentAura](AgentAura.md) is in a cell, the box is 21 px (`space.5`) larger on each side, so it shows the light and cuts only its faint end. No text and no line moves. The parent layout then gives 21 px of space or more on each side (Q-30). A press on a control that is closer can go to the box and miss the control.
- The browser scrolls the box to a control that is out of view. It does not scroll to a control that shows in part, so the user scrolls to see the rest of that control and of its ring.
- Each other body row has `color.surface` on hover too, with the fade of M-3 (Q-24). It is a help for the eye, not a sign of a control, so the pointer does not change. On a [Card](Card.md), the 2 colours are the same and nothing shows. A device with no hover shows no fill.
- A row never shows a state with colour. A row with an error has no wash (S-3, K-5, P-7).

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.comfortable` | `--ui-size-row-comfortable` | 55 px: 54 px plus the 1 px line | K-7, S-1, S-5 | The height of a comfortable row, the default (Q-1) |
| `size.row.compact` | `--ui-size-row-compact` | 34 px: 33 px plus the 1 px line | K-7, L-4 | The height of a row with `compact`, for logs and dense data (Q-1) |
| `space.5` | `--ui-space-5` | 21 px | K-7, L-3 | The space between columns in a comfortable row: P of 55 px |
| `space.2` | `--ui-space-2` | 5 px | K-7 | From a column name to its icon (Q-26). From a number to the bar under it (Q-34) |
| `color.strong` | `--ui-color-strong` | The strong edge | L-4 | The line at the start of the current row (Q-27) |
| `color.seal` | `--ui-color-seal` | The seal | C-3, K-11 | The line under a row name that is a button (Q-27), and the line of the marked row (Q-33) |
| `space.8` | `--ui-space-8` | 89 px | L-1 | The width of a bar (Q-34), and the least width of a column of `breakWords` (Q-37) |
| `space.7` | `--ui-space-7` | 55 px | L-1 | The least width of a bar under its number (Q-34) |
| `color.chart-context` | `--ui-color-chart-context` | Ink at 45% | K-9 | The track of a bar, and a bar with no track (Q-34) |
| `radius.small` | `--ui-radius-small` | 5 px | L-5 | The focus ring of a column button and a row button |
| `space.4` | `--ui-space-4` | 13 px | K-7, L-3 | The space between columns in a compact row: P of 34 px. The space from a number to its bar (Q-34). The space above and under the text of a cell in a comfortable row, so a cell with wrapped text keeps 13 px from the lines (Q-6) |
| `space.3` | `--ui-space-3` | 8 px | K-7, L-1 | From the header cell text to the header line. The height of a bar (Q-34). From the caption to the header row (Q-3). In a table with notes, from the 2 ends of a row to its text (Q-21). The room of the scroll box for the focus ring of a control in a cell (L-4) |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The header line and the line under each row. The line at the start of the current row and of the marked row |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4, K-7, C-1, C-2 | The header line, the row lines and the scrollbar thumb. Decoration only. Not an ink line |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The text of each cell |
| `color.surface` | `--ui-color-surface` | The surface | M-3 | A body row, on hover (Q-21, Q-24) |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the fill of a row (Q-24) |
| `height.large` | `--ui-height-large` | 55 px | S-5 | In the style of the [Frame](Frame.md): the place of a header row that stays under its top bar (Q-22) |
| `color.page` | `--ui-color-page` | The ground | C-1, C-2 | Behind a header row that stays in place. On a Card, a Dialog, a Popover and a ChatBubble, it is `color.surface`. In a side slot of a Frame, it is `color.side` (Q-22) |
| `space.9` | `--ui-space-9` | 144 px | L-1 | The least width of a long cell (Q-23) |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The text of each header cell: C-1 gives muted for labels. The caption (Q-3) |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the Table. The header cells do not use a monospace |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400, letter spacing 0 | T-2, K-7 | The text of each cell, centred in the row |
| `type.h4.weight` | `--ui-type-h4-weight` | 500 | K-7 | The weight of a row header cell in a compact row (Q-14), and of each cell of the total row (Q-18) |
| `type.label.*` | `--ui-type-label-*` | 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2, K-7 | The text of each header cell |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2, K-10 | The caption, above the table (Q-3) |
| No path | None | `font-variant-numeric: tabular-nums` | T-1, K-7 | Tabular figures in each cell |
| No path | None | Square corner, no radius | L-5, K-7 | The Table, its rows and its cells |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4 | The focus ring of the scroll box |
| `focus.width` | `--ui-focus-width` | 2 px | L-4 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4 | The space from the edge to the focus ring |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | M-4 | The scrollbar thumb under the pointer, in both modes (Q-12). The base style sets it for each scroll area |
| No path | None | `scrollbar-width: thin` | M-4 | The scrollbar of the scroll box. It reserves no gutter (Q-12) |

- The style sets the height of each row from the row size. The 1 px line is inside that height (L-4).
- A compact row has no space above and under its text. No rule gives this value: see [Q-17](#questions-to-the-owner). So a cell with 2 lines of text is 53 px high.
- The total row has the size and the column space of the other rows. In a compact table, it has 3 px (`space.1`) above and under its text, so a long name that wraps does not touch the line above it. With 1 line of text, the row stays 34 px high.
- A sum in a number column of the total row stays on 1 line.
- All text uses greyscale smoothing (T-2).
- The header row is 30 px (Q-4). It has no ground of its own (Q-5), except with `stickyHead` (Q-22).
- The Table has no outer space token. The parent layout sets the gap (L-3, Q-10).
- A short cell has `white-space: nowrap`, a CSS keyword. The limit of 32 characters is one constant of the core package, `CELL_LIMIT`, not a token (Q-19).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `table`, `caption`, `thead`, `tbody`, `tr`, `th` and `td`. Each header cell has `scope="col"`. Each cell of the `rowHeader` column is a `th` with `scope="row"`, so a screen reader reads the row name with each cell (Q-14). The caption is required, and it is the name of the table. The scroll box around the table has `role="region"`, a `tabindex` and `aria-labelledby` to the caption. While it scrolls, it is a tab stop with a name (Q-35), so a keyboard user can scroll it with the arrow keys. The table stays a native table. A row never shows a state with colour only (S-3, K-5) |
| DS-2 | Test these pairs in each mode: `color.text` on `color.page` (17.66 and 16.44 to 1) and on `color.surface` (16.29 and 15.12 to 1). `color.muted` for the header text and the caption on `color.page` (6.09 and 5.54 to 1) and on `color.surface`, the card (5.62 and 5.10 to 1). `color.focus` on `color.page` (4.52 and 5.02 to 1) and on `color.surface`, the card (4.17 and 4.62 to 1). The line colour is decoration, so it has no contrast need (C-5). For the scrollbar thumb, see Q-12 |
| DS-3 | The style uses only the variables of the section "Tokens". Tabular figures, the square corner and the scrollbar keywords are CSS keywords, not values |
| DS-4 | The spec uses the terms Table, DataTable, FilterBar, caption, focus ring, focus-visible, slot, line, text, ground and space. Proposed terms are at the end |
| DS-5 | On `:focus-visible`, the scroll box shows a 2 px outline in `color.focus` with an offset of 2 px (L-4). Do not remove the outline with no ring in its place |
| DS-6 | The scroll box is the one control of the Table, with each row that has a note. Such a row is 34 px high or more. A Link in a cell is an inline target. The scroll box is as large as the Table, so it is larger than 24 by 24 px. The scrollbar is a control of the browser, so WCAG 2.5.8 does not apply to its thumb |
| DS-7 | The fill of a row, the colour of a column name and the line of a row name fade on hover (M-3). With reduced motion, they change with no fade (M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `caption: "Orders of each day"`, `head: ["Day", "Result", "Time (h)"]`, `rows: [["Monday", "Pass", "2.5"], ["Tuesday", "Fail", "4.0"]]`, `numeric: [2]` | A caption, a header row of 3 cells, 2 rows and one number column |
| `long` | `caption: "Orders of each day of a long month, with long values that wrap"`, `head: ["Day", "Result", "Time (h)", "Note"]`, 12 rows: `day-01` to `day-12`, `Fail` in each fourth row from the first and `Pass` in the others, a time from `1.5` to `2.6`, and the note `"A long note for day N that must wrap in a narrow column"`, `numeric: [2]` | Many rows, a long caption and a long cell. It shows the scroll box on a narrow screen. See Q-6 |
| `compact` | The props of `default` and `compact: true` | Rows of 34 px, 13 px between columns and row header cells of weight 500 (Q-1, Q-14) |
| `captionHidden` | `caption: "Orders"`, `captionHidden: true`, `head: ["Day", "Result", "Time (h)"]`, `rows: [["Monday", "Pass", "2.5"]]`, `numeric: [2]` | A table with a name that does not show |
| `total` | `caption: "Items of order 2178"`, `head: ["Item", "Pieces", "Price"]`, `rows: [["Wool blanket, grey", "1", "549 kr"], ["Candle holder, brass", "1", "199 kr"]]`, `numeric: [1, 2]`, `total: ["Total", "2", "748 kr"]` | A total row in weight 500 at the end (Q-18) |
| `totalCompact` | `caption: "Orders of each store"`, `head: ["Store", "Orders", "Total"]`, 4 rows, `numeric: [1, 2]`, `compact: true`, `total: ["Total of the 4 stores with an order this week", "14", "14 032 kr"]` | A total row of 34 px with a long name that wraps in a narrow column |
| `stickyHead` | The caption, the `head` and the `numeric` of `default`, `stickyHead: true`, and 40 rows: `day-01` to `day-40`, `Fail` in each fourth row from the first and `Pass` in the others, and a time from `1.5` to `5.4`. A story shows it in a frame of 1000 px and of 320 px | At 1000 px, the header row stays at the top of the window, and no row shows through it. At 320 px, the table scrolls in its box, and the header row scrolls with the rows (Q-22) |
| `ascending` | `caption: "Orders of each store"`, `head: ["Store", "City", "Orders", "Total"]`, 3 rows from North to South, `numeric: [2, 3]`, `sortable: [0, 2, 3]`, `sortColumn: 0` | The arrow of the sorted column, the icon of 2 others and a column with no button (Q-26) |
| `descending` | As `ascending`, with the rows from South to North and `sortDirection: "descending"` | The arrow points down |
| `chooseRows` | The table of `ascending` with no sort, `chooseRows: true`, `currentRow: 1` | The current row and 3 row names that are buttons (Q-27) |
| `loading` | As `ascending`, with `loading: true`, `loadingLabel: "Loading the orders"` | The muted rows and the words (Q-28) |
| `narrowHidden` | The table of `ascending` with no sort, `narrowHidden: [1, 2]` | At 440 px each column shows. Under it, only the store and the total show (Q-29) |
| `middleHidden` | The table of `ascending` with no sort, `middleHidden: [1]`, `narrowHidden: [2]` | At 880 px each column shows. Under it, the city does not show. Under 440 px, the orders do not show either (Q-31) |
| `mutedRows` | 3 suppliers with a state, `mutedRows: [1]` | The text of the second row is muted, and its state says "Stopped in May" (Q-32) |
| `markedRow` | The table of `ascending` with no sort, `markedRow: 1`, `markedLabel: "Your store"` | The seal line, weight 500 and the hidden words (Q-33) |
| `bars` | 3 stores with a percent, `barColumn: 2`, a `limit` of 100 and a total | 3 bars on a track, a full bar for 104, and digits that line up with the total (Q-34) |
| `breakWords` | 2 file names, `breakWords: [0]` | At 320 px the long name breaks, and nothing scrolls (Q-37) |
| `wrapHead` | 3 long column names, `wrapHead: true` | At 320 px the names wrap at a space (Q-38) |
| `headHidden` | 3 facts of an order, `headHidden: true` | The rows with no header row (Q-36) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `stickyWrapped` | As `stickyHead`, with `wrapHead` and `middleHidden: [1]`, at 220 px | The second column hides. The column names wrap, have 3 lines or less, stay at the top of the window and cover no row (Q-22, Q-31, Q-38) |
| `inASideColumn` | As `stickyHead`, in the slot `left` of a Frame | The header row has `color.side`, the colour of its ground. It stays at the top edge of the column, and no row shows above it (Q-22) |
| `inADialog` | As `stickyHead`, in a Dialog on a page with a top bar, at 1440 px and 390 px | The header row stays at the top edge of the Dialog. No row shows above it (Q-22) |
| `inADialogWithAClose` | As `stickyHead`, in a Dialog with `closeLabel` | The header row stays at the top edge of the Dialog. The close button is 13 px after the last column (Q-22) |
| `shortCells` | `caption: "Checks of each rule"`, `head: ["Rule", "Result", "Note"]`, `rows: [["R-M10", "Not checked", "A note of 32 characters is short"], ["R-M11", "Pass", "A note of 33 characters can wrap."]]`, in a frame of 390 px | The first 5 short cells and the note of 32 characters stay on 1 line. The note of 33 characters wraps (Q-19) |
| `shortCellsSlot` | The words of `shortCells` in the slot `rowsContent`, with a Link in the first cell of each row | The page writes `data-short`. The look is the look of `shortCells` |
| `firstLine` | As `shortCells`, with `head: ["Rule of the project", "Result", "Note"]` | The header cell stays on 1 line. The 3 cells of the second row align on their first line (Q-20) |
| `longCell` | As `shortCells`, with 4 short columns and 1 long cell, in a frame of 320 px | The long cell is 144 px wide or more. The page does not scroll to the side (Q-23) |
| `rowHover` | As `default`. The test puts the pointer on a row | The row has `color.surface`. Each text in it has 4.5:1 or more (Q-24) |
| `rowNote` | 3 rows in the slot `rowsContent`, each with a note, under a FilterBar | A press on the row and Enter on the row open the note under it. A second press closes it, and a second note closes the first. Escape closes it, and the focus is on the row. The hidden text says the state. A press on a Link in the row opens no note. The count of the FilterBar is 3 (Q-21) |
| `rowNoteLink` | As `rowNote`, with an address that ends in the `id` of the third row | The note of the third row is open after the page loads (Q-21) |
| `focusFromCode` | As `narrowHidden`, in a frame of 700 px and of 100 px | At 700 px, Tab does not stop at the box, and code can focus it. At 100 px, Tab stops at it (Q-35) |
| `edgeControl` | 2 orders in the slot `rowsContent`, with a Link in each header cell and a Link or a Button in the first and the last cell of each row. The test moves the focus with Tab | The box cuts no side of a focus ring. The table and the part after it stay in their place (L-4) |
| `edgeControlCompact` | As `edgeControl`, with `compact` and `captionHidden` | The same, also at the top of the header row and under the last row |
| `edgeControlNarrow` | As `edgeControl`, in a frame of 320 px | The same in a table that scrolls to the side, at each end of the scroll |
| `sortsAndChooses` | 3 stores. The page sorts them after `changeSort` and marks the row after `chooseRow` | The order changes, the focus stays on the column name, and the current row moves with its store |
| `lightNotCut` | 3 orders with an AgentAura in the first and the last cell of each row. 2 of them work | The box has 21 px of room around each aura. Nothing moves when the agent stops (Q-30) |

- The tests check `data-short` in each library: a text of 32 characters has it. A text of 33 characters, an empty cell and a header cell do not.
- The axe check finds no violation in `rowNote`, with a note open and with no note open.
- A test checks `shortCells` at 320 px: the Table scrolls in its own box, and the page does not scroll to the side (WCAG 1.4.10).
- The fixtures keep the names of the import source. The example text is neutral.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. K-7 gives 2 row sizes: comfortable 55 px is the default, compact 34 px is for logs and dense data. The import source has no prop for it. S-5 gives rows of 55 px on a phone | Owner answer, 2026-12-22: the prop `compact` gives the compact row of 34 px with 13 px between columns (K-7). The default stays the comfortable row of 55 px. This answer replaces option A, which had no prop |
| Q-2 | Closed. No rule says how a number column aligns. T-1 and K-7 give only tabular figures | Owner answer, 2026-12-22: option A. The cells and the header cell of a number column align to the end, so the digits line up |
| Q-3 | Closed. No rule gives the look of the caption of a Table. K-10 gives a muted caption for a picture | Owner answer, 2026-12-22: option A. The caption is `type.small.*` in `color.muted`, above the table, 8 px from the header row (K-10, L-1). With `captionHidden`, it takes no space (Q-8) |
| Q-4 | Closed. K-7 gives the header text 8 px above its line. No rule gives the height of the header row or the space above its text | Owner answer, 2026-12-22: option A. No space above the header text. The header row is 21 px of text, 8 px and the 1 px line: 30 px |
| Q-5 | Closed. The header row stays at the top of the scroll box. A header that stays in place needs a ground, so the rows do not show under it. No rule gives it | Owner answer, 2026-12-22: option B. The header row does not stay in place. It scrolls with the rows and needs no ground |
| Q-6 | Closed. K-7 gives the row height. No rule says what a long cell does | Owner answer, 2026-12-22: option A. The text wraps, and the row size is the least height of the row. A wrapped cell of a comfortable row keeps 13 px (`space.4`) from the lines. Q-17 asks about a compact row. Changed by Q-19, 2026-12-27: a cell of 32 characters or less does not wrap |
| Q-7 | Closed. K-7 gives the space between columns. No rule gives a space at the start of the first column or at the end of the last column | Owner answer, 2026-12-22: option A. No space at the outer edges. The text of the first column aligns with the caption and the text of the page |
| Q-8 | Closed. `caption` is optional in the import source. Without a caption, the table and the scroll box have no name (DS-1) | Owner answer, 2026-12-22: option A. `caption` is required. The core contract follows. If a title directly above says the same, the prop `captionHidden` keeps the caption for a screen reader only (K-7) |
| Q-9 | Closed. The import source puts the tab stop and the scroll on the `table` itself. A table that a style turns into a block can lose its table role in some browsers | Owner answer, 2026-12-22: option B. A box around the native table with `role="region"`, `tabindex="0"` and `aria-labelledby` to the caption is the tab stop of the scroll. The table stays a native table |
| Q-10 | Closed. No rule gives the space around a Table. The import source sets one | Owner answer, 2026-12-22: option A. The Table has no outer space. The parent layout sets the gap (L-3) |
| Q-11 | Closed. S-3 and K-5 say that a row with an error shows the error icon and the word "Error". A cell of the import source holds text only | Owner answer, 2026-12-22: a cell can hold a Link, code and strong text, in the slot `rowsContent`. This replaces the answer "text only" of the same day. A page that must show an error writes the word "Error" in the cell, or uses a DataTable |
| Q-12 | Closed. Owner answer, 2026-12-22: the thumb under the pointer is `color.subtle` in both modes, and M-4 says so. Open: does the thin thumb need 3:1? The thumb at rest in the line colour has 1.35 and 1.42 to 1, under the 3:1 of DS-2 for a part of a control. The arrow keys also scroll the box | Owner answer, 2026-12-22: option A. The thumb at rest keeps the line colour of M-4, and the thin thumb needs no 3:1: the browser draws it, and the arrow keys scroll the box. The thumb under the pointer is `color.subtle` in both modes (M-4). The gutter of M-4 is for the page only, so the scroll box reserves none |
| Q-13 | Closed. The `aria-labelledby` of the scroll box needs an `id` on the caption. No answer says where the id comes from | Owner answer, 2026-12-22: option A. `partId` of the core package gives the id. Astro calls it with no key. Svelte and React give the key of `$props.id()` or `useId` |
| Q-14 | Closed. The first cell of a row is a `td` in the import source. A screen reader that moves down a column reads no row name (WCAG 1.3.1) | Owner answer, 2026-12-22: option A. The prop `rowHeader` gives the column whose cells name each row, default 0. Each of those cells is a `th` with `scope="row"`. K-7 gives its weight: 400 in a comfortable row, as a cell, and 500 in a compact row |
| Q-15 | Closed. The scroll box cuts the wide columns on paper. No rule covers print | Owner answer, 2026-12-22: option A. In print the scroll box shows each column, with no scroll |
| Q-16 | Closed. A table of a Markdown text has no caption, and a Table needs a name | Owner answer, 2026-12-22: the heading above names the table for a screen reader, and nothing more shows. The prop `captionHidden` does this |
| Q-17 | Open. No rule gives the space above and under the text of a compact row. With one line of text, the row size gives it. With 2 lines, the text touches the lines | Option A, built until the owner answers, as the design guide shows: 0 px. Option B: 3 px (`space.1`), so 2 lines of text do not touch the lines, and a row with one line of text stays 34 px |
| Q-18 | Closed. The total of a table looked like one more item | Owner answer, 2026-12-27: option A, "Bold end". The total row has weight 500 and no line of its own. K-7 has the rule |
| Q-19 | Closed. A short value, such as "Not checked" or "R-M10", wrapped in a narrow column while a long note next to it had space | Owner answer, 2026-12-27: approved in the plan of the site improvements. A body cell of 32 characters or less stays on 1 line (K-7). A longer cell wraps, as in Q-6. The cost: a Table with many short columns scrolls to the side sooner on a phone |
| Q-20 | Closed. A column name wrapped, and a short value sat in the centre of a high row, far from the first line of its note | Owner answer, 2026-12-28: "table headers must have always one line" and "align text in tables vertical". The header cells do not wrap, and the cells align on the first line (K-7). The cost: a long column name makes its column wide, so a Table scrolls to the side sooner. Give each column a short name |
| Q-21 | Closed. How does a reader open the note of a row? A: a Button in the first cell. B: the note in a [Dialog](Dialog.md). C: a `treegrid`. D: a press on the row | Owner answer, 2026-12-28: "Press on the row". The row takes the keyboard focus too, and a hidden text gives its state to a screen reader. The limit: a screen reader does not call the row a button, so the hidden text must say that it opens |
| Q-22 | Closed. On a long table, the reader lost the names of the columns. Q-5 says that the header row does not stay in place, because it needs a ground | Owner answer, 2026-12-28: "Accept all". An option, `stickyHead`. The header row stays at the top of the window while the table is not wider than its container. This changes the answer of Q-5 for a table with the option |
| Q-23 | Closed. A long cell next to many short cells got a column of 3 words | Owner answer, 2026-12-28: "Accept all". A cell of 33 characters or more has a least width of 144 px, `space.9`. The site had 216 px, which is not a step of L-1 |
| Q-24 | Closed. The site gives a row a fill on hover, so the eye keeps the line. The states of this spec say that a row with no note has no hover look, because it is not a control. A row with a note has one (Q-21) | Owner answer, 2026-12-28: "Accept all". Each body row has `color.surface` on hover, so the eye keeps the line. A row with a note also has the pointer `pointer` and a chevron, so the user knows which row opens |
| Q-25 | Closed. On a phone, the site shows each row of 1 table as a stack, with no scroll to the side | Owner answer, 2026-12-28: "Accept all". The Table scrolls to the side in its own box. It has no stack |
| Q-26 | Open. Who sorts the rows, and how does a column show that the user can sort it? | Option A, built until the owner answers: the page sorts, and the Table sends the event. An unsorted column has the sort icon, and the sorted one has an arrow. Option B: the Table sorts the texts, which is wrong for a formatted number |
| Q-27 | Open. What is the look of the current row, and how does the user choose it? | Option A, built: the surface colour and the 1 px strong line of the current Link. The name of the row is a button with the line of a Link. Option B: a chevron in each row, as for a note |
| Q-28 | Open. What does a table show while it loads? | Option A, built: the old rows in the muted colour and the words under the table. Option B: grey bars in the place of the texts |
| Q-29 | Open. When does a column hide? | Option A, built: in a container under 440 px, the step of the Pager and the BarList. Option B: 880 px, the step of the Frame |
| Q-30 | Open. How much room does the light of an AgentAura get in a table? | Option A, built: 21 px, the blur of the light. Option B: 34 px, but then a page with less space at its side scrolls sideways |
| Q-31 | At which width does the second list of columns hide? | Open. Option A, built: in a container under 880 px, the step of the Frame. Option B: a new step, such as 640 px |
| Q-32 | What is the look of a row that counts less? | Open. Option A, built: the muted text colour in the full row. Option B: only the name is muted. A fill or a line through the text would be a row tone, which S-3 does not permit |
| Q-33 | What is the look of the 1 row that matters? | Open. Option A, built: a 1 px line in the seal at its start and weight 500, as the line of the current row (L-4). A line of 2 px needs an exception in L-4. Option B: a Badge in a cell and no other look. The seal stands for 1 mark (C-3), so only 1 row can have it |
| Q-34 | Can a bar stand in a cell? | Open. Option A, built: the bar of the BarList, 89 px wide, after the number. Under 440 px it is under the number, so a compact row is about 45 px high, not 34 px. This changes the answer of Q-3 of the [BarList](BarList.md). Option B: the full width of the column, with the number above |
| Q-35 | Is the scroll box a Tab stop when nothing scrolls? | Open. Option A, built: no. A stop with no use costs each user of the keyboard 1 press for each table. The [DataTable](DataTable.md) has the same rule. Option B: always a stop, as before |
| Q-36 | How does a page show facts with no header row? | Open. Option A, built: `headHidden`, so a screen reader keeps the column names. Option B: a new component with a `dl` |
| Q-37 | A long word or a file name makes its column wide. May it break? | Open. Option A, built: only in the columns of `breakWords`, which are 89 px wide or more. The 144 px of Q-23 stay for each other long cell. Option B: in each table |
| Q-38 | May a column name wrap? Q-20 says no | Open. Option A, built: only with `wrapHead`. Option B: never, and the page gives short names |

- The core function `tableProblems` refuses a total row with more values than header cells or with no name, an empty caption, an `id` that holds white space or `#`, an empty header row, a row with more values than header cells and a number column that is not the index of a header cell. The build fails with the problem.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| comfortable | variant | The default row size of a Table: 55 px, for most data. Do not use: normal (for a row), loose |
| scroll box | anatomy | The box of a Table that scrolls to the side on a narrow screen. It is a tab stop with the caption as its name. Do not use: wrapper, container (for this box) |
| total | anatomy | The prop of a Table and a DataTable with the values of the total row. Do not use: footer, sum |
| total row | anatomy | The last row of a Table, in the `tfoot`, with the sums that the page gives. Do not use: footer row, summary row, sum row |
| header row | anatomy | The first row of a Table, with the name of each column. Do not use: head row, thead (in prose) |
| sortable | anatomy | The prop of a Table with the columns that the user can sort. Do not use: orderable |
| current row | anatomy | The row of a Table that the page shows now. Do not use: active row, selected row |
| narrowHidden | concept | A column of a Table that does not show in a narrow container. Do not use: collapsed column |
| middleHidden | concept | A column of a Table that does not show in a container of a middle width. Do not use: tablet column |
| marked row | anatomy | The 1 row of a Table that matters, with a line in the seal. Do not use: highlighted row |
| muted row | anatomy | A row of a Table that counts less, in the muted colour. Do not use: inactive row, greyed row |
| short cell | anatomy | A body cell or a row header cell with a text of 1 to 32 characters. It stays on 1 line. Do not use: compact cell |
| note | anatomy | More detail about 1 row of a Table, in the next row. It opens with a press on the row. Do not use: expanded row, drawer |
