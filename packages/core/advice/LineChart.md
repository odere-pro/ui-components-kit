---
description: "A line for 1 value over time, with the last value marked and its number at the end. It shows if the value goes up or down."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# LineChart

## Use it when

- The question is "Does this value go up or down?", such as the latency of the last 7 days.
- The last value is the most important one. The chart marks it and shows its number.

## Use something else when

- The reader compares steps, or needs the number of each day: use a BarChart.
- The reader checks a value against a target: use a BulletChart or a BarChart with a `target`.
- Only the value of now matters: use StatTiles.
- The reader compares named things, such as stores: use a BarList.
- The chart has 2 lines or more: draw it yourself in a Figure, with a Legend.

## Accessibility

- `title` is visible, and it is also the name of the data table that only a screen reader reads.
- That table gives each point with its `label` and its value. Give each point a `label`, also when the page does not show it.
- The keyboard skips the chart, because it has no control and no tooltip.

## Mistakes

- A `title` with no unit. The prop `unit` shows only in the hidden table, so write "Median latency, ms".
- Points in the wrong order. The chart does not sort them, and it marks the last one as the current value.
- Fewer than 2 points, or a value that is not a number. The build stops.
- Points with different times between them, such as a day and then a month. The chart puts them at equal distances.
