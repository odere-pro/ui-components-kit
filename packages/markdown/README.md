# @odere-pro/ui-components-kit-markdown

The Markdown reader of [ui-components-kit](https://github.com/odere-pro/ui-components-kit). It reads Markdown into a safe tree of plain data. The `Markdown` component of `@odere-pro/ui-components-kit-astro` draws the tree with the components of the design library.

## Install

```bash
npm install @odere-pro/ui-components-kit-markdown
```

## Use

```js
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';

const tree = parseMarkdown('# Guide\n\nRead [the rules](rules.md).', {
  resolve: (address) => address.replace(/\.md$/, ''),
});

console.log(tree.title, tree.headings, tree.children);
```

It reads GitHub Flavored Markdown: tables, task lists, footnotes, callouts such as `> [!NOTE]`, and front matter. A `diff` block gives its lines, and a `csv` block gives a table. A comment such as `<!-- slot: orders -->` on its own line gives a `slot`, the place of a part of the page. `tree.sections` is the list for a table of contents.

| Option | What it does |
|---|---|
| `idPrefix` | Goes before each id, so 2 texts can be on 1 page |
| `resolve(address, use)` | Changes a relative address of a link or a picture |
| `figureHosts` | The other sites that a picture can come from. With no list, a picture of another site is a link |

The tree holds no HTML. A link with an address such as `javascript:` is its text only.
