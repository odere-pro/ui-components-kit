---
description: "The spec of the LineChart: one thin ink line over time with 1 px guides, and one seal dot with its number on the current value."
tags: [spec, component]
timestamp: 2026-12-22T12:36:00Z
---

# LineChart

Bottom line: a LineChart shows how one value changes over time. It is a thin ink line with 1 px guides, and one seal dot with its number marks the current value.

## Purpose

- The reader sees the direction of one value and its number now (K-9).
- A page uses it when the question is "Does this value go up or down?". To compare steps with a target, use the [BarChart](BarChart.md).
- The LineChart has one line. More than one line needs the series colours of C-7 and a [Legend](Legend.md). That is a later version (Q-6).
- The chart renders to one inline Scalable Vector Graphics (SVG) drawing with no client script, as the BarChart.
- Core (`packages/core`) computes each coordinate, rounded to 2 decimals. No library computes geometry itself.
- The points have an equal distance on the horizontal scale, in the order of the prop `points`.
- The line goes straight from point to point. It draws no curve, because a curve shows values that the data does not have.
- The last point is the current value, so it is the one value in the seal (K-9, C-3). Its number and `texts.current` show above or below the dot, at the end side. So colour is not the only sign (Web Content Accessibility Guidelines (WCAG) 1.4.1).
- The LineChart is not interactive. It has no tooltip. Each value is in the table for a screen reader.
- Keyboard: the LineChart is not a control. The Tab key passes over it.
- Screen reader: the `svg` has `aria-hidden="true"`. A VisuallyHidden table gives each point: its label and its value with the unit. The row header of the last point also holds `texts.current`. Its caption is `title`.
- The LineChart writes no `style` attribute and no inline event handler.
- The LineChart holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | The one wrapper element |
| title | `p` | `title` | The visible name of the value and its unit, from the prop `title` (Q-5) |
| plot | `div` | `plot` | Holds the drawing, the guide numbers and the number of the current value |
| guide numbers | `div` | `guide-numbers` | The column of the guide numbers, as wide as the longest number |
| drawing | `div` | `drawing` | Holds the `svg` and the number of the current value |
| guide | `line` | `guide` | One line of 1 px at a round value |
| guide number | `span` | `guide-number` | The value of a guide as HTML text, at the start side |
| line | `path` | `line` | The ink line through each point |
| dot | `circle` | `dot` | The seal dot on the last point |
| number | `span` | `number` | The current value and `texts.current` as HTML text, 8 px from the end side |
| number place | `div` | `number-place` | Puts the number above or below the dot and the line |
| ends | Two `span` elements in a `div` | `ends` | The label of the first point and of the last point, under the plot (Q-4) |
| data | A `table` in a `div` that VisuallyHidden hides | `data` | Each point for a screen reader |

- The texts are HTML, not SVG text. So they keep the size of their type role when the `svg` gets smaller.
- The title, the guide numbers, the number and the ends have `aria-hidden="true"`, because the table gives the same data. The caption of the table is the name of the chart.
- The number sits above the dot at the end side. If the line comes to the dot from above, the number sits below the dot. Core puts it past the highest or the lowest value of the last third of the line, so the line does not cross it.
- The guides are at round values: a step of 1, 2 or 5 times a power of 10. Core picks the smallest step with 4 guides or less, and the guides hold each value between them.
- Core keeps a free space for the number: 17% of the height on the side of the number, and 6% on the other side.
- The LineChart has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The name of the value and its unit, such as "Median latency, ms". It is the visible title and the caption of the table |
| `points` | Array of `{ label, value }`, 2 or more, required | None | The points in the order of time |
| `points[].label` | `string`, required | None | The time of the point, such as "12 December". The page formats it |
| `points[].value` | `number`, required | None | The value of the point |
| `unit` | `string`, required | None | The unit after each value in the table, such as "ms" |
| `texts` | `{ current, time, value }`, required | None | The texts of the chart |
| `texts.current` | `string`, required | None | The word after the current value, such as "today" |
| `texts.time` | `string`, required | None | The header of the first column of the table, such as "Day" |
| `texts.value` | `string`, required | None | The header of the second column of the table, such as "Latency" |

- The LineChart sends no event.
- Core stops the build with an error if `points` has less than 2 points. It does the same for a value that is not a finite number and for an empty text.
- If each value is the same, the line is flat near the middle of the plot.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | An ink line, 1 px guides and one seal dot (K-9) |
| print | The page prints | The line is ink, the guides are ink and the dot keeps the seal (C-8) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | K-9 | The line and the number of the current value |
| `color.seal` | `--ui-color-seal` | The seal | K-9, C-3 | The dot |
| `color.line` | `--ui-color-line` | The line colour | K-9, L-4 | The guides |
| `color.muted` | `--ui-color-muted` | The muted ink | K-9 | The title, the guide numbers and the ends |
| `border.width` | `--ui-border-width` | 1 px | K-9, L-4 | The width of a guide and of the line (Q-1) |
| `space.3` | `--ui-space-3` | 8 px | K-9, L-1 | The width of the dot (Q-2), the guide numbers to the guides, and the number to the dot |
| `space.4` | `--ui-space-4` | 13 px | L-1 | The title to the plot, and between the 2 ends |
| `space.2` | `--ui-space-2` | 5 px | L-1 | The plot to the ends |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text. The guide numbers and the current value have tabular figures |
| `type.small.*` | `--ui-type-small-*` | 13 px on 21 px | K-9, T-2 | The guide numbers, the current value and the ends |
| `type.label.*` | `--ui-type-label-*` | 13 px on 21 px, uppercase | T-2 | The title (Q-5) |

- The plot has a width to height ratio of 1.618 to 1 (K-9, L-2). The title and the ends are outside the plot and not in the ratio.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The `svg` has `aria-hidden="true"`. A native `table` with a `caption`, a `th` with `scope="col"` for each column and a `th` with `scope="row"` for each point gives the data (WCAG 1.1.1, 1.3.1). The number names the current value, so colour is not the only sign |
| DS-2 | The line in `color.text` on the page: 17.66 and 16.44 to 1. The seal dot on the page: 4.52 and 5.02 to 1. The seal dot on the surface: 4.17 and 4.62 to 1. Each needs 3 to 1. The muted guide numbers: 6.09 and 5.54 to 1 on the page, 5.62 and 5.10 to 1 on the surface (C-5). The guides are decoration |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms LineChart, point, guide, dot and ends |
| DS-5 | The LineChart is not a control and has no focus ring |
| DS-6 | The LineChart has no target size |
| DS-7 | The LineChart has no transition. The line does not draw itself |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ title: "Median latency, ms", unit: "ms", points: [{ label: "8 December", value: 22 }, { label: "9 December", value: 19 }, { label: "10 December", value: 24 }, { label: "11 December", value: 21 }, { label: "12 December", value: 28 }, { label: "13 December", value: 26 }, { label: "14 December", value: 34 }], texts: { current: "today", time: "Day", value: "Latency" } }` | One line with a rise |
| `down` | As `default`, with the values 34, 30, 31, 25, 24, 20 and 15 | The dot at the low end, with its number in free space |
| `sameValues` | As `default`, with the value 20 for each point | A straight line in the middle of the plot |
| `twoPoints` | `{ title: "Open orders", unit: "orders", points: [{ label: "Monday", value: 12 }, { label: "Tuesday", value: 9 }], texts: { current: "now", time: "Day", value: "Orders" } }` | The least count of points |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. K-9 asks for "a thin ink line" and gives no width. The guide draws 1.25 px | Owner answer, 2026-12-22, "Accept recommended": option A. K-9 has the rule |
| Q-2 | Closed. No rule gives the size of the dot. The guide draws 8 px | Owner answer, 2026-12-22, "Accept recommended": option A. K-9 has the rule |
| Q-3 | Closed. K-9 gives an axis line in the control colour for a chart. The guide draws a line chart with no axis line, and with 3 guides at round values | Owner answer, 2026-12-22, "Accept recommended": option A. K-9 has the rule |
| Q-4 | Closed. The guide shows no text for the time. A reader then does not see the period of the line | Owner answer, 2026-12-22, "Accept recommended": option A. K-9 has the rule |
| Q-5 | Closed. No rule gives the role of the visible title of a chart. The guide uses the Label role in `color.muted`. The BarChart has no visible title | Owner answer, 2026-12-22, "Accept recommended": option A. The title is a [Kicker](Kicker.md), so it is muted. K-9 has the rule |
| Q-6 | Closed. No rule says how a line chart shows more than one line | Owner answer, 2026-12-22, "Accept recommended": option A. K-9 has the rule |
