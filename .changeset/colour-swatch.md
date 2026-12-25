---
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
---

The ChangePreview and the InlineDiff show the colour next to its code.

- A line that holds a hex value, `rgb()`, `hsl()` or `oklch()` has a small square with that colour before the value. A colour with alpha shows a check pattern.
- `colourValues.splitColours` of core finds the colour values of a line, for any framework. An issue number, a link or an id is not a colour.
- Accept and Reject of a part are 5 px apart, as in the design guide.
