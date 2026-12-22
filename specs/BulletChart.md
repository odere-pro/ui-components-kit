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
- The chart renders to one inline SVG with no client script, in each of the 3 libraries.
- The rows show in the order of the prop `rows`. The chart gets taller by one row for each row.
- Core (`packages/core`) computes every coordinate of the chart, rounded to 2 decimals. No library computes geometry itself.
- The behaviour `charts` of core computes the scale of each row. The scale runs from 0 to 1.25 × the larger of the value and the target.
- So the bar and the target of each row always fit, with free space after them.
- The bar length is the value ÷ the end of the scale, as a part of the bar column. The target sits at the target ÷ the end of the scale.
- A bar has a least length of 1 unit of the drawing. So a value of 0 still shows a thin bar.
- The number of each row is the value in the format `general` of the behaviour `charts`, then a space and the unit. Example: "340 KB".
- `general` keeps 6 significant digits and drops the zeros at the end.
- The colour of a bar does not change when the value passes its target. The reader compares the end of the bar with the target.
- The BulletChart draws its own Legend with 2 keys: `done` with the text `texts.valueKey`, and `target` with the text `texts.targetKey`. Do not add a second Legend.
- The BulletChart writes no `style` attribute and no inline event handler.
- Keyboard: the BulletChart is not a control. The Tab key passes over it.
- Screen reader: it reads `title` as the name of the chart, then the text alternative of each row. Q-10 gives how.
- The text alternative of a row reads the label, the value with its unit, and the target with its unit.

## Anatomy

| Part | Definition |
|---|---|
| row | One line of the chart: a label, a bar, a target and a number. See [Proposed terms](#proposed-terms) |
| label | The name of the row, from `rows[].label`, at the start of the row |
| bar | The square bar of the value. See [Proposed terms](#proposed-terms) |
| axis | The base line at 0 of the scale of the row (Q-3 is closed: option C, no track). See [Proposed terms](#proposed-terms) |
| target | The goal value of the row, drawn dashed across the bar |
| number | The value and the unit as text, after the end of the scale |
| Legend | The 2 keys under the chart: `done` for the bar, `target` for the target |

- The BulletChart has no slot. Each text comes from a prop.
- Each bar is square (L-5, K-9). It has no corner radius.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The accessible name of the chart. It is not visible. A Figure gives the visible caption |
| `rows` | Array of `{ label, value, target, unit }`, required | None | One row for each bullet bar |
| `rows[].label` | `string`, required | None | The name of the row |
| `rows[].value` | `number`, required | None | The value now. It sets the length of the bar |
| `rows[].target` | `number`, required | None | The goal value. It sets the place of the target |
| `rows[].unit` | `string`, required | None | The unit after each number, for example "lines" or "min" |
| `texts` | `{ scale, value, valueKey, targetKey }`, required | None | The texts of the chart. The component holds no fixed text |
| `texts.scale` | `string`, required | None | The words before the end of the scale in the text alternative of the row, for example "Scale 0 to". Q-10 gives where the text alternative goes |
| `texts.value` | `string`, required | None | The words before the number in the text alternative of the row, for example "Value now" |
| `texts.valueKey` | `string`, required | None | The text of the key `done` in the Legend |
| `texts.targetKey` | `string`, required | None | The text of the key `target` in the Legend |

- No prop is renamed. `target` and key are terms of the vocabulary. `title`, `rows`, `value`, `unit` and `texts` are plain words.
- `label` here names the text of a chart row, not of a control. The definition of the term needs a change: see [Proposed terms](#proposed-terms).
- The component joins `texts.value` and the number with a space. It adds no colon and holds no fixed text.
- The import source gives no text for the target in the text alternative. See Q-10.

## States

The BulletChart has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state.

- The BulletChart draws no SVG `title` element. The import source puts one on the track and on the bar, but a browser shows it only as a tip under the pointer. The text alternative stays open: see Q-10.

## Tokens

The component style reads only `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour, in each mode | K-9 (owner answer, 2026-12-21) | Each bar that is not the one value. Q-2 is closed. See [Proposed terms](#proposed-terms) |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | C-3, K-9, P-2 | The bar of the one value, only if Q-1 gives option B. Never for text (C-3) |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-9 | The axis line (Q-3 is closed: option C). The target, if Q-7 gives option B |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4, K-9 | The guides (Q-3 is closed: option C). Decoration only |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The target, if Q-7 gives option A. The text of Q-8 |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The text of Q-8 |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-9 | The axis line and the guides. The target if Q-7 gives 1 px |
| `focus.width` | `--ui-focus-width` | 2 px | L-4 | The target, only if Q-7 gives 2 px |
| None | None | Square, no radius | L-5, K-9 | The corners of each bar |
| `size.row.compact` or `size.row.comfortable` | `--ui-size-row-compact` or `--ui-size-row-comfortable` | 34 px or 55 px | K-7 | The height of a row: see Q-4 |
| `space.4` or `space.5` | `--ui-space-4` or `--ui-space-5` | 13 px or 21 px | K-7, L-1 | The gap from the label column to the bars: P of the row size of Q-4 |
| No path: Q-6 | None | No rule | K-9 | The thickness of the bar and the length of the target |
| No path: Q-11 | None | No rule | L-1, L-3 | The gap from the end of the scale to the number, and from the chart to its Legend |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the chart. No monospace |
| None | `font-variant-numeric: tabular-nums` | Tabular figures | T-1, K-7 | Each number, so the digits line up |
| `type.small.*` or `type.body.*` | `--ui-type-small-*` or `--ui-type-body-*` | Small: 13 px, line height 21 px, weight 400. Body: 16 px, line height 26 px, weight 400 | T-2, K-7 | The label and the number: see Q-8 |

- The chart has a width to height ratio of 1.618 to 1 (K-9, L-2). A BulletChart gets taller with each row: see Q-5.
- The chart uses no agent state colour. SQ-3 is closed (owner answer, 2026-12-22): C-7 gives the 6 series colours. Each row of the BulletChart is one value against its target, not a series. So the chart uses no series colour of C-7 (K-9).
- The import source fills the bar and the key `done` with a "done" colour. In this library `color.agent.done` is an agent state (C-4), so the spec does not use it.
- The key `done` of the Legend has the colour of the bar. The Legend spec gives the look of each key.
- The BulletChart has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One inline `svg` with `role="img"` and the accessible name from `title`. Each row has a text alternative: label, value with unit, target with unit. The import source gives the target no text, and `role="img"` hides the text of each row: see Q-10. Colour is never the only sign: the bar is a filled shape, the target is dashed. The one value of K-9 also shows its number. The mark of each Legend key is `aria-hidden="true"`, and a screen reader reads the label of the key ([Legend](Legend.md)). Not in the tab order |
| DS-2 | Each bar and the target are marks: 3:1 against `color.page` and `color.surface` in each mode. Grey ink at 45% (`color.chart-context` on `color.page` and on `color.surface`, K-9) passes: 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page and 4.12:1 on the dark surface (owner answer, 2026-12-21, WCAG 1.4.11). `color.seal` on `color.page` and on `color.surface` passes (C-5: 4.52, 4.17, 5.02 and 4.62 to 1). A target in `color.text` on `color.page` passes (17.66 and 16.44 to 1). A target in `color.subtle` on `color.page` and on `color.surface` passes (L-4: 3.35, 3.46, 3.09 and 3.19 to 1). The label and the number need 4.5:1: `color.text` and `color.muted` on `color.page` and on `color.surface` pass (C-5). The chart has no track (Q-3 is closed: option C). In the light mode the 45% context bar fails 3:1 on both track options: 2.64 and 2.59 to 1 on `color.fill.quiet`, and 2.82 to 1 on a surface track |
| DS-3 | The style uses only the variables of the section "Tokens". The 45% grey ink uses `--ui-color-chart-context` (K-9). Do not write a raw value for the bar thickness until Q-6 gives a path |
| DS-4 | The spec uses the terms BulletChart, Legend, Figure, key, target, label, `done`, `charts` and fixture. The terms row, bar, axis and context are proposals, and label needs a changed definition. See [Proposed terms](#proposed-terms) |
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

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-3 | Closed. Which series colours does the BulletChart get, if any? | Owner answer, 2026-12-22: set D, rule C-7. Each row is one value against its target, not a series, so the BulletChart gets none (K-9). See [README.md](README.md#questions-to-the-owner) |
| Q-1 | K-9 gives the seal to the one value that matters. A BulletChart has one bar for each row. Which bar gets the seal? | A: none. Each bar is grey ink at 45% (K-9 context). B: the one row that a new prop marks gets the seal bar and its number (K-9, C-3, P-2). The prop needs a vocabulary term first |
| Q-2 | Closed. Was the grey ink of K-9 under 3:1 as a mark (DS-2), and which token path does it use? | Owner answer, 2026-12-21: K-9 changes the grey to 45% of the text colour. It passes 3:1 (3.05, 3.01, 4.24 and 4.12 to 1). The path stays `color.chart-context`, which the token stream settled |
| Q-3 | Closed. The import source draws a track for the scale of each row. No rule gives a track | Closed, 2026-12-22: option C, no track. An axis line at 0 in `color.subtle` and guides in `color.line` (K-9). Reason: DS-2 shows that both track options fail 3:1 for the 45% context bar in the light mode: 2.64 and 2.59 to 1 on the quiet fill of option A, and 2.82 to 1 on the surface track of option B |
| Q-4 | No rule gives the height of a row of a chart | A: the compact row of K-7, 34 px, gap 13 px. B: the comfortable row of K-7, 55 px, gap 21 px |
| Q-5 | K-9 gives a ratio of 1.618 to 1. The BulletChart gets taller with each row | A: the ratio does not apply. The height is the row count × the row height of Q-4. B: keep the ratio. The rows share the height |
| Q-6 | No rule gives the thickness of the bar or the length of the target | A: bar 8 px (`space.3`), target 21 px (`space.5`). B: bar 13 px (`space.4`), target 21 px. Both from L-1 |
| Q-7 | No rule gives the look of the target. The vocabulary says only "drawn dashed" | Colour: A `color.text` (C-1), or B `color.subtle` (L-4, as the axis of K-9). Width: 1 px (L-4, K-9 guides) or 2 px (L-4 focus width). Dash and gap: 5 and 3 px, or 8 and 5 px (L-1) |
| Q-8 | No rule gives the type role and the colour of the label and the number | A: Small (T-2), label in `color.muted` (C-1 "labels"), number in `color.text`. B: Body as the text of K-7, label in `color.text`, number in `color.muted` |
| Q-9 | SVG text does not wrap. The `long` fixture has labels that must wrap, and WCAG 1.4.10 needs reflow at 320 px | A: the label wraps, and the row grows by one line height of its role (T-2). B: the label sits on its own line above its bar, 8 px over it (L-1), and the bar column gets the full width |
| Q-10 | `role="img"` hides the text of each row from a screen reader. The target has no text at all | A: the `aria-label` of the `svg` holds the title and the text of each row. `texts.targetKey` names the target. B: the `svg` is `aria-hidden="true"`, and a VisuallyHidden table gives each row |
| Q-11 | No rule gives the gap from the end of the scale to the number, or from the chart to its Legend | Number: A 5 px (`space.2`, 2 steps in) or B 8 px (`space.3`, 1 step in, L-3). Legend: A 8 px (`space.3`) or B 13 px (`space.4`), as K-6 "Label, title, text" and "Between blocks" |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| row | anatomy | One line of a BulletChart: a label, a bar, a target and a number |
| bar | anatomy | The square mark of a value in a BulletChart or a BarChart. Its length gives the value |
| axis | anatomy | The base line at 0 of the scale of a BarChart or of one row of a BulletChart. The BarChart spec also proposes it |
| context | token-role | Grey ink at 45% of the text colour, for the bars and lines of a chart that are not the one value (K-9): `color.chart-context` |
| label (changed definition) | anatomy | The visible text of a control, of a Badge or of a chart row. The Badge spec proposes the first part |
