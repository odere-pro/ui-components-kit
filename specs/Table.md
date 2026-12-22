---
description: "The spec of the Table: a native data table with a caption, a header row and number columns, in a scroll box of its own on a narrow screen."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# Table

Bottom line: a Table is a native data table that shows the rows of its props, with a caption, a header row and number columns.

## Purpose

- A Table shows a small set of values in rows and columns. The page gives the rows in the props.
- Use a Table for the values of each row. For the rows of a CSV text, use a DataTable with a FilterBar.
- The Table writes the native elements `table`, `caption`, `thead`, `tbody`, `tr`, `th` and `td`.
- Each cell of the header row is a `th` with `scope="col"`. Then a screen reader reads the column name with each cell.
- The Table writes `data-num` on each `th` and `td` of a number column. The prop `numeric` gives these columns.
- The Table formats no value. The page formats each value before it gives the value to the Table.
- The Table holds no logic and no script. It writes no style attribute and no inline handler.
- The Table holds no fixed text. The caption, the header cells and the cells come from the props.
- Narrow screen: the Table is never wider than its container. When the columns need more width, the Table scrolls to the side in its own box. The page does not scroll to the side.
- This is the one exception to WCAG 1.4.10 Reflow at 320 px: only a Table can scroll in its own box ([accessibility.md](../docs/design/principles/accessibility.md)).
- The scroll box is a box around the native table. It has `role="region"`, `tabindex="0"` and `aria-labelledby` with the id of the caption (Q-9). Q-13 gives where the id comes from.
- The scroll box holds no control, so it is the tab stop of the scroll. The table stays a native table.
- The caption is required (Q-8). So the table and the scroll box always have a name.
- The Table sets no outer space. The parent layout sets the gap around it (L-3, Q-10).
- Keyboard: Tab moves the focus to the scroll box. The Left and Right arrow keys then scroll it. The browser gives these keys.
- Screen reader: it reads the caption as the name of the table, and the count of rows and columns. It reads the column name with each cell.
- The header row stays at the top of the scroll box when the user scrolls the rows. See Q-5 for its ground.

## Anatomy

| Part | Definition |
|---|---|
| scroll box | The box that holds the table, with `role="region"`, `tabindex="0"` and `aria-labelledby` to the caption. It scrolls to the side when the table is wider than the container. It is the one tab stop |
| caption | The text of the table, from the required prop `caption`. It is also the name of the table and of the scroll box. It has the `id` that the scroll box points to |
| header row | One row of header cells, one for each item of `head`. A line in the line colour is under it (K-7, L-4) |
| header cell | A `th` with `scope="col"`. Its text uses the type role Label, 8 px above the line (K-7, T-2) |
| row | One `tr` for each item of `rows`. It has a 1 px line under it, inside the row size (L-4, K-7) |
| cell | One `td` for each value of a row. Its text uses the type role Body, centred in the row (K-7, T-2) |
| number column | A column whose index is in `numeric`. Its cells use tabular figures (T-1, K-7). See Q-2 for its alignment |
| focus ring | The 2 px ring on the scroll box on `:focus-visible`, 2 px outside the edge (L-4) |

- The Table has no slot. Each text comes from a prop.
- The Table and its rows stay square (L-5, K-7). The Table has no fill and no outer edge. K-7 gives only the header line and the row lines.
- The Table has no coloured row and no row tone (S-3, K-5). See Q-11 for an error in a cell.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `head` | `string[]`, required | None | The text of each header cell, from left to right |
| `rows` | `string[][]`, required | None | The values of each row. Each inner list has one value for each header cell, or fewer. See the bullets under this table |
| `caption` | `string`, required | None | The text of the caption. It is also the accessible name of the table and of the scroll box. See Q-8 |
| `numeric` | `number[]` | `[]` | The indexes of the number columns. The first column has the index 0 |

- A row with fewer values than header cells renders an empty `td` for each missing value. Then each row has one cell for each header cell.
- A row with more values than header cells is an error. The component reports the error and renders no extra cell.
- Each prop name is an approved term or a plain word. No prop has a new name.
- The core contract makes `caption` required (owner answer to Q-8, 2026-12-22).
- The import source has no prop for the row size. K-7 gives 2 row sizes: see Q-1.
- The import source has no row header: the first cell of a row is a `td`. This spec adds none.

## States

| State | When it applies | Look and rule |
|---|---|---|
| focus-visible | The scroll box has the keyboard focus | A 2 px ring in the focus colour, 2 px outside the edge. The layout does not move (L-4) |

- When the columns are wider than the container, the scroll box scrolls to the side. The scrollbar is a thin thumb in the line colour on a clear track (M-4). See Q-12.
- A row is not a control, so a row has no hover look. The hover fade of M-3 is for a row that the user can operate.
- A row never shows a state with colour. A row with an error has no wash (S-3, K-5, P-7).

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.comfortable` | `--ui-size-row-comfortable` | 55 px: 54 px plus the 1 px line | K-7, S-1, S-5 | The height of a comfortable row, the default of K-7. See Q-1 |
| `size.row.compact` | `--ui-size-row-compact` | 34 px: 33 px plus the 1 px line | K-7, L-4 | The height of a compact row, for logs and dense data. See Q-1 |
| `space.5` | `--ui-space-5` | 21 px | K-7, L-3 | The space between columns in a comfortable row: P of 55 px |
| `space.4` | `--ui-space-4` | 13 px | K-7, L-3 | The space between columns in a compact row: P of 34 px |
| `space.3` | `--ui-space-3` | 8 px | K-7, L-1 | From the header cell text to the header line |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The header line and the line under each row |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4, K-7, C-1, C-2 | The header line, the row lines and the scrollbar thumb. Decoration only. Not an ink line |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The text of each cell |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The text of each header cell: C-1 gives muted for labels |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the Table. The header cells do not use a monospace |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400, letter spacing 0 | T-2, K-7 | The text of each cell, centred in the row |
| `type.label.*` | `--ui-type-label-*` | 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2, K-7 | The text of each header cell |
| No path | None | `font-variant-numeric: tabular-nums` | T-1, K-7 | Tabular figures in each cell |
| No path | None | Square corner, no radius | L-5, K-7 | The Table, its rows and its cells |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4 | The focus ring of the scroll box |
| `focus.width` | `--ui-focus-width` | 2 px | L-4 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4 | The space from the edge to the focus ring |
| `color.subtle` | `--ui-color-subtle` | Light `#868583` | M-4 | The scrollbar thumb under the pointer, light mode. Dark mode: see Q-12 |
| No path | None | `scrollbar-width: thin`, `scrollbar-gutter: stable` | M-4 | The scrollbar of the scroll box |

- The style sets the height of each row from the row size. The 1 px line is inside that height (L-4).
- All text uses greyscale smoothing (T-2).
- The caption, the header row height and the ground of the header row have no rule: see Q-3 to Q-5.
- The Table has no outer space token. The parent layout sets the gap (L-3, Q-10).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `table`, `caption`, `thead`, `tbody`, `tr`, `th` and `td`. Each header cell has `scope="col"`. The caption is required, and it is the name of the table. The scroll box around the table has `role="region"`, `tabindex="0"` and `aria-labelledby` to the caption. It is a tab stop with a name, so a keyboard user can scroll it with the arrow keys. The table stays a native table. A row never shows a state with colour only (S-3, K-5) |
| DS-2 | Test these pairs in each mode: `color.text` on `color.page` (17.66 and 16.44 to 1) and on `color.surface` (16.29 and 15.12 to 1). `color.muted` for the header text on `color.page` (6.09 and 5.54 to 1) and on `color.surface`, the card (5.62 and 5.10 to 1). `color.focus` on `color.page` (4.52 and 5.02 to 1) and on `color.surface`, the card (4.17 and 4.62 to 1). The line colour is decoration, so it has no contrast need (C-5). For the scrollbar thumb, see Q-12 |
| DS-3 | The style uses only the variables of the section "Tokens". Tabular figures, the square corner and the scrollbar keywords are CSS keywords, not values |
| DS-4 | The spec uses the terms Table, DataTable, FilterBar, caption, focus ring, focus-visible, slot, line, text, ground and space. Proposed terms are at the end |
| DS-5 | On `:focus-visible`, the scroll box shows a 2 px outline in `color.focus` with an offset of 2 px (L-4). Do not remove the outline with no ring in its place |
| DS-6 | The scroll box is the one control. It is as large as the Table, so it is larger than 24 by 24 px. The scrollbar is a control of the browser, so WCAG 2.5.8 does not apply to its thumb |
| DS-7 | The Table has no transition and no animation. Reduced motion has nothing to stop (M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `caption: "Orders of each day"`, `head: ["Day", "Result", "Time (h)"]`, `rows: [["Monday", "Pass", "2.5"], ["Tuesday", "Fail", "4.0"]]`, `numeric: [2]` | A caption, a header row of 3 cells, 2 rows and one number column |
| `long` | `caption: "Orders of each day of a long month, with long values that wrap"`, `head: ["Day", "Result", "Time (h)", "Note"]`, 12 rows: `day-01` to `day-12`, `Fail` in each fourth row from the first and `Pass` in the others, a time from `1.5` to `2.6`, and the note `"A long note for day N that must wrap in a narrow column"`, `numeric: [2]` | Many rows, a long caption and a long cell. It shows the scroll box on a narrow screen. See Q-6 |

- The fixtures keep the names of the import source. The example text is neutral.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-7 gives 2 row sizes: comfortable 55 px is the default, compact 34 px is for logs and dense data. The import source has no prop for it. S-5 gives rows of 55 px on a phone | A: no prop. Each Table uses the comfortable row of K-7. B: add a prop with the values comfortable and compact, default comfortable. The vocabulary needs the terms first: see "Proposed terms". Say also if a compact Table changes to 55 px at 390 px (S-5) |
| Q-2 | No rule says how a number column aligns. T-1 and K-7 give only tabular figures | A: the cells and the header cell of a number column align to the end, so the digits line up. B: each column aligns to the start. Tabular figures give each digit the same width |
| Q-3 | No rule gives the look of the caption of a Table. K-10 gives a muted caption for a picture | A: `type.small.*` in `color.muted`, above the table, 8 px from the header row (K-10, L-1). B: `type.h4.*` in `color.text`, as the heading of the table, 21 px above it (T-2, L-1) |
| Q-4 | K-7 gives the header text 8 px above its line. No rule gives the height of the header row or the space above its text | A: no space above. The header row is 21 px of text, 8 px and the 1 px line: 30 px. B: the header row has the row size, 55 px or 34 px, with the text 8 px above the line |
| Q-5 | The header row stays at the top of the scroll box. A header that stays in place needs a ground, so the rows do not show under it. No rule gives it | A: the ground of the container under the Table: `color.page` on the page, `color.surface` on a card. B: no header that stays in place. Then the header row needs no ground |
| Q-6 | K-7 gives the row height. No rule says what a long cell does | A: the text wraps, and the row size is the least height of the row. B: the text stays on one line, and the scroll box scrolls to the side |
| Q-7 | K-7 gives the space between columns. No rule gives a space at the start of the first column or at the end of the last column | A: no space at the outer edges. The text of the first column aligns with the caption and the text of the page. B: P of the row size at each outer edge too: 21 px or 13 px (L-3) |
| Q-8 | Closed. `caption` is optional in the import source. Without a caption, the table and the scroll box have no name (DS-1) | Owner answer, 2026-12-22: option A. `caption` is required. The core contract follows |
| Q-9 | Closed. The import source puts the tab stop and the scroll on the `table` itself. A table that a style turns into a block can lose its table role in some browsers | Owner answer, 2026-12-22: option B. A box around the native table with `role="region"`, `tabindex="0"` and `aria-labelledby` to the caption is the tab stop of the scroll. The table stays a native table |
| Q-10 | Closed. No rule gives the space around a Table. The import source sets one | Owner answer, 2026-12-22: option A. The Table has no outer space. The parent layout sets the gap (L-3) |
| Q-11 | S-3 and K-5 say that a row with an error shows the error icon and the word "Error". A cell of the import source holds text only | A: a cell holds text only. A page that must show an error writes the word "Error" in the cell, or uses a DataTable. B: a cell can hold the error icon `error_circle` at 16 px, 8 px before its text (M-1, M-2) |
| Q-12 | M-4 gives the thumb under the pointer as light `#868583` and dark `#8F8F8F`. The light value is `color.subtle`, but the dark value is `color.muted`, not `color.subtle` (`#6D6D6D`). The thumb in the line colour also has 1.35 and 1.42 to 1, under the 3:1 of DS-2 for a part of a control | A: the token package adds one path for the thumb under the pointer, with the 2 values of M-4. B: change M-4 so that both modes use `color.subtle`. In both options, say if the thin thumb needs 3:1. The arrow keys also scroll the box |
| Q-13 | The `aria-labelledby` of the scroll box needs an `id` on the caption. No answer says where the id comes from | A: one helper of the core package gives the id, as for the caption of a [Figure](Figure.md). The 3 libraries call the same helper. B: a new prop gives the id. The prop needs a vocabulary term first |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| comfortable | variant | The default row size of a Table: 55 px, for most data. Do not use: normal (for a row), loose |
| compact | variant | The small row size of a Table: 34 px, for logs and dense data. Do not use: dense, small (for a row) |
| density | variant | The prop that sets the row size of a Table: `comfortable` or `compact`. Only if Q-1 gives option B. Do not use: size (for a row) |
| scroll box | anatomy | The box of a Table that scrolls to the side on a narrow screen. It is a tab stop with the caption as its name. Do not use: wrapper, container (for this box) |
| header row | anatomy | The first row of a Table, with the name of each column. Do not use: head row, thead (in prose) |
