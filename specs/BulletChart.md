---
description: "The spec of the BulletChart: one bullet bar for each row, with the value as a square bar, the target as a dashed mark and the number as text."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# BulletChart

Bottom line: a BulletChart shows one bullet bar for each row, so the reader can compare each value with its own target.

## Purpose

- The reader sees if each value is inside its own target. Each row has its own scale.
- A page uses it when the question is "Is each value inside its own target?". Put it in a Figure to give it a caption.
- The chart renders one inline SVG for each row, with no client script, in each of the 3 libraries. So a row grows with a label that wraps (Q-9).
- The rows show in the order of the prop `rows`. The chart gets taller by one row for each row.
- Core (`packages/core`) computes every coordinate of the chart, rounded to 2 decimals. No library computes geometry itself.
- The behaviour `charts` of core computes the scale of each row. The scale runs from 0 to 1.25 × the larger of the value and the target.
- So the bar and the target of each row always fit, with free space after them.
- The bar length is the value ÷ the end of the scale, as a part of the bar column. The target sits at the target ÷ the end of the scale.
- A bar has a least length of 1 unit of the drawing. So a value of 0 still shows a thin bar.
- The number of each row is the value in the format `general` of the behaviour `charts`, then a space and the unit. Example: "340 KB".
- `general` keeps 6 significant digits and drops the zeros at the end.
- The prop `marked` gives the one row that matters. That row gets the seal bar and its number (K-9, C-3, P-2). Each other bar is grey ink: `color.chart-context` (K-9).
- The marked row also shows `texts.marked` after its number, joined by a space. So colour is not the only sign of the marked row (WCAG 1.4.1). The component holds no fixed text.
- With no `marked`, each bar is grey ink, and no row shows `texts.marked`.
- The colour of a bar does not change when the value passes its target. The reader compares the end of the bar with the target.
- The BulletChart draws its own Legend: `context` with the text `texts.valueKey`, and `target` with the text `texts.targetKey`. When `marked` has a value, the key `measured` with the text `texts.marked` comes between them (Q-14). Do not add a second Legend.
- The BulletChart writes no `style` attribute and no inline event handler.
- Keyboard: the BulletChart is not a control. The Tab key passes over it.
- Screen reader: the `svg` has `aria-hidden="true"` and no role. A VisuallyHidden table gives the data of the chart. Its caption is `title`.
- The VisuallyHidden table has one row for each row of the chart: the label, the value with its unit, the target with its unit, and the end of the scale with its unit. Q-12 gives its header row.
- Each cell of the VisuallyHidden table comes from a prop. The component adds no fixed text and no join text.

## Anatomy

| Part | Definition |
|---|---|
| row | One line of the chart: a label, a bar, a target and a number |
| label | The name of the row, from `rows[].label`, at the start of the row: a `span` with `data-part="label"` and `aria-hidden="true"` |
| bar | The square bar of the value. The bar of the marked row is in the seal, each other bar is grey |
| axis | The base line at 0 of the scale of the row (Q-3 is closed: option C, no track) |
| target | The goal value of the row, drawn dashed across the bar |
| number | The value and the unit as HTML text, after the end of the scale: a `span` with `data-part="number"` and `aria-hidden="true"`. In the marked row, `texts.marked` follows it |
| VisuallyHidden table | A `table` in a `div` with `data-part="data"` that VisuallyHidden hides. It gives the data of the chart to a screen reader. Its caption is `title` |
| Legend | The keys under the chart: `context` for the bars, `measured` for the marked row when there is one, `target` for the target |

- The root `div` holds a `div` with `data-part="rows"`, the VisuallyHidden table and the Legend. The rows are a grid of 3 columns: the label, the `svg` of the row and the number.
- Each `svg` has `aria-hidden="true"`, the `viewBox` `0 0 100 34` and `preserveAspectRatio="none"`. It holds the axis, the bar and the target, in this order. The bar of the marked row has `data-marked`.
- The BulletChart has no slot. Each text comes from a prop.
- Each bar is square (L-5, K-9). It has no corner radius.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The accessible name of the chart: the caption of the VisuallyHidden table. It is not visible. A Figure gives the visible caption |
| `rows` | Array of `{ label, value, target, unit }`, required | None | One row for each bullet bar |
| `rows[].label` | `string`, required | None | The name of the row |
| `rows[].value` | `number`, required | None | The value now. It sets the length of the bar |
| `rows[].target` | `number`, required | None | The goal value. It sets the place of the target |
| `rows[].unit` | `string`, required | None | The unit after each number, for example "lines" or "min" |
| `marked` | `number`, optional (Q-15) | No value | The index of the marked row in `rows`. That row gets the seal bar. The first row has the index 0 |
| `texts` | `{ scale, value, valueKey, targetKey, marked }`, required. `marked` is optional (Q-13, Q-15) | None | The texts of the chart. The component holds no fixed text |
| `texts.scale` | `string`, required | None | The name of the end of the scale, for example "Scale 0 to". Q-12 gives its place in the VisuallyHidden table |
| `texts.value` | `string`, required | None | The name of the value, for example "Value now". Q-12 gives its place in the VisuallyHidden table |
| `texts.valueKey` | `string`, required | None | The text of the key `context` in the Legend: the name of the bars |
| `texts.targetKey` | `string`, required | None | The text of the key `target` in the Legend |
| `texts.marked` | `string`, optional (Q-13). With no word, the chart marks no row, because the colour is then the only sign | No value | The text after the number of the marked row, joined by a space, for example "Watch" |

- No prop is renamed. `target` and key are terms of the vocabulary. `title`, `rows`, `value`, `unit` and `texts` are plain words. `marked` is a term of the vocabulary.
- `label` here names the text of a chart row, not of a control. The definition of the term needs a change: see [Proposed terms](#proposed-terms).
- The core contract adds `marked` and `texts.marked` (owner answer to Q-1, 2026-12-22), and the fixture `marked`.
- The core contract renames the Legend key `done` to `measured` (owner answer, 2026-12-22).
- Core checks the props before it draws the chart (`bulletChartProblems`). The build stops with an error when `rows` is empty, a value or a target is negative or is not a finite number, `title`, a label, a unit or a text of `texts` is empty, `marked` is not an index of `rows`. A `marked` with no `texts.marked` marks no row.

## States

The BulletChart has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state.

- The marked row is a prop, not a state.
- The BulletChart draws no SVG `title` element. The import source puts one on the track and on the bar, but a browser shows it only as a tip under the pointer. The VisuallyHidden table gives the text (Q-10).

## Tokens

The component style reads only `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour, in each mode | K-9 (owner answer, 2026-12-21) | Each bar that is not the marked row. Q-2 is closed. context is a term of the vocabulary |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | C-3, K-9, P-2 | The bar of the marked row, the one value. Never for text (C-3) |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-9 | The axis line (Q-3 is closed: option C) |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4, K-9 | The guides (Q-3 is closed: option C). Decoration only |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The target. The number and `texts.marked` |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The label |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-9 | The axis line, the guides and the target |
| None | None | Square, no radius | L-5, K-9 | The corners of each bar |
| `size.row.compact` | `--ui-size-row-compact` | 34 px | K-7, Q-4 | The height of a row, and more for a label that wraps |
| `space.4` | `--ui-space-4` | 13 px | K-7, L-1, Q-4 | The gap from the label column to the bars: P of the compact row |
| No path: Q-6, closed | None | 8 px and 21 px: constants of `BULLET` in core | K-9 | The thickness of the bar and the length of the target. Core draws them in the `svg` |
| `space.2`, `space.1` | `--ui-space-2`, `--ui-space-1` | 5 px and 3 px | L-1 | The dash and the gap of the target |
| `space.2`, `space.4` | `--ui-space-2`, `--ui-space-4` | 5 px and 13 px | L-1, L-3 | The gap from the end of the scale to the number, and from the chart to its Legend |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the chart. No monospace |
| None | `font-variant-numeric: tabular-nums` | Tabular figures | T-1, K-7 | Each number, so the digits line up |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400 | T-2 | The label, the number and `texts.marked` |

- The ratio of 1.618 to 1 of K-9 does not apply (Q-5). The height is the count of rows × 34 px, and more for a label that wraps.
- The chart uses no agent state colour. SQ-3 is closed (owner answer, 2026-12-22): C-7 gives the 6 series colours. Each row of the BulletChart is one value against its target, not a series. So the chart uses no series colour of C-7 (K-9).
- The import source fills the bar and the Legend key with a "done" colour. In this library `color.agent.done` is an agent state (C-4), so the spec does not use it.
- The key `context` of the Legend names the grey bars. The key `measured`, with the seal mark, names the marked row when there is one (Q-14).
- The BulletChart has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The `svg` has `aria-hidden="true"` and no role. A VisuallyHidden table gives the data: its caption is `title`, and it has one row for each row of the chart (label, value with unit, target with unit, end of the scale with unit). Each cell comes from a prop. Colour is never the only sign: the bar is a filled shape, the target is dashed. The marked row shows its number and `texts.marked` as text (WCAG 1.4.1). The mark of each Legend key is `aria-hidden="true"`, and a screen reader reads the label of the key ([Legend](Legend.md)). Not in the tab order |
| DS-2 | Each bar and the target are marks: 3:1 against `color.page` and `color.surface` in each mode. Grey ink at 45% (`color.chart-context` on `color.page` and on `color.surface`, K-9) passes: 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page and 4.12:1 on the dark surface (owner answer, 2026-12-21, WCAG 1.4.11). `color.seal` on `color.page` and on `color.surface` passes (C-5: 4.52, 4.17, 5.02 and 4.62 to 1). The target in `color.text` on `color.page` passes (17.66 and 16.44 to 1). The axis in `color.subtle` on `color.page` and on `color.surface` passes (L-4: 3.35, 3.46, 3.09 and 3.19 to 1). The label, the number and `texts.marked` need 4.5:1: `color.muted` and `color.text` on `color.page` and on `color.surface` pass (C-5). The chart has no track (Q-3 is closed: option C). In the light mode the 45% context bar fails 3:1 on both track options: 2.64 and 2.59 to 1 on `color.fill.quiet`, and 2.82 to 1 on a surface track. In print (C-8), the grey has 3.11:1 on the paper (K-9), the seal 4.97:1 and the ink target 19.44:1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". The 45% grey ink uses `--ui-color-chart-context` (K-9). The bar thickness and the target length are constants of core, because core draws the `svg`. The closed Q rows give the values |
| DS-4 | The spec uses the terms BulletChart, Legend, Figure, VisuallyHidden, caption, key, target, label, `charts` and fixture. The key `measured` is a term of the vocabulary. The terms row, bar, axis, context, `marked`, root, rows, number and data are in the vocabulary (Owner answer, 2026-12-22, wave 2). A changed definition of label is a proposal: see [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The BulletChart is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. It has no target size |
| DS-7 | The BulletChart has no transition and no animation, so reduced motion (M-5) has nothing to stop |

## Fixtures

All fixtures use these texts: `{ scale: "Scale 0 to", value: "Value now", valueKey: "Value now", targetKey: "Target" }`.

| Fixture | Props | Shows |
|---|---|---|
| `default` | `title: "Page weight against the budget"`, one row `{ label: "Page weight", value: 340, target: 500, unit: "KB" }` | One row. The number shows "340 KB" |
| `overTarget` | `title: "Page weight and requests against the budget"`, the row of `default` and `{ label: "Requests", value: 48, target: 40, unit: "requests" }` | 2 rows. The second value passes its target, and its bar keeps the same colour |
| `long` | `title: "Many rows with long labels against their budgets"`, 8 rows `{ label: "Measure N with a long label that must wrap", value: 35 × N, target: 220, unit: "KB" }` for N from 1 to 8 | Long labels, values under and over the target, and the height of many rows. Q-9 gives the look of a long label |
| `marked` | The props of `overTarget`, with `marked: 1` and `texts.marked: "Watch"` | The second row in the seal, with "48 requests Watch" as its number. The first row stays grey |

## Build notes

- The span of each row is 100 units, and the bar has a least length of 1 unit. The lines stay 1 px (`vector-effect: non-scaling-stroke`).
- The first line of a label sits on the middle line of its bar.
- Q-3 gives guides in `color.line`, but no answer gives their place. The build draws no guide.
- In forced colours mode, the bars are `CanvasText`, the marked bar takes the system colour Highlight, and the lines are `CanvasText`.
- The `div` of the table uses the clip box of VisuallyHidden with `border.width`, until the VisuallyHidden component is on `main`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-3 | Closed. Which series colours does the BulletChart get, if any? | Owner answer, 2026-12-22: set D, rule C-7. Each row is one value against its target, not a series, so the BulletChart gets none (K-9). See [README.md](README.md#questions-to-the-owner) |
| Q-1 | Closed. K-9 gives the seal to the one value that matters. A BulletChart has one bar for each row. Which bar gets the seal? | Owner answer, 2026-12-22: option B. The one row that a new prop marks gets the seal bar and its number (K-9, C-3, P-2). The prop needs a vocabulary term. The marked bar also needs text, because colour alone is not a cue (WCAG 1.4.1). [Q-15](#questions-to-the-owner) asks the shape of the prop and the place of the text |
| Q-2 | Closed. Was the grey ink of K-9 under 3:1 as a mark (DS-2), and which token path does it use? | Owner answer, 2026-12-21: K-9 changes the grey to 45% of the text colour. It passes 3:1 (3.05, 3.01, 4.24 and 4.12 to 1). The path stays `color.chart-context`, which the token stream settled |
| Q-3 | Closed. The import source draws a track for the scale of each row. No rule gives a track | Closed, 2026-12-22: option C, no track. An axis line at 0 in `color.subtle` and guides in `color.line` (K-9). Reason: DS-2 shows that both track options fail 3:1 for the 45% context bar in the light mode: 2.64 and 2.59 to 1 on the quiet fill of option A, and 2.82 to 1 on the surface track of option B |
| Q-4 | Closed. No rule gives the height of a row of a chart | Owner answer, 2026-12-22, wave 2, option A. a row of 34 px (`size.row.compact`). 13 px (`space.4`) from the label column to the bars |
| Q-5 | Closed. K-9 gives a ratio of 1.618 to 1. The BulletChart gets taller with each row | Owner answer, 2026-12-22, wave 2, option A. the ratio does not apply. The height is the count of rows × 34 px, and more for a label that wraps |
| Q-6 | Closed. No rule gives the thickness of the bar or the length of the target | Owner answer, 2026-12-22, wave 2, option A. bar 8 px, target 21 px |
| Q-7 | Closed. No rule gives the dash and the gap of the target. The vocabulary says only "drawn dashed" | Owner answer, 2026-12-22, wave 2, option A. dash 5 px (`space.2`), gap 3 px (`space.1`) |
| Q-8 | Closed. No rule gives the type role and the colour of the label and the number | Owner answer, 2026-12-22: option A. The label and the number are Small (`type.small.*`, T-2). The label is `color.muted`, the number is `color.text` (C-1) |
| Q-9 | Closed. SVG text does not wrap. The `long` fixture has labels that must wrap, and WCAG 1.4.10 needs reflow at 320 px | Owner answer, 2026-12-22, wave 2, option A. the label wraps, and the row grows by one line height of `type.small.*` |
| Q-10 | Closed. `role="img"` hides the text of each row from a screen reader. The target has no text at all | Owner answer, 2026-12-22: option B. The `svg` is `aria-hidden="true"`, with no `role="img"`. A VisuallyHidden table gives each row. Its caption is `title`, and its cells come from the props, with no fixed text |
| Q-11 | Closed. No rule gives the gap from the end of the scale to the number, or from the chart to its Legend | Owner answer, 2026-12-22, wave 2: number, option A, 5 px (`space.2`). Legend: 13 px (`space.4`), in the root |
| Q-12 | Closed. The VisuallyHidden table needs a header row. No prop names the column of the labels. No answer says if the table names the marked row | Owner answer, 2026-12-22, wave 2, option A, with one more column: the header row is an empty `td`, `texts.value`, `texts.targetKey` and `texts.scale`. Each row gives the value, the target and the end of its scale, each with the unit. The value cell of the marked row ends with `texts.marked` |
| Q-13 | Closed. No answer says if `texts.marked` is required, or what a `marked` index outside `rows` does | Owner answer, 2026-12-22, wave 2, option A. `texts.marked` is optional. The build stops when `marked` is not an index of `rows`. Changed on 2026-12-23: an optional prop never breaks a part, so a `marked` with no `texts.marked` marks no row |
| Q-14 | Closed. The bars are grey ink (K-9), and only the marked row has the seal (Q-1). The key `measured` of the Legend has the seal mark (Legend Q-1). Which keys does the BulletChart Legend show? | Owner answer, 2026-12-22, wave 2, option A. `context` with `texts.valueKey` and `target`. When `marked` has a value, the key `measured` with `texts.marked` comes between them |
| Q-15 | Closed. Q-1 says that a new prop marks one row and that the marked bar needs text. No answer gives the shape of the prop or the place of the text | Owner answer, 2026-12-22, wave 2, option A. the prop `marked` and the text `texts.marked` |
| CF-1 | Closed. Who formats a chart number: the page, or one function of core | Owner answer, 2026-12-22, wave 2, option B. `withUnit` of core writes each number |
| TK-4 | Closed. `tabular-nums` is a raw font value with no token path | Owner answer, 2026-12-22, wave 2, option B. The number uses `font-variant-numeric: tabular-nums` as a named exception to DS-3 |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| label (changed definition) | anatomy | The visible text of a control, of a Badge or of a chart row. The Badge spec proposes the first part |
