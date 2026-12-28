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
- The Table formats no value. The page formats each value before it gives the value to the Table.
- The Table holds no logic and no script. It writes no style attribute and no inline handler.
- The Table holds no fixed text. The caption, the header cells and the cells come from the props, or the cells come from the slot `rowsContent`.
- Narrow screen: the Table is never wider than its container. When the columns need more width, the Table scrolls to the side in its own box. The page does not scroll to the side.
- This is the one exception to WCAG 1.4.10 Reflow at 320 px: only a Table can scroll in its own box ([accessibility.md](../docs/design/principles/accessibility.md)).
- The scroll box is a box around the native table. It has `role="region"`, `tabindex="0"` and `aria-labelledby` with the id of the caption (Q-9). Q-13 gives where the id comes from.
- The scroll box is the tab stop of the scroll. A Link in a cell of the slot `rowsContent` is a tab stop of its own. The table stays a native table.
- The caption is required (Q-8). So the table and the scroll box always have a name.
- If a title directly above the Table says the same as the caption, the page sets `captionHidden`. The caption is then for a screen reader only (K-7, Q-8).
- For logs and dense data, the page sets `compact`. The rows are then 34 px high (K-7, Q-1).
- The Table sets no outer space. The parent layout sets the gap around it (L-3, Q-10).
- Keyboard: Tab moves the focus to the scroll box. The Left and Right arrow keys then scroll it. The browser gives these keys.
- Screen reader: it reads the caption as the name of the table, and the count of rows and columns. It reads the column name with each cell.
- The header row scrolls with the rows. It does not stay at the top of the scroll box (Q-5).
- In print, the scroll box shows each column (Q-15).
- The prop `total` gives a total row at the end of the table (Q-18). The page computes each total. The Table adds no numbers.
- The total row is in a `tfoot`, after the `tbody`. A FilterBar reads only the rows of the `tbody`, so it never hides the total row and never counts it.
- The cell in the column of `rowHeader` names the total row. It is a `th` with `scope="row"`, so a screen reader reads "Total" with each sum.
- With the slot `rowsContent`, the prop `total` still gives the total row. A page that needs a Link or code in the total row writes its own `tfoot` in the slot, and gives no `total`.
- In print, the total row shows 1 time, at the end of the table. A browser repeats a `tfoot` on each page, and a total under a part of the rows is wrong.

## Anatomy

| Part | Definition |
|---|---|
| scroll box | The box that holds the table, with `role="region"`, `tabindex="0"` and `aria-labelledby` to the caption. It scrolls to the side when the table is wider than the container. It is the one tab stop when no cell holds a Link |
| caption | The text of the table, from the required prop `caption`. It is also the name of the table and of the scroll box. It has the `id` that the scroll box points to. With `captionHidden`, the `caption` element holds a [VisuallyHidden](VisuallyHidden.md) and takes no space (Q-8) |
| header row | One row of header cells, one for each item of `head`. A line in the line colour is under it (K-7, L-4) |
| header cell | A `th` with `scope="col"`. Its text uses the type role Label, 8 px above the line (K-7, T-2) |
| row | One `tr` for each item of `rows`. It has a 1 px line under it, inside the row size (L-4, K-7) |
| row header cell | A `th` with `scope="row"` in the column of `rowHeader`. It has the look of a cell. In a compact row, its weight is 500 (K-7, Q-14) |
| cell | One `td` for each value of a row. Its text uses the type role Body, centred in the row (K-7, T-2) |
| total row | One `tr` in the `tfoot`, from the prop `total`. All its cells have weight 500 (K-7, Q-18). It has no line of its own. The line of the last row is above it |
| number column | A column whose index is in `numeric`. Its cells use tabular figures (T-1, K-7). Its cells and its header cell align to the end (Q-2) |
| focus ring | The 2 px ring on the scroll box on `:focus-visible`, 2 px outside the edge (L-4) |

- The slot `rowsContent` shows in place of the text rows. It holds the `thead` and the `tbody`, for cells with a Link, a Button, code or strong text (Q-11). It has one form in each library. Astro: the named slot. Svelte: the snippet. React: the prop, a React node.
- With the slot, `head` and `rows` hold the same words as plain text. The page writes `scope` and `data-num` on its cells, as the Table does.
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

- A row with fewer values than header cells renders an empty `td` for each missing value. Then each row has one cell for each header cell.
- `rows` can be empty, and a cell of a row or of the header row can be an empty text.
- The total row follows the rule of a row: fewer values give empty cells, and more values are an error. The value in the column of `rowHeader` is required, because it names the total row.
- A row with more values than header cells is an error. The component reports the error and renders no extra cell.
- Each prop name is an approved term or a plain word. `captionHidden` is the term caption with the state hidden.
- The core contract makes `caption` required (owner answer to Q-8, 2026-12-22).
- The Table writes `data-compact` on the scroll box and `data-hidden` on the hidden caption. Each attribute has no value, and it is absent when the prop is not true.
- The import source has no row header. This spec adds the prop `rowHeader` (Q-14), so each row has a name.

## States

| State | When it applies | Look and rule |
|---|---|---|
| focus-visible | The scroll box has the keyboard focus | A 2 px ring in the focus colour, 2 px outside the edge. The layout does not move (L-4) |

- When the columns are wider than the container, the scroll box scrolls to the side. The scrollbar is a thin thumb in the line colour on a clear track (M-4, Q-12). The base style gives these colours to each scroll area, so the Table style sets only the thin width.
- A row is not a control, so a row has no hover look. The hover fade of M-3 is for a row that the user can operate.
- A row never shows a state with colour. A row with an error has no wash (S-3, K-5, P-7).

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.comfortable` | `--ui-size-row-comfortable` | 55 px: 54 px plus the 1 px line | K-7, S-1, S-5 | The height of a comfortable row, the default (Q-1) |
| `size.row.compact` | `--ui-size-row-compact` | 34 px: 33 px plus the 1 px line | K-7, L-4 | The height of a row with `compact`, for logs and dense data (Q-1) |
| `space.5` | `--ui-space-5` | 21 px | K-7, L-3 | The space between columns in a comfortable row: P of 55 px |
| `space.4` | `--ui-space-4` | 13 px | K-7, L-3 | The space between columns in a compact row: P of 34 px. The space above and under the text of a cell in a comfortable row, so a cell with wrapped text keeps 13 px from the lines (Q-6) |
| `space.3` | `--ui-space-3` | 8 px | K-7, L-1 | From the header cell text to the header line. From the caption to the header row (Q-3) |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The header line and the line under each row |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4, K-7, C-1, C-2 | The header line, the row lines and the scrollbar thumb. Decoration only. Not an ink line |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The text of each cell |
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
- The header row is 30 px (Q-4). It has no ground of its own, because it does not stay in place (Q-5).
- The Table has no outer space token. The parent layout sets the gap (L-3, Q-10).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `table`, `caption`, `thead`, `tbody`, `tr`, `th` and `td`. Each header cell has `scope="col"`. Each cell of the `rowHeader` column is a `th` with `scope="row"`, so a screen reader reads the row name with each cell (Q-14). The caption is required, and it is the name of the table. The scroll box around the table has `role="region"`, `tabindex="0"` and `aria-labelledby` to the caption. It is a tab stop with a name, so a keyboard user can scroll it with the arrow keys. The table stays a native table. A row never shows a state with colour only (S-3, K-5) |
| DS-2 | Test these pairs in each mode: `color.text` on `color.page` (17.66 and 16.44 to 1) and on `color.surface` (16.29 and 15.12 to 1). `color.muted` for the header text and the caption on `color.page` (6.09 and 5.54 to 1) and on `color.surface`, the card (5.62 and 5.10 to 1). `color.focus` on `color.page` (4.52 and 5.02 to 1) and on `color.surface`, the card (4.17 and 4.62 to 1). The line colour is decoration, so it has no contrast need (C-5). For the scrollbar thumb, see Q-12 |
| DS-3 | The style uses only the variables of the section "Tokens". Tabular figures, the square corner and the scrollbar keywords are CSS keywords, not values |
| DS-4 | The spec uses the terms Table, DataTable, FilterBar, caption, focus ring, focus-visible, slot, line, text, ground and space. Proposed terms are at the end |
| DS-5 | On `:focus-visible`, the scroll box shows a 2 px outline in `color.focus` with an offset of 2 px (L-4). Do not remove the outline with no ring in its place |
| DS-6 | The scroll box is the one control of the Table. A Link in a cell is an inline target. The scroll box is as large as the Table, so it is larger than 24 by 24 px. The scrollbar is a control of the browser, so WCAG 2.5.8 does not apply to its thumb |
| DS-7 | The Table has no transition and no animation. Reduced motion has nothing to stop (M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `caption: "Orders of each day"`, `head: ["Day", "Result", "Time (h)"]`, `rows: [["Monday", "Pass", "2.5"], ["Tuesday", "Fail", "4.0"]]`, `numeric: [2]` | A caption, a header row of 3 cells, 2 rows and one number column |
| `long` | `caption: "Orders of each day of a long month, with long values that wrap"`, `head: ["Day", "Result", "Time (h)", "Note"]`, 12 rows: `day-01` to `day-12`, `Fail` in each fourth row from the first and `Pass` in the others, a time from `1.5` to `2.6`, and the note `"A long note for day N that must wrap in a narrow column"`, `numeric: [2]` | Many rows, a long caption and a long cell. It shows the scroll box on a narrow screen. See Q-6 |
| `compact` | The props of `default` and `compact: true` | Rows of 34 px, 13 px between columns and row header cells of weight 500 (Q-1, Q-14) |
| `captionHidden` | `caption: "Orders"`, `captionHidden: true`, `head: ["Day", "Result", "Time (h)"]`, `rows: [["Monday", "Pass", "2.5"]]`, `numeric: [2]` | A table with a name that does not show |
| `total` | `caption: "Items of order 2178"`, `head: ["Item", "Pieces", "Price"]`, `rows: [["Wool blanket, grey", "1", "549 kr"], ["Candle holder, brass", "1", "199 kr"]]`, `numeric: [1, 2]`, `total: ["Total", "2", "748 kr"]` | A total row in weight 500 at the end (Q-18) |
| `totalCompact` | `caption: "Orders of each store"`, `head: ["Store", "Orders", "Total"]`, 4 rows, `numeric: [1, 2]`, `compact: true`, `total: ["Total of the 4 stores with an order this week", "14", "14 032 kr"]` | A total row of 34 px with a long name that wraps in a narrow column |

- The fixtures keep the names of the import source. The example text is neutral.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. K-7 gives 2 row sizes: comfortable 55 px is the default, compact 34 px is for logs and dense data. The import source has no prop for it. S-5 gives rows of 55 px on a phone | Owner answer, 2026-12-22: the prop `compact` gives the compact row of 34 px with 13 px between columns (K-7). The default stays the comfortable row of 55 px. This answer replaces option A, which had no prop |
| Q-2 | Closed. No rule says how a number column aligns. T-1 and K-7 give only tabular figures | Owner answer, 2026-12-22: option A. The cells and the header cell of a number column align to the end, so the digits line up |
| Q-3 | Closed. No rule gives the look of the caption of a Table. K-10 gives a muted caption for a picture | Owner answer, 2026-12-22: option A. The caption is `type.small.*` in `color.muted`, above the table, 8 px from the header row (K-10, L-1). With `captionHidden`, it takes no space (Q-8) |
| Q-4 | Closed. K-7 gives the header text 8 px above its line. No rule gives the height of the header row or the space above its text | Owner answer, 2026-12-22: option A. No space above the header text. The header row is 21 px of text, 8 px and the 1 px line: 30 px |
| Q-5 | Closed. The header row stays at the top of the scroll box. A header that stays in place needs a ground, so the rows do not show under it. No rule gives it | Owner answer, 2026-12-22: option B. The header row does not stay in place. It scrolls with the rows and needs no ground |
| Q-6 | Closed. K-7 gives the row height. No rule says what a long cell does | Owner answer, 2026-12-22: option A. The text wraps, and the row size is the least height of the row. A wrapped cell of a comfortable row keeps 13 px (`space.4`) from the lines. Q-17 asks about a compact row |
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

- The core function `tableProblems` refuses a total row with more values than header cells or with no name, an empty caption, an `id` that holds white space or `#`, an empty header row, a row with more values than header cells and a number column that is not the index of a header cell. The build fails with the problem.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| comfortable | variant | The default row size of a Table: 55 px, for most data. Do not use: normal (for a row), loose |
| scroll box | anatomy | The box of a Table that scrolls to the side on a narrow screen. It is a tab stop with the caption as its name. Do not use: wrapper, container (for this box) |
| total | anatomy | The prop of a Table and a DataTable with the values of the total row. Do not use: footer, sum |
| total row | anatomy | The last row of a Table, in the `tfoot`, with the sums that the page gives. Do not use: footer row, summary row, sum row |
| header row | anatomy | The first row of a Table, with the name of each column. Do not use: head row, thead (in prose) |
