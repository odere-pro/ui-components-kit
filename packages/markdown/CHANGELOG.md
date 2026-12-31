# @odere-pro/ui-components-kit-markdown

## 1.1.0

### Minor Changes

- bedf3bc: A Markdown text can hold live parts of the page. A comment such as `<!-- slot: orders -->` on its own line gives the place, and the page gives the part for that name: a named slot in Astro, `slotContent(name)` in Svelte and React. A name with no part shows nothing.

## 1.0.0

### Minor Changes

- 014a78b: The Markdown is easier to read:
  
  - `texts.headingLink`, such as "Link to {heading}", puts a Link with the sign `#` after each heading of level 2 and 3. Without it, no heading has the link.
  - Code in a line has the font and the size of its text, in italics, with the colour `color.code.option`. A code block does not change.
  - The `code` element of a block has the class `language-<name>`, so a highlighter of the app can colour it.
  - A short ID or file name of 24 characters or less, such as `R-M10`, stays on 1 line. So does a cell of a table with 32 characters or less.
  - The focus ring of a root is around its title, also when the title is in a `header`.
  
  `parseMarkdown` gives a short ID its own `text` node with `unbroken: true`. The markdown package has the new function `languageClass`.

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
