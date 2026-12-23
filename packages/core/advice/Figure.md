---
description: "A picture, a drawing or a chart in a page, with a caption under it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Figure

## Use it when

- A picture or a diagram explains the text.
- A BarChart, a BulletChart or a LineChart needs a visible caption. Put the chart in the slot.

## Use something else when

- The page shows 2 to 6 numbers: use StatTiles.
- The picture is in a Markdown file: use a Markdown. It draws the Figure.

## Slots

- `default`: a chart or an inline SVG. It shows only when `src` has no value.

## Accessibility

- `alt` tells what the picture shows. For a decorative picture, give an empty text.
- `caption` is the name of the figure for a screen reader.
- A drawing in the slot gives its own name: the `title` of a chart, or an `aria-label` on an SVG.

## Mistakes

- `src` with no `alt`. The build stops.
- `src` together with a drawing in the slot. The drawing does not show.
- `alt` and `caption` with the same words. A screen reader reads them 2 times.
- `width` or `loading` for the picture. It goes to the `figure` element, not to the `img`.
