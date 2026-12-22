---
description: "The spec of the DataTable: a Table that a CSV text fills at build time, with a Badge for each known cell text and the filter values that a FilterBar reads."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# DataTable

Bottom line: a DataTable is a Table that the behaviour `csv-table` fills from a CSV text, with no script on the page.

## Purpose

- The user reads the rows of a large data file. With a FilterBar, the user shows only the rows of one value.
- A page uses it for a data file with many rows, for example the results of a batch of checks.
- The build makes the table. The text and the data show with no JavaScript.
- The behaviour `csv-table` reads the text. It removes the white space at the start and at the end, then splits the text into lines on each line feed.
- Each line is one row. A comma splits the cells. A comma inside double quotes stays in the cell. A doubled quote inside quotes is one quote.
- Each line is always a new row. A line break inside quotes leaves a quote with no end on 2 lines, so the build fails and names each line ([Q-2](#questions-to-the-owner)).
- The first row is the header row. Each of its cells is a header cell with `scope="col"`. The other rows go into `tbody`.
- The DataTable has no number columns. Each cell aligns to the start. Tabular figures line up the digits ([Q-5](#questions-to-the-owner)).
- A CSV text that is empty after the trim is an error. The build fails with a message that names the prop `csv`. A header cell with no text is an error too, so the DataTable never renders an empty `th`.
- A bad CSV fails the build with a message that names the line ([Q-2](#questions-to-the-owner)). A bad CSV has a row with fewer or more cells than the header row, or a quote with no end. A page never shows a bad table.
- The behaviour `csv-table` removes the carriage return of a line end of carriage return and line feed ([Q-7](#questions-to-the-owner)).
- A long cell wraps at the width of its column, with no measure limit, and the row grows past 55 px ([Q-8](#questions-to-the-owner), [Q-12](#questions-to-the-owner)).
- The first cell of each body row is a row header cell, `th` with `scope="row"`, as the default of [Table.md](Table.md) (Table Q-14, [Q-11](#questions-to-the-owner)). A screen reader reads it as the name of the row. An empty first cell is a plain `td`, so no `th` is empty.
- When the whole text of a body cell is a key of `badges`, the cell shows a [Badge](Badge.md). The label is the cell text, and the tone is the value of the key. The match is exact and case-sensitive.
- The cell holds the output of [Badge.md](Badge.md) for the same props: `label` is the cell text and `tone` is the value of the key. The DataTable adds no look of its own to the Badge.
- Owner answer to [SQ-1](README.md#questions-to-the-owner) (Oleksandr Derechei, 2026-12-21): the text of the Badge is ink. Only the square mark of K-3 takes the colour of an agent state of C-4: `pass` is done, `fail` is error and `warn` is waiting for input. `neutral` is muted ink with no mark.
- The DataTable writes the attribute `data-values` on each body row: the filter values of the row. The name matches `data-value` on each chip ([Q-1](#questions-to-the-owner)).
- To make the filter values, the DataTable reads the cells of the columns that `filterColumns` names. It splits each cell on spaces, drops the empty parts and joins the parts with one space.
- A name in `filterColumns` that is not in the header row is dropped. With no `filterColumns`, the attribute is empty.
- A cell text with a space gives 2 filter values. So a chip value cannot hold a space.
- When the prop `id` has a value, the DataTable writes it as the `id` of the `table` element. With no value, the `id` attribute is absent. The FilterBar finds the table by its prop `table`, which has the same value.
- The behaviour `filters` reads `data-values` on each `tbody tr`. A row shows when the chip value is empty, or when its filter values hold the chip value. Each other row gets the HTML attribute `hidden`.
- The DataTable writes no style attribute and no inline handler. It holds no fixed text: each text comes from a prop or from the CSV text.
- Keyboard: the scroll box of [Table.md](Table.md) has `tabindex="0"`, and the `table` element has none ([Q-10](#questions-to-the-owner)). Tab moves the focus to the scroll box. Then the arrow keys scroll a wide table in its own box. No cell is a control.
- Screen reader: it reads a region and a table, each with the caption as its name. It reads the header cell of each column with each cell. A Badge cell reads the label only.
- Screen reader: a row with the attribute `hidden` leaves the accessibility tree. The screen reader does not read it, and the row count that it reads drops.
- Screen reader: the DataTable gives no live region. The FilterBar writes the count of shown rows and the caption of the table in its live region. The focus stays on the chip.

## Anatomy

| Part | Definition |
|---|---|
| caption | The text of the table, from the prop `caption`. It is the accessible name of the table |
| header row | The first row of the CSV text, in `thead`. Each cell is a header cell |
| body row | Each other row of the CSV text, in `tbody`, with the attribute `data-values` |
| row header cell | The first cell of a body row, a `th` with `scope="row"`. It holds the cell text, or a Badge. An empty first cell is a plain cell |
| cell | One body cell. It holds the cell text, or a Badge when the text is a key of `badges` |
| Badge | A [Badge](Badge.md) in a cell, with the cell text as its label |
| scroll box | The `div` of [Table.md](Table.md) around the `table`, with `role="region"`, `tabindex="0"` and the caption as its name |
| focus ring | The ring of the scroll box on `:focus-visible`. [Table.md](Table.md) gives its look |

- The DataTable has no slot. The CSV text fills it.
- The parts and their look are the parts of [Table.md](Table.md). The DataTable adds the Badge and the attribute `data-values`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `csv` | `string`, required | None | The CSV text. The first line is the header row. An empty text fails the build |
| `id` | `string` | No value | The id of the `table` element. A FilterBar finds the table with it. With no value, the `table` element has no `id` attribute. The DataTable never writes an empty `id` |
| `caption` | `string`, required | None | The text of the table. It is the accessible name of the table and of the scroll box ([Q-6](#questions-to-the-owner)) |
| `badges` | `Record<string, Tone>`: a plain object from a cell text to a `tone` (`pass`, `fail`, `warn` or `neutral`). Not a `Map` | An empty object, `{}` | The cell texts that show as a Badge, with the tone of each |
| `filterColumns` | A list of `string`: the names of header cells ([Q-9](#questions-to-the-owner)) | An empty list | The columns that give the filter values of each row |

- The prop gives the filter values only, not a Badge. The `badges` object acts on each body cell of each column.
- The core contract makes `caption` required, and its fixture `plain` has a caption (owner answer to Q-6, 2026-12-22).
- The core function `dataTableProblems` refuses an empty caption, an `id` that is empty or holds white space or `#`, an empty CSV text, a header cell with no text and a bad CSV, and names the line or the header cell. The build fails with the problem. `dataTableRows` gives the header row and the cells and filter values of each body row.
- The core contract names the prop `filterColumns` (owner answer to Q-9, 2026-12-22).

## States

| State | When it applies | Look and rule |
|---|---|---|
| focus-visible | The scroll box has the keyboard focus | The focus ring of [Table.md](Table.md) (L-4, K-2) |
| row out | The behaviour `filters` sets `hidden` on the row | The row is not drawn. It has no transition (M-3 gives none) |
| bad CSV | A row has another count of cells than the header row, or a quote has no end | No look. The build fails with a message that names the line ([Q-2](#questions-to-the-owner)) |

- A row that the filter shows has the look of a row of [Table.md](Table.md) (K-7). It is not a state.
- The DataTable has no empty state ([Q-3](#questions-to-the-owner)). With no body row, it shows the header row. After a filter, the count of the FilterBar tells the result.
- The terms "row out" and "bad CSV" are not in the vocabulary. See "Proposed terms".
- A row never gets a wash for a result (S-3, K-5). The Badge word carries the result.

## Tokens

The style reads only `--ui-*` variables. The DataTable has the look of the Table: see [Table.md](Table.md) and K-7. This section does not repeat the tokens of the Table and of the Badge.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| Each token of [Table.md](Table.md) | As in [Table.md](Table.md) | As in [Table.md](Table.md) | K-7, L-4, L-5, T-1, T-2 | The table, the caption, the header row, the rows, the focus ring and the scroll box |
| Each token of [Badge.md](Badge.md) | As in [Badge.md](Badge.md) | As in [Badge.md](Badge.md) | K-3, L-3, L-5 | The Badge in a cell |
| `color.agent.done`, `color.agent.error`, `color.agent.waiting-for-input` | `--ui-color-agent-done`, `--ui-color-agent-error`, `--ui-color-agent-waiting-for-input` | `#719470` for `pass`, `#AB544D` for `fail`, `#8B835B` for `warn`. `neutral` has no mark. The owner answer to [SQ-1](README.md#questions-to-the-owner). In print, each mark is ink `#0D0D0D` (C-8) | C-4, C-8, K-3 | The square mark of a Badge in a cell only. The text of the Badge is ink: see [Badge.md](Badge.md) |
| `size.row.comfortable` | `--ui-size-row-comfortable` | 55 px: 54 px plus the 1 px line | K-7, L-4 | The row ([Q-4](#questions-to-the-owner)) |

- The Badge is 23 px high (K-3). It fits in the row of 55 px, centred as the text of the row (K-7).
- The DataTable adds no motion token. A row that the filter takes out goes at once.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `table`, `caption`, `thead`, `tbody`, `th` and `td` elements, with `scope="col"` on each header cell. No ARIA role. The scroll box has `role="region"`, the caption as its name and `tabindex="0"`, so the keyboard scrolls a wide table (Q-10). The first cell of each row is a row header cell. The caption is required, so the table always has a name (Q-6). A row out has the HTML attribute `hidden`, so a screen reader skips it. The FilterBar live region tells the count. The Badge word carries the tone, so colour is never the only sign |
| DS-2 | The pairs of [Table.md](Table.md) and of [Badge.md](Badge.md), in each mode. Test the Badge on the ground of the row and of the scroll box. The text of the Badge is ink (`color.text` on `color.page` and on `color.surface`) and needs 4.5:1. The text of a `neutral` Badge is muted: `color.muted` on `color.page` (6.09 and 5.54 to 1) and on `color.surface` (5.62 and 5.10 to 1) (C-5). The square mark of the Badge is decoration and has no contrast need (C-6) |
| DS-3 | The style uses only the variables of [Table.md](Table.md), [Badge.md](Badge.md) and the section "Tokens" |
| DS-4 | The spec uses the terms DataTable, Table, Badge, FilterBar, chip, `tone`, caption, focus ring, `csv-table` and `filters`. The prop `filterColumns` is a term of the vocabulary (Q-9). "Proposed terms" lists the missing terms |
| DS-5 | The scroll box shows the focus ring of [Table.md](Table.md) on `:focus-visible`: 2 px in `color.focus`, 2 px outside the edge (L-4, K-2) |
| DS-6 | The DataTable has no pointer target of its own. The scroll box is a keyboard stop, larger than 24 by 24 px. The chips are in the FilterBar |
| DS-7 | The DataTable has no transition. A row goes out at once, so reduced motion (M-5) has nothing to stop |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `id: "orders"`, `caption: "Each order"`, `csv: "id,result,tags\norder-1,Pass,late\norder-2,Fail,\norder-3,Pass,"`, `badges: { Pass: "pass", Fail: "fail" }`, `filterColumns: ["result", "tags"]` | 3 rows with a Badge in the column `result`. The first row has `data-values="Pass late"` |
| `plain` | `caption: "People of each town"`, `csv: "city,people\nNorth town,1200\nSouth town,800"` | 2 rows with no Badge and no `id`. The caption names the table ([Q-6](#questions-to-the-owner)) |
| `long` | `id: "orders-long"`, `caption: "Each order of a long week, with long values that wrap"`, a `csv` with the header `id,result,tags,note` and 12 rows, the same `badges` and `filterColumns` | 12 rows. The result is `Fail` for rows 1, 4, 7 and 10. The column `tags` holds `group-1` to `group-8`. The note is "A long note for order N that must wrap in a narrow column". The cell wraps (Q-8) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `quoted` | `caption: "Quoted cells"`, `csv: "name,note\nitem-1,\"one, two\"\nitem-2,\"say \"\"yes\"\"\""` | A comma inside quotes, and a doubled quote |
| `headerOnly` | `caption: "No result yet"`, `csv: "name,result"` | A header row and no body row, with no empty state ([Q-3](#questions-to-the-owner)) |
| `unevenRows` | `caption: "Uneven rows"`, `csv: "name,result\nitem-1\nitem-2,Pass,extra"` | A short row and a long row. The build fails with a message that names line 2 (Q-2). A test checks the build error. It is not a story |

- The fixture names are the names of the core contract. The Badge labels use sentence case, as [Badge.md](Badge.md) does.
- The cases `quoted`, `headerOnly` and `unevenRows` test the behaviour `csv-table` and the questions Q-2 and Q-3.
- The fixture `plain` and the 3 cases give no `id`. Their `table` element has no `id` attribute. A test checks that the attribute is absent, not empty.
- No fixture has an empty `csv`, because an empty text fails the build. A test checks the build error.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-1 | Closed. Owner answer (Oleksandr Derechei, 2026-12-21): the Badge in a cell follows [Badge.md](Badge.md). The text is ink. Only the square mark of K-3 takes the colour of C-4: `pass` is done, `fail` is error, `warn` is waiting for input, and `neutral` is muted ink with no mark | Option B of [README.md](README.md#questions-to-the-owner) |
| Q-1 | Closed. The import source writes the filter values in an attribute whose name holds the word "tag". The vocabulary does not allow it. The FilterBar spec must read the same name | Owner answer, 2026-12-22: option A. The attribute is `data-values`, to match `data-value` on each chip |
| Q-2 | Closed. The behaviour finds no bad CSV. K-5 gives the look of an error | Owner answer, 2026-12-22: option A. A bad CSV fails the build with a message that names the line, so a page never shows a bad table |
| Q-3 | Closed. No rule gives the look of a DataTable with no body row, at build time or after a filter. K-4 gives an empty state: an icon, a title, a short text and a button. C-3 makes it a quiet button when the page has a seal | Owner answer, 2026-12-22: option C. No empty state. The DataTable shows the header row with no body row, and the count of the FilterBar tells the result |
| Q-4 | Closed. K-7 gives 2 row sizes. A DataTable holds a large data file | Owner answer, 2026-12-22: option A. The comfortable row of 55 px, the default of K-7 |
| Q-5 | Closed. The Table has number columns. The DataTable of the import source has none. K-7 asks for tabular figures for numbers | Owner answer, 2026-12-22: option B. No number columns. Tabular figures on each cell line up the digits (T-1, K-7) |
| Q-6 | Closed. The import source makes `caption` optional. With no caption, the focusable table has no name (DS-1) | Owner answer, 2026-12-22: option A. `caption` is required. The core contract follows, and its fixture `plain` gets a caption |
| Q-7 | Closed. A carriage return stays at the end of the last cell of each row | Owner answer, 2026-12-22: option A. The behaviour `csv-table` removes the carriage return |
| Q-8 | Closed. No rule says what a long cell does in a row of K-7 | Owner answer, 2026-12-22: option A. The cell wraps, and the row grows past its size |
| Q-9 | Closed. The core contract names the prop of the filter columns with the word "tag", which the vocabulary does not allow for a chip | Owner answer, 2026-12-22: the prop is `filterColumns`. The core contract follows |
| Q-10 | Closed. [Table](Table.md) Q-9 puts the tab stop and the focus ring on a scroll box with `role="region"` around the table. This spec still puts them on the `table` element, and it takes the parts of Table.md | Owner answer, 2026-12-22: option A. The DataTable follows the Table: the tab stop and the focus ring are on the scroll box, and the `table` has no `tabindex` |
| Q-11 | Closed. The first cell of each body row is a row header cell, as the default of [Table.md](Table.md). A Badge column in the first place gives each row a name such as "Pass" | Owner answer, 2026-12-22: option A. The first CSV column is always the row header. The page puts the column that names each row first. The DataTable has no prop `rowHeader` |
| Q-12 | Closed. T-2 limits the line length of body text to `width.measure`. No rule says if a long cell that wraps has this limit | Owner answer, 2026-12-22: option A. A cell has no measure limit. It wraps at the width of its column (Q-8) |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| filter value | anatomy | One word of a row that the behaviour `filters` compares with the value of a chip. The attribute `data-values` holds them |
| bad CSV | state | A CSV text with an open quote or a row with another count of cells than the header row |
| row out | state | A row that a filter takes out. It has the HTML attribute `hidden` |
| row header cell | anatomy | The cell of a row that names the row: a `th` with `scope="row"`. [Table.md](Table.md) uses it too |
| scroll box | anatomy | The element around a wide Table that scrolls to the side, with `role="region"` and a name. [Table.md](Table.md) uses it too |
