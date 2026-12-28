# @odere-pro/ui-components-kit-markdown

## 0.6.0

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.0

### Minor Changes

- 75c3cc8: The Astro package holds the facts of its components for a coding agent in `dist/facts`: when to use a component, its props, slots and events, an example, the page patterns and the theme. Each package has the licence MIT.
- e5deb89: The first release: `parseMarkdown` reads GitHub Flavored Markdown into a safe tree of plain data. `tree.sections` is the list for a Toc, and `groupSections` puts the blocks under their headings of level 2.
  
  - The tree has the title, the front matter, the headings with their ids and the footnotes.
  - It holds no HTML. A link with an address that is not safe is its text only.

### Patch Changes

- 75c3cc8: Each package has its changelog, so an upgrade can read the changes with no network. The theme example of the facts passes the contrast of each pair.
