---
description: "The spec of the BarChart: one square bar for each step, with the measured bar as the value, the target as a dashed line and the number as text."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# BarChart

Bottom line: a BarChart shows the budget of each step against one target, with a measured bar, so the reader sees which step is over or under the target.

## Purpose

- The reader compares the budget of each step and the measured value with the target. All bars share one scale.
- A page uses it when the question is "Which step is over the target?". Put it in a Figure to give it a caption.
- The chart renders to one inline SVG with no client script, in each of the 3 libraries.
- The steps show in the order of the prop `steps`. The chart is wider by one bar for each step.
- Core (`packages/core`) computes every coordinate of the chart, rounded to 2 decimals. No library computes geometry itself.
- The behaviour `charts` of core computes the scale. The scale runs from 0 to 1.25 × the largest of the values, the target and `measured`.
- So each bar, the measured bar and the target always fit, with free space above them.
- The bar height is the value ÷ the end of the scale, as a part of the plot height. The measured bar uses `measured` in the same way. The target sits at the target ÷ the end of the scale.
- A bar and the measured bar have a least height of 1 unit of the drawing. So a value of 0 still shows a thin bar.
- The number of each step is the value in the format `general` of the behaviour `charts`, then a space and the unit.
- The measured bar is the one value of K-9, so it is the one seal bar: `color.seal` (K-9, C-3, P-2). Each bar of a step is grey ink: `color.chart-context` (K-9).
- The measured bar shows its number and its label `texts.measured`, as a step does. So colour is not the only sign of the measured bar (WCAG 1.4.1).
- The colour of a bar does not change when the value passes the target. The reader compares the end of the bar with the target line.
- The chart has an axis line and no guides.
- The label of a step is HTML text, not SVG text. It wraps under its bar. The chart grows by one line height of its type role (T-2) for each line of a label.
- The BarChart renders the Legend component of [Legend](Legend.md) with 3 items: `{ key: "context", label: texts.budget }`, `{ key: "measured", label: texts.measuredKey }` and `{ key: "target", label: texts.target }`. The labels come from the text props of the BarChart. Do not add a second Legend.
- The key `context` is the grey key of the bars of the steps. The BarChart uses no key `s1`.
- The BarChart writes no `style` attribute and no inline event handler.
- Keyboard: the BarChart is not a control. The Tab key passes over it.
- Screen reader: the `svg` has `aria-hidden="true"` and no role. A VisuallyHidden table gives the data of the chart. Its caption is `title`.
- The VisuallyHidden table has one row for each step: the label, the value with its unit, and the target with its unit. It has one row for the measured bar: `texts.measured`, then the measured value with its unit. Q-9 gives its header row.
- Each cell of the VisuallyHidden table comes from a prop. The component adds no fixed text and no join text.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | The one wrapper element. It holds the `svg`, the labels, the VisuallyHidden table and the Legend |
| chart | `svg` | None | The inline SVG of the plot, with `aria-hidden="true"`. The root holds only one `svg` |
| axis | `line` | `axis` | The base line at 0 of the plot |
| bar | `rect` | `bar` | The square bar of the value of one step, in the grey of K-9. See [Proposed terms](#proposed-terms) |
| measured bar | `rect` | `measured` | The bar of the measured value, from the prop `measured`. It is the one bar in the seal (K-9, C-3) |
| target | `line` | `target` | The goal value, drawn dashed across the full width of the plot |
| number | `text` | `number` | The value and the unit as text, above its bar. The measured bar has a number too |
| label | HTML text: see Q-10 | `label` | The name of the step, from `steps[].label`, under its bar. The label of the measured bar is `texts.measured`. It wraps |
| VisuallyHidden table | A `table` that VisuallyHidden hides | None | The data of the chart for a screen reader. Its caption is `title` |
| Legend | The Legend of [Legend](Legend.md) | The parts of that spec | The 3 keys under the chart: `context` for the bars of the steps, `measured` for the measured bar, `target` for the target |
| step | None | None | One column of the chart: a bar, a number and a label with the same index in `steps`. See [Proposed terms](#proposed-terms) |

- The `svg` holds its children in this order: the axis, the bars, the measured bar, the target, then the numbers. The bars and the numbers each follow the order of `steps`.
- The labels follow the order of `steps`, then the label of the measured bar.
- Each library writes the same element and the same `data-part` name for each part.
- The BarChart has no slot. Each text comes from a prop.
- Each bar is square (L-5, K-9). It has no corner radius.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The accessible name of the chart: the caption of the VisuallyHidden table. It is not visible. A Figure gives the visible caption |
| `steps` | Array of `{ label, value }`, required | None | One bar for each step |
| `steps[].label` | `string`, required | None | The name of the step |
| `steps[].value` | `number`, required | None | The budget of the step. It sets the height of the bar |
| `target` | `number`, required | None | The goal value for each step. It sets the place of the target line |
| `measured` | `number`, required | None | The measured value, for example 1.6 against a target of 2. It sets the measured bar, the one bar in the seal |
| `unit` | `string`, required | None | The unit after each number, for example "s" |
| `texts` | `{ budget, measured, target, measuredKey }`, required | None | The texts of the chart. The component holds no fixed text |
| `texts.budget` | `string`, required | None | The name of the bars of the steps, for example "Budget of each step". It is the text of the key `context` in the Legend. Q-9 gives its place in the VisuallyHidden table |
| `texts.measured` | `string`, required | None | The visible label of the measured bar, for example "Render, measured". It also names the row of the measured bar in the VisuallyHidden table |
| `texts.target` | `string`, required | None | The text of the key `target` in the Legend |
| `texts.measuredKey` | `string`, required | None | The text of the key `measured` in the Legend |

- The prop names are the names of the core contract. `target`, key and label are terms of the vocabulary. `measured` is a term of the vocabulary. `title`, `steps`, `value`, `budget` and `unit` are plain words. `measuredKey` is the plain word measured and the term key.
- The props follow the order of the BulletChart, so the 2 charts have the same style of call. The contracts of `packages/core` win when they merge.
- SQ-3 is closed (owner answer, 2026-12-22): C-7 gives the 6 series colours. The BarChart has one series, the `steps`. So it uses the grey and the seal of K-9, and none of the keys `s1` to `s6`.
- The core contract renames the Legend key `done` to `measured` (owner answer, 2026-12-22). The contract still has `done`.
- The core contract adds the Legend key `context`, and the BarChart drops `s1` (owner answer, 2026-12-22).
- Core checks the props before it computes the chart. These are rules of behaviour, not look values:
  - `steps` is an empty array: core draws no chart, and the build stops with an error that names the prop `steps`.
  - A value in `steps` is negative: the build stops with an error.
  - `target` and each value are 0: core uses a scale of 1 unit, from 0 to 1.

## States

The BarChart has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state.

## Tokens

The component style reads only `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour, in each mode | K-9 (owner answer, 2026-12-21) | Each bar of a step. Q-2 is closed |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | C-3, K-9, P-2 | The measured bar, the one value. Never for text (C-3) |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-9 | The axis line |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The target line. The number |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The label |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-9 | The axis line and the target line |
| None | None | Square, no radius | L-5, K-9 | The corners of each bar |
| No path: Q-3 | None | No rule | K-9 | The width of a bar and the gap between bars |
| No path: Q-5 | None | No rule | L-1 | The dash and the gap of the target line |
| No path: Q-7 | None | No rule | L-1, L-3 | The gap from a bar to its number and its label, and from the chart to its Legend |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the chart. No monospace |
| None | `font-variant-numeric: tabular-nums` | Tabular figures | T-1, K-7 | Each number, so the digits line up |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400 | T-2 | The label and the number |

- The plot has a width to height ratio of 1.618 to 1 (K-9, L-2).
- The chart grows by 21 px, the line height of `type.small.*` (T-2), for each line of a label. This is an exception to the ratio of K-9 for the BarChart (owner answer, 2026-12-22).
- The chart uses no agent state colour. It has one series, so it uses no series colour of C-7 (K-9).
- The key `measured` of the Legend has the colour of the measured bar: `color.seal`. The key `context` has the grey of the bars of the steps: `color.chart-context` ([Legend](Legend.md)).
- The BarChart has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The `svg` has `aria-hidden="true"` and no role. A VisuallyHidden table gives the data: its caption is `title`. It has one row for each step (label, value with unit, target with unit) and one row for the measured bar (`texts.measured`, measured value with unit). Each cell comes from a prop. Colour is never the only sign: the bar is a filled shape, the target is dashed. The number of each step and of the measured bar shows the value as text. The measured bar also shows its label `texts.measured` (WCAG 1.4.1). The label is HTML text and wraps (WCAG 1.4.10). The mark of each Legend key is `aria-hidden="true"`, and a screen reader reads the label of the key ([Legend](Legend.md)). Not in the tab order |
| DS-2 | Each bar, the measured bar and the target are marks: 3:1 against `color.page` and `color.surface` in each mode. Grey ink at 45% (`color.chart-context` on `color.page` and on `color.surface`, K-9) passes: 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page and 4.12:1 on the dark surface (owner answer, 2026-12-21, WCAG 1.4.11). `color.seal` on `color.page` and on `color.surface` passes (C-5: 4.52, 4.17, 5.02 and 4.62 to 1). The target in `color.text` on `color.page` passes (17.66 and 16.44 to 1). The axis in `color.subtle` on `color.page` and on `color.surface` passes (L-4: 3.35, 3.46, 3.09 and 3.19 to 1). The label and the number need 4.5:1: `color.muted` and `color.text` on `color.page` and on `color.surface` pass (C-5). A test computes each mark pair in the light mode and in the dark mode. The marks are the bar, the measured bar, the target and the axis, on `color.page` and on `color.surface`. The case `surface` shows the chart on `color.surface`. In print (C-8), the grey has 3.11:1 on the paper (K-9), the seal 4.97:1 and the ink target 19.44:1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". The 45% grey ink uses `--ui-color-chart-context` (K-9). Do not write a raw value for the bar width until Q-3 gives a path, or for the dash until Q-5 gives one |
| DS-4 | The spec uses the terms BarChart, BulletChart, Legend, Figure, VisuallyHidden, caption, key, target, label and `charts`. The prop `measured` is a term of the vocabulary. The props `budget` and `measuredKey` use plain words and the terms measured and key. The keys `context` and `measured` are in the definition of key. The terms step, bar, axis and context are proposals, and label needs a changed definition. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The BarChart is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. It has no target size |
| DS-7 | The BarChart has no transition and no animation, so reduced motion (M-5) has nothing to stop |

## Fixtures

All fixtures use the unit "s".

| Fixture | Props | Shows |
|---|---|---|
| `default` | `title: "Load time of each step against the target"`, 2 steps `{ label: "Fetch", value: 0.4 }` and `{ label: "Render", value: 1.1 }`, `target: 2`, `measured: 1.6`, `texts: { budget: "Budget of each step", measured: "Render, measured", target: "Target", measuredKey: "Measured" }` | 2 grey bars of the steps and a measured bar in the seal under the target. The bars keep one colour |
| `overTarget` | `title: "Load time over the target"`, 2 steps `{ label: "Fetch", value: 1.2 }` and `{ label: "Render", value: 2.3 }`, `target: 3`, `measured: 3.8`, `texts: { budget: "Budget of each step", measured: "Render, measured over the target", target: "Target", measuredKey: "Measured" }` | A measured value over the target. The bars keep one colour |
| `long` | `title: "Load time of each step of a long page against the target time of the page"`, 6 steps `{ label: "Step N with a long label that wraps", value: 0.3 × N }` for N from 1 to 6, `target: 7`, `measured: 6.1`, `texts: { budget: "Budget of each step of the page", measured: "Last step, measured", target: "Target time of the full page", measuredKey: "Measured time" }` | Long labels that wrap under their bars, and the width of many bars. The chart grows by one line for each line of a label |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `one` | As `default`, with one step `{ label: "Fetch", value: 0 }` | A value of 0: a thin bar of the least height |
| `surface` | The props of `default`. The story puts the chart on a ground in `color.surface` | The marks and the text on the surface ground, for the contrast test of DS-2 |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-3 | Closed. Which series colours does the BarChart get, if any? | Owner answer, 2026-12-22: set D, rule C-7. The BarChart has one series, so it gets none (K-9: a chart with more than one series uses C-7). See [README.md](README.md#questions-to-the-owner) |
| Q-1 | Closed. K-9 gives the seal to the one value that matters. A BarChart has one bar for each step. Which bar gets the seal? | Owner answer, 2026-12-22: the measured bar is the one seal bar, `color.seal` (K-9, C-3, P-2). Each bar of a step is the context grey, `color.chart-context` (K-9). The measured bar shows its number and its label `texts.measured`, as a step does, because colour alone is not a sign (WCAG 1.4.1) |
| Q-2 | Closed. Was the grey ink of K-9 under 3:1 as a mark (DS-2), and which token path does it use? | Owner answer, 2026-12-21: K-9 changes the grey to 45% of the text colour. It passes 3:1 (3.05, 3.01, 4.24 and 4.12 to 1). The path stays `color.chart-context`, which the token stream settled |
| Q-3 | No rule gives the width of a bar or the gap between bars | A: bar 21 px (`space.5`), gap 13 px (`space.4`). B: bar 34 px (`space.6`), gap 21 px. Both from L-1 |
| Q-4 | Closed. SVG text does not wrap. The `long` fixture has labels that must wrap, and WCAG 1.4.10 needs reflow at 320 px | Owner answer, 2026-12-22: option A. The label is HTML text, not SVG text, and it wraps under its bar. The chart grows by one line height of its type role (T-2) for each line: 21 px for `type.small.*`. This is an exception to the ratio of K-9 for the BarChart |
| Q-5 | No rule gives the dash and the gap of the target. The vocabulary says only "drawn dashed" | Colour and width: owner answer, 2026-12-22: option A, `color.text` (C-1), 1 px (`border.width`, L-4). Dash and gap: open. 5 and 3 px, or 8 and 5 px (L-1) |
| Q-6 | Closed. No rule gives the type role and the colour of the label and the number | Owner answer, 2026-12-22: option A. The label and the number are Small (`type.small.*`, T-2). The label is `color.muted`, the number is `color.text` (C-1) |
| Q-7 | No rule gives the gap from a bar to its number and its label, or from the chart to its Legend | Bar: A 5 px (`space.2`) or B 8 px (`space.3`). Legend: A 8 px (`space.3`) or B 13 px (`space.4`), as K-6 "Label, title, text" and "Between blocks" |
| Q-8 | Closed. `role="img"` hides the text of each step from a screen reader. The target has no text at all | Owner answer, 2026-12-22: option B. The `svg` is `aria-hidden="true"`, with no `role="img"`. A VisuallyHidden table gives each step. Its caption is `title`, and its cells come from the props, with no fixed text |
| Q-9 | The VisuallyHidden table needs a header row. No prop names the column of the labels | A: no new prop. The header row is an empty `td`, then `texts.budget` and `texts.target` in a `th` with `scope="col"`. Each label and `texts.measured` is a `th` with `scope="row"`. B: as A, and a new text prop names the column of the labels, so no header cell is empty. The prop needs a vocabulary term first |
| Q-10 | The label is HTML text under the `svg`. No answer gives its element, or says if a screen reader reads it next to the VisuallyHidden table | A: one `span` for each label in one `div` under the `svg`. The `div` has `aria-hidden="true"`, so a screen reader reads each step once, in the table. B: as A, with no `aria-hidden`. A screen reader then reads each label 2 times |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| step | anatomy | One column of a BarChart: a bar, a label and a number |
| bar | anatomy | The square mark of a value in a BulletChart or a BarChart. Its length gives the value. The BulletChart spec also proposes it |
| axis | anatomy | The base line at 0 of the plot of a BarChart |
| context | token-role | Grey ink at 45% of the text colour, for the bars and lines of a chart that are not the one value (K-9): `color.chart-context`. The BulletChart spec also proposes it. The key `context` of a Legend has this colour |
| label (changed definition) | anatomy | The visible text of a control, of a Badge, of a key of a Legend or of a chart step. The Badge spec proposes the first part |
