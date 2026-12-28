---
description: "The research record of the product and design system references on board R-2: data display, table density and the dark inverse."
tags: [references, products, research]
timestamp: 2026-12-20T21:40:00Z
---

# Products

Bottom line: the owner liked 9 of 10 specimens on board R-2. The rules that came from them are in [../design/components.md](../design/components.md) and [../design/colour.md](../design/colour.md). This file records the references.

Each specimen was drawn in the palette of the owner. The reference column names the product or the guide that gave the idea. The verdicts and the dates are in [taste.md](taste.md).

## Data display

| Pattern | Reference | What the library takes from it |
|---|---|---|
| Grey context, one seal | [Datawrapper colour guide](https://www.datawrapper.de/blog/colors-for-data-vis-style-guides) | All marks are grey ink. Only the value that matters gets the seal colour, with a label next to it |
| Hairline line chart | [Observable Plot](https://observablehq.com/plot/marks/line) | A thin ink line, 1 px guides, monospace ticks and one dot in the seal colour on the current value |
| Stat row on the column grid | [Swiss Grid, Poster House](https://swissgrid.posterhouse.org) | Large tabular figures, small uppercase monospace labels and 1 px lines between the columns. A square in the seal colour marks the stat to act on |

## Density

Board R-2 showed rows of 28, 40 and 56 px from the [Carbon data table](https://carbondesignsystem.com/components/data-table/usage/) and [Primer DataTable](https://primer.style/components/data-table). The owner liked all 3. On 2026-12-21 the owner chose the Fibonacci heights 34 px and 55 px in their place, so that the rows follow the golden-ratio rule.

## Dark inverse

The owner liked all 3 dark palettes. On board R-4 the owner chose the reference tones with a new seal.

| Palette | Page | Text | Seal | Contrast of the seal |
|---|---|---|---|---|
| Ink stone | `#0D0D0D` | `#F5F4F0` | `#E2583D` | 5.27:1 |
| Reference tones | `#171717`, side column `#111111`, panel `#1F1F1F` | `#F5F5F5` | `#E2583D` | 4.86:1 |
| Palette picker, dark | `#131414`, card `#1A1B1B` | `#ECEBE6` | `#E2583D` | 5.01:1 |

## Avoid

| Pattern | Reference | Reason |
|---|---|---|
| A sparkline inside a sentence, with a side note in the margin | [Tufte CSS](https://edwardtufte.github.io/tufte-css/) | The owner disliked it on board R-2. The owner gave no reason |
| A summary of the errors that only names the fields | Look C-4 B of 2026-12-27 | Not picked. The user reads the cause only at each field |
| A small square for "some chosen" | Look C-5 B of 2026-12-27 | Not picked. Most people know the dash |
| A mark in the field and a grey value for a value of an agent | Look C-6 B of 2026-12-27 | Not picked. A group of boxes has no place in the field for the mark |
| The old value and a button to undo under a field of an agent | Look C-6 C of 2026-12-27 | Not picked. The line at the field stays quiet |
