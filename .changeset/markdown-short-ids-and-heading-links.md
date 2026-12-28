---
'@odere-pro/ui-components-kit-markdown': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

The Markdown is easier to read:

- `texts.headingLink`, such as "Link to {heading}", puts a Link with the sign `#` after each heading of level 2 and 3. Without it, no heading has the link.
- Code in a line has the font and the size of its text, in italics, with the colour `color.code.option`. A code block does not change.
- The `code` element of a block has the class `language-<name>`, so a highlighter of the app can colour it.
- A short ID or file name of 24 characters or less, such as `R-M10`, stays on 1 line. So does a cell of a table with 32 characters or less.
- The focus ring of a root is around its title, also when the title is in a `header`.

`parseMarkdown` gives a short ID its own `text` node with `unbroken: true`. The markdown package has the new function `languageClass`.
