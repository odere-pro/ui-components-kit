---
description: "A bar for each step or day in its order, with a number on each bar. 1 bar is marked: the peak, or the measured value against a target. No bar is a link."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# BarChart

## Use it when

- The reader compares the values of steps or days, and 1 value matters most, such as the day with the most orders. Set `marked` to its index.
- The reader checks a measured value against a budget. Set `measured` and `target`.

## Use something else when

- The value changes over time and the direction matters: use a LineChart.
- Each value has its own target or its own unit: use a BulletChart.
- Each thing has 2 or more exact numbers: use a Table.
- The bars are named things, such as stores, have long names or lead to a page, or more than 12 bars each need a number: use a BarList.
- The reader needs the main numbers and no bars: use StatTiles.
- The rows come from a data file, and the reader needs each cell: use a DataTable.

## Accessibility

- `title` is the name of the data table that only a screen reader reads. It is not visible.
- Put the chart in a Figure with a `caption`, so each reader sees what the chart says.
- The keyboard skips the chart, because it has no control.

## Mistakes

- No `marked` and no `measured`, or the 2 together. The build stops, because a BarChart marks 1 bar.
- A `target` without `texts.target` and `texts.measuredKey`. The build stops.
- A negative value. The build stops. Use a LineChart for values below 0.
- A Legend next to the chart. With a `target`, the chart shows its own Legend.
- The number of the target in `texts.target`. The Legend adds the number and the unit, such as "Target 2 s".
