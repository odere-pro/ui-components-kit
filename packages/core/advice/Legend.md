---
description: "The names of the colours and lines of a chart that you draw yourself. The charts of this library need no Legend from you."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Legend

## Use it when

- The page draws its own chart with more than 1 series, a measured value or a target.
- A chart of your own has 2 lines or more, such as the orders of this year and of last year.

## Use something else when

- The chart is a BulletChart, or a BarChart with a `target`: it shows its own Legend.
- The chart is a LineChart: it has 1 line, and its title names it.
- The words tell a state, such as pass or fail: use a Badge.
- The chart needs words under it: put the chart and its Legend in a Figure.

## Needs

- A chart that uses the same colours: `--ui-color-series-1` for `s1`, up to `--ui-color-series-6` for `s6`.
- `--ui-color-chart-context` is the colour of `context`, and `--ui-color-seal` is the colour of `measured`.
- A dashed line in the chart for `target`.

## Accessibility

- The marks are hidden from a screen reader. It reads a list of the labels.
- The Legend does not describe the data. Give the chart a text or a table with the values.

## Mistakes

- 2 items with the same `label`, an empty `label` or an empty list. The build stops.
- A second Legend for a BulletChart or a BarChart with a `target`. The reader sees the keys 2 times.
- `measured` for a normal series. It has the seal colour, which marks the 1 value that matters.
