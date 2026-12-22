---
'@odere-pro/astro': minor
'@odere-pro/core': minor
'@odere-pro/css': minor
---

Draw Markdown files with the components of the library.

- New components: Markdown and Callout.
- Table: the slot `rowsContent` takes cells with links and code, and `captionHidden` hides the caption from the eye only.
- Link: the slot `labelContent` takes a label with code or strong text.
- Strong text has weight 500 in each component, not 700.
- The scroll spy marks the heading in view of a Markdown text that has a `part`.
