---
'@odere-pro/ui-components-kit-markdown': minor
---

The first release: `parseMarkdown` reads GitHub Flavored Markdown into a safe tree of plain data. `tree.sections` is the list for a Toc, and `groupSections` puts the blocks under their headings of level 2.

- The tree has the title, the front matter, the headings with their ids and the footnotes.
- It holds no HTML. A link with an address that is not safe is its text only.
