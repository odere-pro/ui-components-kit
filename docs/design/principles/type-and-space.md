---
description: "Typography and spacing principles for the design library: measure, line height, scale, spacing base and rhythm, each with a source."
tags: [principles, typography, spacing]
timestamp: 2026-12-20T21:50:00Z
---

# Type and space

Bottom line: derive type and space from one scale, limit the line length, and let the parent set the space between its children. The owner chooses the fonts and the ratio on board R-3 and in R-7.

| Principle | Source | Example in a component |
|---|---|---|
| Keep body lines between about 45 and 90 characters. | [Butterick: Line length](https://practicaltypography.com/line-length.html) | `Prose` sets `max-inline-size` from a measure token. |
| Set the measure in `ch` units, so that it scales with the font size. | [Every Layout: Axioms](https://every-layout.dev/rudiments/axioms/) | The measure of L-2: a line of body text has 672 px or less, about 65 characters. L-2 sets the measure in px, not in `ch`. |
| Set the body line height at about 1.2 to 1.45 times the font size. Text must still work when a user sets it to 1.5. | [Butterick: Line spacing](https://practicaltypography.com/line-spacing.html), [WCAG 1.4.12 Text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) | A test sets the WCAG text spacing values and checks that no text is cut off. |
| Web body text works best between about 15 and 25 px, by the font. | [Butterick: Point size](https://practicaltypography.com/point-size.html) | The Body role is 16 px (T-2). No label is smaller than the smallest step of the scale. |
| Derive the type sizes and the space sizes from one ratio, so that the steps relate. | [Every Layout: Modular scale](https://every-layout.dev/rudiments/modular-scale/) | Size tokens are the base size multiplied by the ratio to the power of the step. |
| Scale type and space smoothly between viewport widths, not in jumps at breakpoints. | [Utopia](https://utopia.fyi/) | The library uses fixed golden steps, not `clamp()` (T-2). On a phone, the Display title steps down to 42 px (T-3). |
| Use an 8 px base for space, with 4 px and 2 px half steps. | [Atlassian: Spacing](https://atlassian.design/foundations/spacing), [Carbon: Spacing](https://carbondesignsystem.com/elements/spacing/overview/) | The library uses Fibonacci steps from 3 px to 144 px (L-1), not an 8 px base. A `Button` of 34 px has a padding of 13 px (L-3). |
| Let the parent set the vertical space between its children. Do not put a margin on each child. | [Every Layout: The Stack](https://every-layout.dev/layouts/stack/) | A `Stack` layout with a `space` property, used in `Card`, `Form` and `Prose`. |
| Mark headings with space and weight. Use few levels and small steps in size. | [Butterick: Headings](https://practicaltypography.com/headings.html) | The library has 4 heading levels, with one weight and no capitals (T-2). A label sits 8 px above its heading, and a heading sits 21 px above its text (L-1). |
| Use capitals only for short labels, and always add letter spacing. | [Butterick: All caps](https://practicaltypography.com/all-caps.html) | `Kicker` and the header of `Table` use capitals with a tracking token. |
| Use tabular figures where numbers align in columns. | [Butterick: Alternate figures](https://practicaltypography.com/alternate-figures.html) | Number cells of `Table` and `Stat` set `font-variant-numeric: tabular-nums`. |
