---
description: "A drawing with boxes, lines and words that follows the light and the dark mode."
tags: [advice, component]
timestamp: 2026-12-26T02:00:00Z
---

# Diagram

## Use it when

- A drawing with boxes and arrows explains how parts work together.
- The drawing is an SVG file with fixed colours, and the page has a dark mode.

## Use something else when

- The picture is a photo or a screen: use a Figure with `src`.
- The drawing shows numbers: use a BarChart, a BulletChart or a LineChart.

## Accessibility

- The `title` of the SVG, or its `aria-label`, tells what the drawing shows. The build stops with no name.
- `caption` is the name of the figure for a screen reader.
- Write the state of a box in words too. A colour alone does not tell it.
- Use the role `text` for words on a wash. The other text roles can have a low contrast there.

## Mistakes

- A colour of the SVG that is not in `colours`. The build stops and names the colour.
- An SVG with a `style`, a `class` or a `script`. The build stops: write each colour as an attribute of its element.
- An SVG with no `viewBox`. The build stops, because the drawing cannot take the width of the page.
- A wide drawing with small words on a phone. The words get smaller with the drawing.
