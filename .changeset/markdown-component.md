---
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
---

Draw Markdown files with the components of the library.

- New components: Markdown and Callout.
- Table: the slot `rowsContent` takes cells with links and code, and `captionHidden` hides the caption from the eye only.
- Link: the slot `labelContent` takes a label with code or strong text.
- Strong text has weight 500 in each component, not 700.
- The Markdown component draws a heading of level 2 as a Section, a `csv` block as a DataTable and a `diff` block with the look of the InlineDiff.
- Markdown: the prop `level` sets the level of the title, 1 or 2. 2 texts on 1 page do not share an id.
- Section: the slot `titleContent` takes a title with code or a Link. A link to a Section or a Part moves the focus to it.
- The scroll spy marks the Section in view of a Markdown text. A heading in a Section or a footnote marks the Section before it.
