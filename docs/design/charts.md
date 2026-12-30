---
description: "The charts of the library: the grey ink of the context, the one value in the seal, the axis, the guides and the labels."
tags: [design, charts]
timestamp: 2026-12-23T10:30:00Z
---

# Charts

Bottom line: a chart is grey ink, and the one value that matters has the seal and its number. C-7 of [colour.md](colour.md) gives the colours of a chart with more than one series.

## Charts (K-9)

- Bars and lines of context are grey ink: 45% of the text colour. The grey has 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page, 4.12:1 on the dark surface and 3.11:1 on the print paper. Each ratio is 3:1 or more.
- The one value that matters uses the seal, with its number as a label.
- A chart with more than one series gives each series its colour of C-7, in the order of C-7.
- The axis line uses the control colour. The guides use the line colour.
- A line chart is an ink line of 1 px with 1 px guides, and one dot of 8 px in the seal colour on the current value. It shows one line.
- A line chart has no axis line, because its scale does not start at 0. It has 4 guides or less, at round values.
- The first and the last time of a line chart are 5 px below its plot, in the Small role and the muted colour.
- The visible title of a line chart uses the Label role in the muted colour, 13 px above the plot. It names the unit.
- A list of bars can end with a total row: weight 500 and no bar. In a container under 440 px, its rows can be 34 px high, with the Small role and a bar of 5 px (`space.2`). Open: Q-5 and Q-6 of `specs/BarList.md`.
- A chart has a width to height ratio of 1.618 to 1. Chart bars are square.
- The bars of a BarChart share its width, with a gap of 8 px (`space.3`) between them. A label has no padding at its sides.
- A BarChart marks one value. Each bar has its number directly above it. The number of the marked bar has weight 500 and the text colour, and each other number has the muted colour. With more than 12 bars, only the marked bar has its number. The key of the target in the Legend ends with the value of the target. A target and its Legend are an option.
- Exception to the ratio: the labels of a BarChart are HTML text that wraps under its bars. Each line of a label adds one line height of its type role to the height.
- The target is a dashed line of 1 px in the text colour. The dash and the gap are open.
- The label and the number of a chart use the Small role. The label uses the muted colour, and the number uses the text colour. A number of a BarChart that is not the marked one uses the muted colour.
