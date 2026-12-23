---
description: "Typography and spacing principles with a source and a check: line length, line height, scale, spacing base, headings and figures."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Type and space

Bottom line: derive type and space from one scale, limit the line length, and let the parent set the space between its children. If a project has its own scale, that scale wins over the numbers here.

| ID | Principle | Source | How to check |
|---|---|---|---|
| TYP-01 | Keep body lines between about 45 and 90 characters. | [Butterick: Line length](https://practicaltypography.com/line-length.html) | Count the characters of 3 full lines of body text at the widest window. |
| TYP-02 | Set the measure in `ch` units, so that it scales with the font size. | [Every Layout: Axioms](https://every-layout.dev/rudiments/axioms/) | The text column has a `max-inline-size` such as `65ch`. |
| TYP-03 | Set the body line height at about 1.2 to 1.45 times the font size. Text must still work when a user sets it to 1.5. | [Butterick: Line spacing](https://practicaltypography.com/line-spacing.html), [WCAG 1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) | Set the line height to 1.5 in the browser tools. No text is cut off or hidden. |
| TYP-04 | Web body text works best between about 15 and 25 px, by the font. | [Butterick: Point size](https://practicaltypography.com/point-size.html) | Read the computed size of the body text. |
| TYP-05 | Derive the type sizes and the space sizes from one ratio, so that the steps relate. | [Every Layout: Modular scale](https://every-layout.dev/rudiments/modular-scale/) | List each font size and each space value on the screen. A value that occurs one time and is on no scale is a finding. |
| TYP-06 | Scale type and space smoothly between viewport widths, not in jumps at breakpoints. | [Utopia](https://utopia.fyi/) | Make the window slowly smaller. The title and the margins change with it, for example through `clamp()`. |
| TYP-07 | Use an 8 px base for space, with 4 px and 2 px half steps. | [Atlassian: Spacing](https://atlassian.design/foundations/spacing), [Carbon: Spacing](https://carbondesignsystem.com/elements/spacing/overview/) | Each padding and gap is on the scale of the project. On an 8 px base, a value such as 13 px is a finding. |
| TYP-08 | Let the parent set the vertical space between its children. Do not put a margin on each child. | [Every Layout: The Stack](https://every-layout.dev/layouts/stack/) | The parent has `gap`, and the children have no outer margin. |
| TYP-09 | Mark headings with space and weight. Use few levels and small steps in size. | [Butterick: Headings](https://practicaltypography.com/headings.html) | Count the heading levels on one screen. Compare the size of each level with the next one. |
| TYP-10 | Use capitals only for short labels, and always add letter spacing. | [Butterick: All caps](https://practicaltypography.com/all-caps.html) | Search the styles for `text-transform: uppercase`. The text is shorter than one line and has `letter-spacing`. |
| TYP-11 | Use tabular figures where numbers align in columns. | [Butterick: Alternate figures](https://practicaltypography.com/alternate-figures.html) | A column of numbers aligns to the end and has `font-variant-numeric: tabular-nums`. |
