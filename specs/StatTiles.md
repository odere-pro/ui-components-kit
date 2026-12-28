---
description: "The spec of StatTiles: one row of large values between 2 lines in the line colour, each value with a name, and a detail and a base as options. It is text, not a control."
tags: [spec, component]
timestamp: 2026-12-22T18:00:00Z
---

# StatTiles

Bottom line: StatTiles shows the main values of a page in one row between 2 lines, so the reader sees the main numbers first.

## Purpose

- StatTiles answers the question "What are the main numbers?". The reader sees each value before the tables and the charts.
- An app screen puts it under the page title and the lead (S-1). A document page can also use it.
- Each tile has a name and a value. A detail and a base are options (Q-11). The order is the name, the value, the detail and the base.
- The base puts the value in context, for example the value before and the goal.
- A tile can have a verdict: a [Badge](Badge.md) under the value that says if the value meets its goal, such as "Goal met" (Q-13). The reader does not compare the 2 numbers. The page decides the verdict, because a goal can be a least or a largest value.
- The page formats each value before it gives the value to StatTiles. StatTiles does not change the text.
- StatTiles holds no logic and no fixed text. Each text comes from the prop `tiles`.
- StatTiles writes no style attribute and no inline handler.
- StatTiles renders a description list: one `dl` for the row and one `div` for each tile. The name is in a `dt`. The value, the detail and the base are each in a `dd` (Q-4).
- A long name, value or text wraps with the line height of its type role (T-2). The tile grows in height (Q-8).
- StatTiles is not a control. It takes no keyboard focus and has no keyboard use. If a tile links to a page, DS-5 and DS-6 apply to the link.
- Screen reader: it reads a description list. For each tile in source order, it reads the name as the term, then the value, the detail and the base.
- StatTiles has no seal mark (S-1): the page keeps its one seal button elsewhere (Q-1).

## Anatomy

| Part | `data-part` | Definition |
|---|---|---|
| root | `root` | The `dl` element. It holds the row of tiles and draws the 2 lines (S-1) |
| tile | `tile` | One `div` in the `dl`: a name and a value, then a detail and a base when the tile has them |
| name | `name` | A `dt`: the text that tells what the value measures, from the field `name` |
| value | `value` | A `dd`: the large number, from the field `value` |
| detail | `detail` | A `dd`: the text under the value that explains it, from the field `detail`. Without the field, the tile has no such part |
| verdict | `verdict` | A `dd` with a [Badge](Badge.md), 8 px under the value and before the detail, from the field `verdict`. Without the field, the tile has no such part (Q-13) |
| base | `base` | A `dd`: the text that puts the value in context, from the field `base`. Without the field, the tile has no such part |

- Each part has the attribute `data-part` with the name of the column `data-part`. The name is the same in the 3 libraries. A test and a story find a part by this name.
- The row has a 1 px line above it and a 1 px line under it, in the line colour (S-1, L-4).
- The row has no line between 2 tiles. S-1 gives only the 2 lines.
- A tile has no fill, no border and no corner. S-3 gives no bento tiles, and L-4 gives a fill or a visible border, not both. The card of K-6 does not apply.
- The vocabulary has the terms root, tile, name, value, detail and base (owner answer, 2026-12-22), and verdict (Q-13).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `tiles` | A plain array of tile objects, required | None | The tiles of the row, in their order. An empty array renders nothing (Q-9) |

Each tile object has these fields:

| Field | Values | Default | Definition |
|---|---|---|---|
| `name` | `string`, required | None | The name of the value |
| `value` | `string`, required | None | The value, formatted by the page, with its unit |
| `detail` | `string`, optional (Q-11) | No value | The text that explains the value |
| `base` | `string`, optional (Q-11) | No value | The value before, the goal or both |
| `verdict` | `{ label: string, tone: "pass", "fail", "warn" or "neutral" }`, optional (Q-13) | No value | The Badge of the tile. `label` says the verdict in words, so the colour is not the only sign (WCAG 1.4.1) |

- Each prop and field keeps the name of the import source. No name breaks the vocabulary.
- StatTiles has no prop for a seal mark (Q-1).
- An empty `tiles` array renders nothing, with no root element (Q-9).

## States

| State | When it applies |
|---|---|
| None | StatTiles is not a control, so it has no `hover`, `focus-visible` or `disabled` state. It shows the same in the dark mode and the light mode, with the colours of each mode (S-4) |

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4, S-1 | The line above the row and the line under it. Decoration only |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The width of each line |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of StatTiles |
| `type.figure.*` | `--ui-type-figure-*` | 42 px, line height 42 px, weight 300, letter spacing -0.02em, tabular figures | T-1, T-2, S-1 | The value |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The value. The detail (Q-7) |
| `type.label.*` | `--ui-type-label-*` | 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2 | The name (Q-10) |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: "labels" | The name. The base (Q-7) |
| `space.5` | `--ui-space-5` | 21 px | L-1, L-2: the column gutter | The gap between 2 tiles in the row |
| `space.9` | `--ui-space-9` | 144 px | L-1, S-1 | The least width of a tile in the row of one line (Q-5) |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The detail and the base (Q-7) |
| `space.3`, `space.4`, `space.5` | `--ui-space-3`, `--ui-space-4`, `--ui-space-5` | 8, 13 and 21 px | L-1, L-3 | 21 px from each line to the tiles, 13 px between the parts of a tile, 8 px from the name to the value (Q-6) |
| `space.4`, `space.2` | `--ui-space-4`, `--ui-space-2` | 13 and 5 px | S-5 | On a phone: 13 px above and below each tile, 5 px from the name to the value (Q-12) |

- The text uses greyscale smoothing (T-2).
- The value never uses `color.seal`. C-3 says that the library has no seal text.
- StatTiles never sits on the mesh. S-2 says that the mesh holds only the page title and the lead.
- The row is one row while each tile keeps its least width of 144 px (`space.9`). On a narrower screen it has 2 even columns, also at 390 px (S-5, Q-5).
- On a phone, each tile has 13 px above and below, the rows have no gap, and the name sits 5 px above the value (S-5). A phone is a [Frame](Frame.md) under 880 px, as for the [Part](Part.md).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `dl`, with one `div` for each tile, the name in `dt` and the value, the detail and the base in `dd` (Q-4). No ARIA attribute. A long text wraps, so no text is cut at 320 px (WCAG 1.4.10, Q-8). A screen reader reads the name, the value, the detail and the base of each tile in order. StatTiles takes no focus and has no keyboard use. StatTiles has no seal mark, so colour is never a sign (S-1, Q-1) |
| DS-2 | Test these pairs in each mode. `color.text` on `color.page`: 17.66 and 16.44 to 1. On `color.surface`: 16.29 and 15.12 to 1. `color.muted` on `color.page`: 6.09 and 5.54 to 1. On `color.surface`: 5.62 and 5.10 to 1. The line colour is decoration and has no need (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms StatTiles, Kicker, line, text, mode, screen, breakpoint and fixture. It also uses the anatomy terms root, tile, name, value, verdict, detail and base of the vocabulary. It names `color.seal` only to say that StatTiles does not use it. The term StatTiles stays (Q-2) |
| DS-5 | Not a control. StatTiles has no focus ring. If a tile links somewhere, the link shows the focus ring of L-4 |
| DS-6 | Not a control. StatTiles has no target size. If a tile links somewhere, the link takes the target size of a Link alone: see the row DS-6 of [Link](Link.md). The question Q-4 of that spec gives its height and its token |
| DS-7 | StatTiles has no transition and no animation (M-3, M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | 2 tiles. Tile 1: `name: "Orders on time"`, `value: "92%"`, `detail: "The share of orders that arrive on the day"`, `base: "Before: 85% · Goal: 90% or more"`. Tile 2: `name: "Returns"`, `value: "3%"`, `detail: "6 of 200 orders came back"`, `base: "Before: 5% · Goal: 4% or less"` | A short row: each text of a tile, and the base next to the value |
| `long` | 6 tiles: see the table "The tiles of `long`" | Long names and texts that wrap, so the tiles grow in height (Q-8), and 2 even columns on a narrow screen (Q-5) |
| `short` | 4 tiles with a name and a value only: `Runs` "2,140", `Median` "1.2 s", `Errors` "1" and `Agents` "4" | One line of figures with no detail and no base (S-1, Q-11) |

The tiles of `long`:

| Tile | `name` | `value` | `detail` | `base` |
|---|---|---|---|---|
| 1 | "Measure 1 with a long name that wraps" | "80.5%" | "The share of the orders that pass each step of the full week" | "Before: 70% · Goal: 80% or more · Last week: 78%" |
| 2 | "Measure 2 with a long name that wraps" | "81.5%" | "The share of the orders that pass each step of the full week" | "Before: 70% · Goal: 80% or more · Last week: 78%" |
| 3 | "Measure 3 with a long name that wraps" | "82.5%" | "The share of the orders that pass each step of the full week" | "Before: 70% · Goal: 80% or more · Last week: 78%" |
| 4 | "Measure 4 with a long name that wraps" | "83.5%" | "The share of the orders that pass each step of the full week" | "Before: 70% · Goal: 80% or more · Last week: 78%" |
| 5 | "Measure 5 with a long name that wraps" | "84.5%" | "The share of the orders that pass each step of the full week" | "Before: 70% · Goal: 80% or more · Last week: 78%" |
| 6 | "Measure 6 with a long name that wraps" | "85.5%" | "The share of the orders that pass each step of the full week" | "Before: 70% · Goal: 80% or more · Last week: 78%" |


These cases are not fixtures of the core contract. A story sets them.

| Case | Props | Shows |
|---|---|---|
| `longWord` | 2, 4 and 5 tiles with the name "Internationalization" | At 1440, 390 and 320 px, a name that is wider than its tile breaks and does not cover the next name (Q-8) |
| `longestWord` | As `longWord`, with a name of 49 letters | The same for a very long word |
| `verdict` | As `default`, with `verdict: { label: "Goal met", tone: "pass" }` in tile 1 and `{ label: "Goal not met", tone: "fail" }` in a third tile | 2 Badges, and a tile with none. The values of the 3 tiles stay on 1 line (Q-13) |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. S-1 gives one seal mark on the value to act on. The import source has no prop for it. How does the page choose the marked tile? | Owner answer, 2026-12-22: option C. StatTiles has no seal mark. The page keeps its one seal elsewhere, so no new term is needed. S-1 now says "The figures have no seal mark" |
| Q-2 | Closed. S-3 says "No bento tiles". The vocabulary term is StatTiles, "Large value tiles". Does the component keep the name? | Owner answer, 2026-12-22: option A. Keep the term StatTiles. The look follows S-1, with no tile look |
| Q-3 | Closed by Q-1. No rule gives the size and the place of the seal mark. L-5 keeps it square | The owner answer to Q-1 is option C, 2026-12-22. StatTiles has no seal mark, so no size or place is needed |
| Q-4 | Closed. DS-1 puts a native element first. The import source uses `div` and `p` | Owner answer, 2026-12-22: option B. A description list: `dl`, one `div` for each tile, the name in `dt`, and the value, the detail and the base in `dd` |
| Q-5 | Closed. S-1 gives one row, and S-5 gives 2 columns at 390 px. No rule gives the columns on the other screens, or what happens when the tiles do not fit | Owner answer, 2026-12-22: option A, with the lines only above and under the whole block. One row on wide screens and 2 even columns at 390 px. No mixed-size grid. Between the 2, the row wraps to fit: one row while each tile keeps its least width, then 2 even columns |
| Q-6 | Closed. No rule gives the space from the 2 lines to the tiles, or the gaps inside a tile | Owner answer, 2026-12-22: option A. The card steps of L-3 with no fill: 21 px from each line, 13 px between the parts of a tile, 8 px from the name to the value |
| Q-7 | Closed. No rule gives the type role of the detail and the base | Owner answer, 2026-12-22: option B. The detail and the base are both Small of T-2 (`type.small.*`). The detail is in `color.text`, and the base is in `color.muted` |
| Q-8 | Closed. T-2 gives the value 42 px. No rule says what a long value does in a narrow column | Owner answer, 2026-12-22: option B. A long name, value or text wraps with the line height of its type role (T-2): 42 px for the value (`type.figure`). The tile grows in height. A word wider than its tile breaks, so it never covers the next tile |
| Q-9 | Closed. `tiles` can be an empty array. The sources of this spec do not show what the import source renders for it | Owner answer, 2026-12-22: option A. An empty `tiles` array renders nothing, with no root element |
| Q-10 | Closed. Q-7 gives the roles of the detail and the base. No rule and no answer gives the role of the name | Owner answer, 2026-12-22: option A. The name is Label of T-2, uppercase, in `color.muted` |
| Q-11 | To confirm. S-1 asks for one line of figures. Are the detail and the base required? | Built as the design guide, to confirm: no. `detail` and `base` are optional. Without them, a tile has a name and a value only |
| Q-12 | To confirm. No rule gave the space of a tile on a phone | Built as the design guide, to confirm (S-5): 13 px above and below each tile, no gap between the rows, and 5 px from the name to the value |
| Q-13 | Closed. The reader had to compare each value with its goal in the base | Owner answer, 2026-12-28: "Accept all". The optional field `verdict`, a Badge under the value |

- S-1 gives one row, or 2 even columns on a narrow screen. The library has no breakpoint token. For each count of 2 to 8 tiles, the style computes the width of one row: 144 px (`space.9`) for each tile and 21 px (`space.5`) for each gap. At that width or more, the tiles are one row. Under it, they are 2 even columns. With 1 tile, the tile fills the row. With more than 8 tiles, the row always has 2 even columns. This gives one row of 6 tiles at 1000 px, and 2 even columns at 960 px, 390 px, 320 px and 280 px. The 2 lines of S-1 are only above and under the whole block.
- The core function `statTilesProblems` refuses a tile with an empty name or value, and names the tile. With no detail or no base, the tile leaves the part out. So no `dd` is empty. The build fails with the problem.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| verdict | anatomy | The Badge of a tile of StatTiles that says if the value meets its goal |

- S-1 and T-2 call the large number a figure. The vocabulary term Figure is an image or a drawing with a caption. The spec says "value" for the number, and keeps "Figure" only as the name of the T-2 role and of `type.figure.*`.
