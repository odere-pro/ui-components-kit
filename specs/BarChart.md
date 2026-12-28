---
description: "The spec of the BarChart: one square bar for each step, one marked bar in the seal, a number on each bar, and a target as an option."
tags: [spec, component]
timestamp: 2026-12-22T18:00:00Z
---

# BarChart

Bottom line: a BarChart shows one value for each step and marks the one value that matters. Each bar shows its number. The marked bar has the seal, and its number is stronger. A target is an option.

## Purpose

- The reader compares the values of the steps. All bars share one scale.
- The chart has 2 forms. Each form has one marked bar.

| Form | Props | Marked bar | Bars |
|---|---|---|---|
| Chart of values | `marked` | The step with the index `marked`. It can be any step | One bar for each step |
| Budget chart | `measured`, with or without `target` | The measured bar | One bar for each step, then the measured bar at the end |

- The prop `target` is an option of the 2 forms. With it, the chart shows the target line and the Legend. Without it, the chart shows neither.
- A page uses the chart of values for the question "Which step has the peak?", and the budget chart for the question "Is the measured value over the target?". Put it in a Figure to give it a caption.
- The chart has no client script in each of the 3 libraries.
- The steps show in the order of the prop `steps`.
- The bars share the width of the chart, with a gap of `space.3` between them (K-9). The chart fills the width that its parent gives.
- Core (`packages/core`) computes the height of each bar and of the target. No library computes geometry itself.
- The largest of the values, the target and `measured` takes 78% of the height of the plot. So the number has free space above its bar.
- Each other height is in proportion, rounded to a whole percent of the plot. The hidden table gives the exact value.
- Each bar has a least height of 3 px (`space.1`, CF-2). So a value of 0 still shows a thin bar.
- Each bar has a visible number, 5 px above it (K-9, Q-14). The number is the value in the format `general` of the behaviour `charts`.
- The number of the marked bar also has the unit, then `texts.marked`, with a space between them. The unit and `texts.marked` are options. The other numbers have no unit, so they fit on a narrow bar.
- A number stays in the column of its bar, so it never covers the number next to it. The text after the number of the marked bar wraps on more lines above the bar.
- A chart with more than 12 bars shows only the number of the marked bar (Q-17).
- The target line never crosses a number. If the target is 1% to 15% of the plot height above a bar, its number sits 5 px above the target line.
- The marked bar is the one value of K-9, so it is the one seal bar: `color.seal` (K-9, C-3, P-2). Each other bar is grey ink: `color.chart-context` (K-9).
- The number of the marked bar has weight 500 and `color.text`. Each other number has weight 400 and `color.muted`. So colour is not the only sign of the marked bar (WCAG 1.4.1).
- The colour of a bar does not change when the value passes the target. The reader compares the end of the bar with the target line.
- The chart has an axis line and no guides.
- The label of a step is HTML text, not SVG text. It wraps under its bar. The chart grows by one line height of its type role (T-2) for each line of a label.
- With a target, the BarChart renders the Legend component of [Legend](Legend.md) with 3 items: `{ key: "context", label: texts.budget }`, `{ key: "measured", label: texts.measuredKey }` and `{ key: "target", label: texts.target }`. The label of the target ends with the target and its unit, such as "Target 2 s" (Q-15). The labels come from the text props of the BarChart. Do not add a second Legend.
- The key `context` is the grey key of the bars that are not the marked bar. The key `measured` is the marked bar. The BarChart uses no key `s1`.
- The BarChart writes no `style` attribute and no inline event handler.
- Keyboard: the BarChart is not a control. The Tab key passes over it.
- Screen reader: the plot and the labels have `aria-hidden="true"`. A VisuallyHidden table gives the data of the chart. Its caption is `title`.
- The VisuallyHidden table has one row for each bar: the label and the value with its unit. With a target, each row also has the target with its unit. The value of the marked bar ends with `texts.marked`, when the page gives it. The label of the measured bar is `texts.measured`. Q-9 gives the header row.
- Each cell of the VisuallyHidden table comes from a prop. The component adds no fixed text and no join text.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | The one wrapper element. It holds the plot, the labels, the VisuallyHidden table and, with a target, the Legend |
| plot | `div` with `aria-hidden="true"` | `plot` | The drawing: one step for each bar, then the target. Its width to height ratio is 1.618 to 1 (K-9) |
| axis | The lower border of the plot | None | The base line at 0 of the plot |
| step | `div` | `step` | One column of the plot. It holds the bar. It also holds the number |
| bar | `svg` with one `rect` | `bar` | The square bar of one value, in the grey of K-9. The `height` of the `svg` is a percent of the plot |
| marked bar | The bar with `data-marked` | `bar` | The one bar in the seal (K-9, C-3): the step with the index `marked`, or the measured bar |
| number | `span` | `number` | The value as HTML text, directly above its bar and in the column of the bar. On the marked bar, it also has the unit and `texts.marked` (Q-14) |
| target | `line` in an `svg` | `target` | The goal value, drawn dashed across the full width of the plot |
| labels | `div` with `aria-hidden="true"` | `labels` | The row of the labels under the axis, in the same columns as the steps: see Q-10 |
| label | `span` | `label` | The name of the step, from `steps[].label`, under its bar. The label of the measured bar is `texts.measured`. It wraps |
| VisuallyHidden table | A `table` in a `div` that VisuallyHidden hides | `data` on the `div` | The data of the chart for a screen reader. Its caption is `title` |
| Legend | The Legend of [Legend](Legend.md) | The parts of that spec | Only with a target, the 3 keys under the chart: `context` for the grey bars, `measured` for the marked bar, `target` for the target |

- The bars and the labels follow the order of `steps`. The measured bar and its label come last.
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
| `marked` | `number`, optional | The last step, when there is no `measured` | The index of the marked step in `steps`. The first step has the index 0. That bar has the seal and the strong number |
| `measured` | `number`, optional | No value | The measured value of a budget chart, for example 1.6 against a target of 2. It adds the measured bar at the end, and that bar is the marked bar |
| `target` | `number`, optional | No value | The goal value for each step. It sets the place of the target line, and the Legend shows |
| `unit` | `string`, optional | No value | The unit after each number, for example "s". Without it, a number has no unit, for example when the heading of the chart names it |
| `texts` | `{ budget, marked, measured, target, measuredKey }`, required. Only `budget` is always required | None | The texts of the chart. The component holds no fixed text |
| `texts.budget` | `string`, required | None | The name of the values of the steps, for example "Budget of each step" or "Runs of the day". Q-9 gives its place in the VisuallyHidden table. With a target, it is also the text of the key `context` in the Legend |
| `texts.marked` | `string`, optional | No value | The text after the number of the marked bar, joined by a space, for example "peak" |
| `texts.measured` | `string`. Give it with `measured` | No value | The visible label of the measured bar, for example "Render, measured". It also names the row of the measured bar in the VisuallyHidden table |
| `texts.target` | `string`. Give it with `target` | No value | The text of the key `target` in the Legend, and the header of the target column in the VisuallyHidden table |
| `texts.measuredKey` | `string`. Give it with `target` | No value | The text of the key `measured` in the Legend |

- The prop names are the names of the core contract. `target`, `measured`, `marked`, key and label are terms of the vocabulary. `title`, `steps`, `value`, `budget` and `unit` are plain words. `measuredKey` is the plain word measured and the term key.
- The props follow the order of the BulletChart, so the 2 charts have the same style of call. The contracts of `packages/core` win when they merge.
- SQ-3 is closed (owner answer, 2026-12-22): C-7 gives the 6 series colours. The BarChart has one series, the `steps`. So it uses the grey and the seal of K-9, and none of the keys `s1` to `s6`.
- The core contract renames the Legend key `done` to `measured` and adds the key `context`. The BarChart drops `s1` (owner answer, 2026-12-22).
- Core checks the props before it computes the chart (`barChartProblems`). These are rules of behaviour, not look values:
  - `steps` is an empty array: core draws no chart, and the build stops with an error that names the prop `steps`.
  - `marked` and `measured` both have no value: the last step is the marked bar, because a BarChart marks one value (K-9).
  - `measured` with no `texts.measured`, or `target` with no `texts.target`: the chart leaves the value out, because a bar or a line with no word tells nothing. With no `texts.measuredKey`, the Legend leaves out that key. `drawnBarChart` of core gives the props that the chart draws.
  - `marked` and `measured` both have a value: the build stops with an error, because the measured bar is the marked bar.
  - `marked` is not an index of `steps`: the build stops with an error.
  - A value in `steps`, `target` or `measured` is negative or is not a finite number: the build stops with an error.
  - `title`, the label of a step or `texts.budget` is empty: the build stops with an error.
  - Each value is 0: each bar has the least height, and the target is at 0.

## States

The BarChart has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state.

## Tokens

The component style reads only `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour, in each mode | K-9 (owner answer, 2026-12-21) | Each bar that is not the marked bar. Q-2 is closed |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | C-3, K-9, P-2 | The marked bar, the one value. Never for text (C-3) |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-9 | The axis line |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The target line. The number of the marked bar |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The label |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-9 | The axis line and the target line |
| None | None | Square, no radius | L-5, K-9 | The corners of each bar |
| `space.3` | `--ui-space-3` | 8 px | K-9 | The gap between 2 bars and between 2 labels (Q-3) |
| `space.2`, `space.1` | `--ui-space-2`, `--ui-space-1` | 5 px and 3 px | L-1 | The dash and the gap of the target line |
| `space.2`, `space.4` | `--ui-space-2`, `--ui-space-4` | 5 px and 13 px | L-1, L-3 | The gap from the number to its bar and from the axis to the labels (5 px), and from the labels to the Legend (13 px) |
| `space.1` | `--ui-space-1` | 3 px | L-1 | The least height of a bar (CF-2) |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the chart. No monospace |
| None | `font-variant-numeric: tabular-nums` | Tabular figures | T-1, K-7 | The number |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400 | T-2 | The label and the number |

- The plot has a width to height ratio of 1.618 to 1 (K-9, L-2). The axis and the labels under it are outside the ratio (Q-4).
- A label has no padding at its sides (K-9). The gap of the columns keeps the labels apart. A word wider than its column breaks. A word can also break with a hyphen at the end of a line.
- The chart grows by 21 px, the line height of `type.small.*` (T-2), for each line of a label. This is an exception to the ratio of K-9 for the BarChart (owner answer, 2026-12-22).
- The chart uses no agent state colour. It has one series, so it uses no series colour of C-7 (K-9).
- The key `measured` of the Legend has the colour of the marked bar: `color.seal`. The key `context` has the grey of the other bars: `color.chart-context` ([Legend](Legend.md)).
- The BarChart has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The plot and the labels have `aria-hidden="true"`. A VisuallyHidden table gives the data: its caption is `title`, and it has one row for each bar (label, value with unit, and with a target the target with unit). Each cell comes from a prop. Colour is never the only sign: only the number of the marked bar has weight 500, the bar is a filled shape, and the target is dashed (WCAG 1.4.1). The label is HTML text and wraps (WCAG 1.4.10). The mark of each Legend key is `aria-hidden="true"`, and a screen reader reads the label of the key ([Legend](Legend.md)). Not in the tab order |
| DS-2 | Each bar and the target are marks: 3:1 against `color.page` and `color.surface` in each mode. Grey ink at 45% (`color.chart-context` on `color.page` and on `color.surface`, K-9) passes: 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page and 4.12:1 on the dark surface (owner answer, 2026-12-21, WCAG 1.4.11). `color.seal` on `color.page` and on `color.surface` passes (C-5: 4.52, 4.17, 5.02 and 4.62 to 1). The target in `color.text` on `color.page` passes (17.66 and 16.44 to 1). The axis in `color.subtle` on `color.page` and on `color.surface` passes (L-4: 3.35, 3.46, 3.09 and 3.19 to 1). The label and the number need 4.5:1: `color.muted` and `color.text` on `color.page` and on `color.surface` pass (C-5). A test computes each mark pair in the light mode and in the dark mode. The marks are the bar, the marked bar, the target and the axis, on `color.page` and on `color.surface`. The case `surface` shows the chart on `color.surface`. In print (C-8), the grey has 3.11:1 on the paper (K-9), the seal 4.97:1 and the ink target 19.44:1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". The 45% grey ink uses `--ui-color-chart-context` (K-9). The ratio of 1.618 has no token: K-9 gives it. The scale is a constant of core (CT-5b) |
| DS-4 | The spec uses the terms BarChart, BulletChart, Legend, Figure, VisuallyHidden, caption, key, target, label and `charts`. The props `marked` and `measured` are terms of the vocabulary. The props `budget` and `measuredKey` use plain words and the terms measured and key. The keys `context` and `measured` are in the definition of key. The terms step, bar, axis, context, root, plot, number, labels and data are in the vocabulary (Owner answer, 2026-12-22, wave 2). A changed definition of label is a proposal: see [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The BarChart is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. It has no target size |
| DS-7 | The BarChart has no transition and no animation, so reduced motion (M-5) has nothing to stop |

## Fixtures

The first 3 fixtures use the unit "s". The fixture `marked` has no unit.

| Fixture | Props | Shows |
|---|---|---|
| `default` | `title: "Load time of each step against the target"`, 2 steps `{ label: "Fetch", value: 0.4 }` and `{ label: "Render", value: 1.1 }`, `target: 2`, `measured: 1.6`, `texts: { budget: "Budget of each step", measured: "Render, measured", target: "Target", measuredKey: "Measured" }` | A budget chart: 2 grey bars of the steps and a measured bar in the seal under the target. Only the measured bar has a number |
| `overTarget` | `title: "Load time over the target"`, 2 steps `{ label: "Fetch", value: 1.2 }` and `{ label: "Render", value: 2.3 }`, `target: 3`, `measured: 3.8`, `texts: { budget: "Budget of each step", measured: "Render, measured over the target", target: "Target", measuredKey: "Measured" }` | A measured value over the target. The bars keep one colour |
| `long` | `title: "Load time of each step of a long page against the target time of the page"`, 6 steps `{ label: "Step N with a long label that wraps", value: 0.3 × N }` for N from 1 to 6, `target: 7`, `measured: 6.1`, `texts: { budget: "Budget of each step of the page", measured: "Last step, measured", target: "Target time of the full page", measuredKey: "Measured time" }` | Long labels that wrap under their bars, and many bars in one width. The number sits above the target line, because the target is near the measured value |
| `marked` | `title: "Runs per day: Friday is the peak with 64 runs"`, 7 steps from `Mon` to `Sun` with the values 42, 38, 51, 47, 64, 22 and 18, `marked: 4`, `texts: { budget: "Runs of the day", marked: "peak" }` | A chart of values with no target and no Legend. The bar `Fri` has the seal and the number "64 peak" |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `one` | As `default`, with one step `{ label: "Fetch", value: 0 }` | A value of 0: a thin bar of the least height |
| `manyBars` | 13 steps with the values 1 to 13 | Only the marked bar has a number. With 12 steps, each bar has one (Q-17) |
| `numbers` | As `marked`, in a frame of 320 px | 7 numbers. No number covers another one. Only the number of `Fri` has weight 500 (Q-14) |
| `targetValue` | As `default`, `unit: "s"` | The Legend shows "Target 2 s". The header of the target column in the hidden table stays "Target" (Q-15) |
| `markedWithTarget` | As `marked`, with `target: 66`, `unit: "runs"`, `texts.target: "Limit"` and `texts.measuredKey: "Friday, the peak"` | A chart of values with a target and its Legend. The number sits above the target line |
| `surface` | The props of `default`. The story puts the chart on a ground in `color.surface` | The marks and the text on the surface ground, for the contrast test of DS-2 |

## Build notes

- The plot is a grid with one column of the same width for each step. The labels use the same columns, so each label stays under its bar.
- The `svg` of a bar has the `width` "100%" and a `height` in percent, as attributes. So a bar needs no `style` attribute, and the browser puts its edges on full pixels.
- The percent of the target line is an attribute too. The line stays 1 px.
- In forced colours mode, the bars are `CanvasText`, the marked bar takes the system colour Highlight, and the lines are `CanvasText`.
- The `div` of the table uses the clip box of VisuallyHidden with `border.width`, until the VisuallyHidden component is on `main`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-3 | Closed. Which series colours does the BarChart get, if any? | Owner answer, 2026-12-22: set D, rule C-7. The BarChart has one series, so it gets none (K-9: a chart with more than one series uses C-7). See [README.md](README.md#questions-to-the-owner) |
| Q-1 | Closed. K-9 gives the seal to the one value that matters. A BarChart has one bar for each step. Which bar gets the seal? | Owner answer, 2026-12-22: the measured bar is the one seal bar, `color.seal` (K-9, C-3, P-2). Each bar of a step is the context grey, `color.chart-context` (K-9). Q-13 adds the prop `marked` for a chart with no measured bar |
| Q-2 | Closed. Was the grey ink of K-9 under 3:1 as a mark (DS-2), and which token path does it use? | Owner answer, 2026-12-21: K-9 changes the grey to 45% of the text colour. It passes 3:1 (3.05, 3.01, 4.24 and 4.12 to 1). The path stays `color.chart-context`, which the token stream settled |
| Q-3 | To confirm. No rule gives the width of a bar or the gap between bars | Owner answer, 2026-12-22, wave 2, option B: bar 34 px, gap 21 px. K-9 replaces it, as the design guide shows: the bars share the width of the chart, with a gap of 8 px (`space.3`) |
| Q-4 | Closed. SVG text does not wrap. The `long` fixture has labels that must wrap, and WCAG 1.4.10 needs reflow at 320 px | Owner answer, 2026-12-22: option A. The label is HTML text, not SVG text, and it wraps under its bar. The chart grows by one line height of its type role (T-2) for each line: 21 px for `type.small.*`. This is an exception to the ratio of K-9 for the BarChart |
| Q-5 | Closed. No rule gives the dash and the gap of the target. The vocabulary says only "drawn dashed" | Owner answer, 2026-12-22, wave 2, option A. dash 5 px (`space.2`), gap 3 px (`space.1`) |
| Q-6 | Closed. No rule gives the type role and the colour of the label and the number | Owner answer, 2026-12-22: option A. The label and the number are Small (`type.small.*`, T-2). The label is `color.muted`, the number is `color.text` (C-1) |
| Q-7 | Closed. No rule gives the gap from a bar to its number and its label, or from the chart to its Legend | Owner answer, 2026-12-22, wave 2: bar to number and axis to labels, option A, 5 px (`space.2`). Chart to Legend: 13 px (`space.4`), in the root. K-9 puts the number directly above the marked bar |
| Q-8 | Closed. `role="img"` hides the text of each step from a screen reader. The target has no text at all | Owner answer, 2026-12-22: option B. The `svg` is `aria-hidden="true"`, with no `role="img"`. A VisuallyHidden table gives each step. Its caption is `title`, and its cells come from the props, with no fixed text |
| Q-9 | Closed. The VisuallyHidden table needs a header row. No prop names the column of the labels | Owner answer, 2026-12-22, wave 2, option A. the header row is an empty `td`, then `texts.budget` and `texts.target`. Each row also gives the target. Without a target, the table has no target column |
| Q-10 | Closed. The label is HTML text under the `svg`. No answer gives its element, or says if a screen reader reads it next to the VisuallyHidden table | Owner answer, 2026-12-22, wave 2, option A. the labels have `aria-hidden="true"`. A screen reader reads each step once, in the table |
| CT-5b | To confirm. Core stacked the steps in one bar with a scale end of 1.1 × the largest value. The spec draws one bar for each step | Owner answer, 2026-12-22, wave 2, option B. one bar for each step, the scale end at 1.25 × the largest value. `barLayout` of core replaces `stackLayout`. The design guide draws the largest value at 78% of the plot and each height as a whole percent, so `barLayout` does this in place of 1.25 × |
| CF-1 | Closed. Who formats a chart number: the page, or one function of core | Owner answer, 2026-12-22, wave 2, option B. `withUnit` of core writes each number in the format `general`, then a space and the unit |
| CF-2 | Closed. Which least height does a bar of 0 get | Owner answer, 2026-12-22, wave 2, option C. a bar has a least height of 3 px (`space.1`) |
| TK-4 | Closed. `tabular-nums` is a raw font value with no token path | Owner answer, 2026-12-22, wave 2, option B. The number uses `font-variant-numeric: tabular-nums` as a named exception to DS-3 |
| Q-11 | To confirm. BC-N1. Where does the number go, and what if the target line crosses it | Owner answer, 2026-12-22, wave 2: option A, a row of numbers above the plot. K-9 replaces it, as the design guide shows: only the marked bar has a number, directly above it. The number stays HTML text, so it keeps its size on a narrow screen. If the target line is just above the marked bar, the number sits above the line, so the line never crosses it |
| Q-12 | To confirm. BC-edge. The first and the last bar sat 10.5 px from the edge of the plot | Option A of 2026-12-22 followed the old bar gap. K-9 replaces it, as the design guide shows: the bars share the width, so the first and the last bar touch the edges of the plot |
| Q-13 | To confirm. Can any one bar be the marked bar, and is the target an option? | Built as the design guide, to confirm (K-9): yes. The prop `marked` gives the index of the step, as in the [BulletChart](BulletChart.md). `target` is an option, and the Legend shows only with it. With no `marked`, the measured bar stays the marked bar |
| Q-14 | Closed. K-9 gave a number to the marked bar only. The reader wants the number of each bar, and a site wrote it in each label | Owner answer, 2026-12-28: each bar shows its number. It is the default and needs no prop. K-9 has the rule. This replaces the part of Q-11 that gives a number to the marked bar only |
| Q-15 | Closed. The target line had no number. The reader took the number of the marked bar for the target | Owner answer, 2026-12-28: "Accept all". The key `target` of the Legend ends with the target and its unit, such as "Target 2 s". Core writes it with `withUnit` |
| Q-16 | Closed. Is the [BulletChart](BulletChart.md) the better part for a budget chart? | No. A BulletChart needs a target for each row. In a budget chart, the steps have a budget each, and 1 target is for the total. Use a BulletChart when each step has its own measured value and its own target. This follows from the 2 specs and needs no answer of the owner |
| Q-17 | Closed. With many bars, the numbers do not fit in their columns | Owner answer, 2026-12-28: "Accept all". Over 12 bars, only the marked bar has its number. The hidden table has each value |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| label (changed definition) | anatomy | The visible text of a control, of a Badge, of a key of a Legend or of a chart step. The Badge spec proposes the first part |

## A measured value in words

`texts.measured` says that the bar is measured, such as "Render, measured". So the reader does not take the measured bar for a budget. The fixtures `default` and `overTarget` show it.
