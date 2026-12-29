---
description: "A picture, a drawing or a chart with a caption under it. A diagram with small text can open in a window of the full screen."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Figure

## Use it when

- A picture or a diagram explains the text, such as the way of an order through the stock.
- A BarChart, a BulletChart or a LineChart needs a visible caption. Put the chart in the slot.
- A diagram has small text. Set `openLabel` and `closeLabel`, so the user can open it in a window of the full screen.
- A diagram is not readable on a phone. Set `wide`: it keeps a width of 864 px and scrolls to the side in its own box.

## Use something else when

- The page shows 2 to 6 numbers: use StatTiles.
- The picture is in a Markdown file: use a Markdown. It draws the Figure.
- The colours of your own chart need names: add a Legend to the chart.

## Slots

- `default`: a chart or an inline SVG. It shows only when `src` has no value.

## Accessibility

- `alt` tells what the picture shows. For a decorative picture, give an empty text.
- `caption` is the name of the figure for a screen reader.
- A drawing in the slot gives its own name: the `title` of a chart, or an `aria-label` on an SVG.
- `caption` also names the window of `openLabel` and the scroll box of `wide`, so both need it.
- A drawing with links to parts of the page is hard to use for a person who cannot see it. Put a List or a Table under it, with 1 Link for each box.

## Mistakes

- `src` with no `alt`. The build stops.
- `openLabel` with no `caption` or no `closeLabel`, or `wide` with no `caption`. The build stops.
- `openLabel` alone for a phone. The window is as narrow as the phone, so set `wide` too.
- `src` together with a drawing in the slot. The drawing does not show.
- `alt` and `caption` with the same words. A screen reader reads them 2 times.
- `width` or `loading` for the picture. It goes to the `figure` element, not to the `img`.
