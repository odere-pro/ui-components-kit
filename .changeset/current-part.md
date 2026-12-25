---
'@odere-pro/ui-components-kit-astro': patch
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
---

The navigation shows the current part more clearly.

- PartNav: the link of the current part and its number have the text colour. The other parts stay muted, and the line stays.
- `scrollspy`: after a jump to a short part or section, it marks the target and not the one after it. The next scroll takes over again.
- `scrollspy`: a Part inside another Part, such as an example, does not become the current part.
- `scrollspy`: at the end of the page, it marks the last part and its last section, also when they are short.
