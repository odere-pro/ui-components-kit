---
description: "The spec of StatTiles: one row of large values between 2 lines in the line colour, each value with a name, a detail and a base. It is text, not a control."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# StatTiles

Bottom line: StatTiles shows the main values of a page in one row between 2 lines, so the reader sees the main numbers first.

## Purpose

- StatTiles answers the question "What are the main numbers?". The reader sees each value before the tables and the charts.
- An app screen puts it under the page title and the lead (S-1). A document page can also use it.
- Each tile has 4 texts, in this order: the name, the value, the detail and the base.
- The base puts the value in context, for example the value before and the goal.
- The page formats each value before it gives the value to StatTiles. StatTiles does not change the text.
- StatTiles holds no logic and no fixed text. Each text comes from the prop `tiles`.
- StatTiles writes no style attribute and no inline handler.
- StatTiles renders a description list: one `dl` for the row and one `div` for each tile. The name is in a `dt`. The value, the detail and the base are each in a `dd` (Q-4).
- A long name, value or text wraps with the line height of its type role (T-2). The tile grows in height (Q-8).
- StatTiles is not a control. It takes no keyboard focus and has no keyboard use. If a tile links to a page, DS-5 and DS-6 apply to the link.
- Screen reader: it reads a description list. For each tile in source order, it reads the name as the term, then the value, the detail and the base.
- S-1 gives one seal mark on the value to act on. The import source has no prop for it: see Q-1.

## Anatomy

| Part | `data-part` | Definition |
|---|---|---|
| root | `root` | The `dl` element. It holds the row of tiles and draws the 2 lines (S-1) |
| tile | `tile` | One `div` in the `dl`: a name, a value, a detail and a base |
| name | `name` | A `dt`: the text that tells what the value measures, from the field `name` |
| value | `value` | A `dd`: the large number, from the field `value` |
| detail | `detail` | A `dd`: the text under the value that explains it, from the field `detail` |
| base | `base` | A `dd`: the text that puts the value in context, from the field `base` |
| seal mark | None until Q-1 gives a prop | The one mark in the seal (C-3) on the value to act on (S-1). Only if Q-1 gives a prop |

- Each part has the attribute `data-part` with the name of the column `data-part`. The name is the same in the 3 libraries. A test and a story find a part by this name.
- The row has a 1 px line above it and a 1 px line under it, in the line colour (S-1, L-4).
- The row has no line between 2 tiles. S-1 gives only the 2 lines.
- A tile has no fill, no border and no corner. S-3 gives no bento tiles, and L-4 gives a fill or a visible border, not both. The card of K-6 does not apply.
- The terms root, tile, name, value, detail, base and seal mark are not in the vocabulary. See "Proposed terms".

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `tiles` | A plain array of tile objects, required | None | The tiles of the row, in their order. Q-9 asks what an empty array renders |

Each tile object has these fields:

| Field | Values | Default | Definition |
|---|---|---|---|
| `name` | `string`, required | None | The name of the value |
| `value` | `string`, required | None | The value, formatted by the page, with its unit |
| `detail` | `string`, required | None | The text that explains the value |
| `base` | `string`, required | None | The value before, the goal or both |

- Each prop and field keeps the name of the import source. No name breaks the vocabulary.
- The import source has no prop for the seal mark. This spec adds none: see Q-1.
- The sources of this spec do not show what the import source renders for an empty `tiles` array. Q-9 asks it.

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
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The value |
| `type.label.*` | `--ui-type-label-*` | 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2 | The name |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: "labels" | The name |
| `space.5` | `--ui-space-5` | 21 px | L-1, L-2: the column gutter | The gap between 2 tiles in the row |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629`. A square mark | C-3, S-1, L-5 | The seal mark, only if Q-1 gives a prop. Q-3 asks its size and place |
| `type.body.*`, `type.small.*` | `--ui-type-body-*`, `--ui-type-small-*` | Body: 16 px, line height 26 px, weight 400. Small: 13 px, line height 21 px, weight 400 | T-2 | The detail and the base. Q-7 asks which role each part uses |
| `space.3`, `space.4`, `space.5` | `--ui-space-3`, `--ui-space-4`, `--ui-space-5` | 8, 13 and 21 px | L-1, L-3 | The space from the lines to the tiles and the gaps inside a tile. Q-6 asks which steps apply |

- The text uses greyscale smoothing (T-2).
- The value never uses `color.seal`. C-3 says that the library has no seal text.
- On the mesh, small text uses `color.text`, not `color.muted` (S-2, C-6). Then the name and the base use `color.text`.
- At 390 px the row has 2 columns (S-5). Q-5 asks the columns on the other screens.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `dl`, with one `div` for each tile, the name in `dt` and the value, the detail and the base in `dd` (Q-4). No ARIA attribute. A long text wraps, so no text is cut at 320 px (WCAG 1.4.10, Q-8). A screen reader reads the name, the value, the detail and the base of each tile in order. StatTiles takes no focus and has no keyboard use. The seal mark must not use colour as its only sign. A text from a prop must also name the marked value: see Q-1 |
| DS-2 | Test these pairs in each mode. `color.text` on `color.page`: 17.66 and 16.44 to 1. On `color.surface`: 16.29 and 15.12 to 1. On the mesh: 11.52 to 1 on the darkest spot in the light mode, and 11.12 to 1 on the brightest spot in the dark mode (C-5). `color.muted` on `color.page`: 6.09 and 5.54 to 1. On `color.surface`: 5.62 and 5.10 to 1. The seal mark, 3:1 needed: on `color.page` 4.52 and 5.02 to 1, on `color.surface` 4.17 and 4.62 to 1 (C-5). The line colour is decoration and has no need (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms StatTiles, Kicker, line, text, mode, screen, breakpoint and fixture. It also uses the seal, the name of rule C-3 and of `color.seal`. The seal and the anatomy terms are proposals: see "Proposed terms". The term StatTiles is open: see Q-2 |
| DS-5 | Not a control. StatTiles has no focus ring. If a tile links somewhere, the link shows the focus ring of L-4 |
| DS-6 | Not a control. StatTiles has no target size. If a tile links somewhere, the link takes the target size of a Link alone: see the row DS-6 of [Link](Link.md). The question Q-4 of that spec gives its height and its token |
| DS-7 | StatTiles has no transition and no animation (M-3, M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | 2 tiles. Tile 1: `name: "First measure"`, `value: "95%"`, `detail: "The share of items that pass"`, `base: "Before: 0%, Goal: 95% or more"`. Tile 2: `name: "Second measure"`, `value: "4%"`, `detail: "1 of 25 items failed"`, `base: "Before: 0%, Goal: 10% or less"` | A short row: each text of a tile, and the base next to the value |
| `long` | 6 tiles: see the table "The tiles of `long`" | Long names and texts that wrap, so the tiles grow in height (Q-8), and more tiles than one row holds on a narrow screen: see Q-5 |

The tiles of `long`:

| Tile | `name` | `value` | `detail` | `base` |
|---|---|---|---|---|
| 1 | "Measure 1 with a long name that wraps" | "90.95%" | "The share of the items that pass each check of the full batch" | "Before: 0%, Goal: 95% or more, Last run: 90%" |
| 2 | "Measure 2 with a long name that wraps" | "91.95%" | "The share of the items that pass each check of the full batch" | "Before: 0%, Goal: 95% or more, Last run: 90%" |
| 3 | "Measure 3 with a long name that wraps" | "92.95%" | "The share of the items that pass each check of the full batch" | "Before: 0%, Goal: 95% or more, Last run: 90%" |
| 4 | "Measure 4 with a long name that wraps" | "93.95%" | "The share of the items that pass each check of the full batch" | "Before: 0%, Goal: 95% or more, Last run: 90%" |
| 5 | "Measure 5 with a long name that wraps" | "94.95%" | "The share of the items that pass each check of the full batch" | "Before: 0%, Goal: 95% or more, Last run: 90%" |
| 6 | "Measure 6 with a long name that wraps" | "95.95%" | "The share of the items that pass each check of the full batch" | "Before: 0%, Goal: 95% or more, Last run: 90%" |

- If Q-1 gives a prop, add a fixture that marks one tile with the seal mark.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | S-1 gives one seal mark on the value to act on. The import source has no prop for it. How does the page choose the marked tile? | A: a field on the tile object marks it, and a text field gives the words for a screen reader. The vocabulary needs a term for the field first. B: a prop on StatTiles gives the place of the marked tile, and a text prop gives the words for a screen reader. C: no prop. StatTiles has no seal mark, and S-1 applies only to a page that adds one |
| Q-2 | S-3 says "No bento tiles". The vocabulary term is StatTiles, "Large value tiles". Does the component keep the name? | A: keep the term StatTiles. The look follows S-1, with no tile look. B: the owner proposes a change of the vocabulary row, and each spec, story and contract follows it |
| Q-3 | No rule gives the size and the place of the seal mark. L-5 keeps it square | A: a 5 by 5 px square in front of the value, as the mark of K-3. B: a 5 by 5 px square in front of the name, as the mark of K-3. C: the part of the top line above the marked tile in the seal, 1 px (L-4) |
| Q-4 | Closed. DS-1 puts a native element first. The import source uses `div` and `p` | Owner answer, 2026-12-22: option B. A description list: `dl`, one `div` for each tile, the name in `dt`, and the value, the detail and the base in `dd` |
| Q-5 | S-1 gives one row, and S-5 gives 2 columns at 390 px. No rule gives the columns on the other screens, or what happens when the tiles do not fit | A: one equal column for each tile on wide screens, and 2 columns under a breakpoint. More tiles wrap to a new row. B: each tile takes a fixed count of the 10 content columns of L-2. More tiles wrap to a new row. For both options: does a line of S-1 sit between 2 rows, or only above and under the full block? |
| Q-6 | No rule gives the space from the 2 lines to the tiles, or the gaps inside a tile | A: the card steps of L-3 with no fill: 21 px from each line, 13 px between the parts of a tile, 8 px from the name to the value (L-1, K-6). B: the control steps of L-3: 13 px from each line, 8 px between the parts, 5 px inside a part |
| Q-7 | No rule gives the type role of the detail and the base | A: the detail in Body and `color.text`, the base in Small and `color.muted` (T-2, C-1). B: the detail and the base both in Small, the detail in `color.text` and the base in `color.muted` |
| Q-8 | Closed. T-2 gives the value 42 px. No rule says what a long value does in a narrow column | Owner answer, 2026-12-22: option B. A long name, value or text wraps with the line height of its type role (T-2): 42 px for the value (`type.figure`). The tile grows in height |
| Q-9 | `tiles` can be an empty array. The sources of this spec do not show what the import source renders for it | A: nothing, with no root element. B: the root with no tiles, so the 2 lines of S-1 show with nothing between them |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| root | anatomy | The outer element of a component, which holds its other parts. The Kicker spec also proposes it |
| tile | anatomy | One entry of StatTiles: a name, a value, a detail and a base. Q-2 can change it |
| name | anatomy | The text that tells what a value of StatTiles measures |
| value | anatomy | The large number of one tile, in the type role Figure of T-2 |
| detail | anatomy | The text under a value that explains it |
| base | anatomy | The text that puts a value in context: the value before, the goal or both |
| seal mark | anatomy | The one mark in the seal that shows the value to act on (S-1, C-3) |
| seal | token-role | The colour of rule C-3 for the one mark of a page: `color.seal`. Never for text |

- S-1 and T-2 call the large number a figure. The vocabulary term Figure is an image or a drawing with a caption. The spec says "value" for the number, and keeps "Figure" only as the name of the T-2 role and of `type.figure.*`.
