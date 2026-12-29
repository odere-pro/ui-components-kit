---
description: "A row for each measure, with a bar for the value now and a dashed line for its own target. The rows can have different units."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# BulletChart

## Use it when

- The question is "Is each value inside its own target?", such as page weight and requests against their budgets.
- The measures have different units. Each row has its own scale and its own `unit`.

## Use something else when

- The bars share 1 unit and the reader compares them: use a BarChart.
- The rows have 1 unit, and the question is how much of each limit is used: use a BarList.
- The value changes over time: use a LineChart.
- 1 task goes from start to end: use a ProgressBar.
- The numbers have no target: use StatTiles.

## Accessibility

- `title` is the name of the data table that only a screen reader reads. It is not visible.
- Put the chart in a Figure with a `caption`, so each reader sees what the chart says.
- `texts.marked` says in words why the marked row matters, so the colour is not the only sign.

## Mistakes

- `marked` without `texts.marked`. The build stops.
- A comparison of 2 bar lengths. The scales are different, so compare each bar only with its own target.
- A value over the target with no sign. The bar does not change its colour, so set `marked` on that row.
- A Legend next to the chart. The chart shows its own Legend.
