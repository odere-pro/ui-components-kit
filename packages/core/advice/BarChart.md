---
description: "A bar for each step or day, with 1 marked bar that has the number: the peak, or the measured value against a target."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# BarChart

## Use it when

- The reader compares the values of steps, days or stores, and 1 value matters most. Set `marked` to its index.
- The reader checks a measured value against a budget. Set `measured` and `target`.

## Use something else when

- The value changes over time and the direction matters: use a LineChart.
- Each value has its own target or its own unit: use a BulletChart.
- The reader needs each exact number: use a Table. The bars show only the number of the marked bar.

## Accessibility

- `title` is the name of the data table that only a screen reader reads. It is not visible.
- Put the chart in a Figure with a `caption`, so each reader sees what the chart says.
- The keyboard skips the chart, because it has no control.

## Mistakes

- No `marked` and no `measured`, or the 2 together. The build stops, because a BarChart marks 1 bar.
- A `target` without `texts.target` and `texts.measuredKey`. The build stops.
- A negative value. The build stops. Use a LineChart for values below 0.
- A Legend next to the chart. With a `target`, the chart shows its own Legend.
