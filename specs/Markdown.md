---
description: "The spec of the Markdown component: it draws a Markdown text with the components of the library, and never writes the HTML of the text."
tags: [spec, component]
timestamp: 2026-12-22T14:00:00Z
---

# Markdown

Bottom line: the Markdown component reads a Markdown text and draws each part of it with a component of the library. The text can come from any repository.

## Purpose

- The page gives the text of a Markdown file in the prop `text`. The component draws the full text, with no work on the file.
- It reads GitHub Flavored Markdown: tables, task lists, footnotes, callouts and front matter. The package `@odere-pro/markdown` does the reading ([ADR 0021](../docs/adr/0021-markdown-package-with-a-safe-tree.md)).
- It cannot correct a fault of the text: a skipped heading level, a picture with no alternative text or a vague link text. An HTML table or an HTML heading shows as plain text.
- A link with no words takes its address as its name. The second code block under a heading has a number in its name.
- It is safe with a text that nobody checked. The component writes no HTML of the text. A link with an address such as `javascript:` shows as its text only.
- A comment does not show. An HTML tag does not show, and the text in it does. A tag `<br>` is a line break.
- An `<a id="…">` or a `{#id}` at the end of a heading or a paragraph is an anchor, so a link to it works.
- A picture of another site is a Link, until `figureHosts` holds the host of the site. Else the site could see who reads the page.
- A code block of any language shows as code. Mermaid text is not drawn, and code has no syntax colours. A page can give its own component for a code block.
- The component holds no fixed text. The prop `texts` gives each one.
- Screen reader: each heading, list, table and link has its native element. A Table takes its name from the heading above it. A footnote number reads as "Footnote 1".
- Keyboard: the Tab key stops at each Link, CopyButton and Table, in the order of the text.

### What draws each part

| Markdown | Component or element |
|---|---|
| Heading | `h1` to `h6` with an `id`. An `h2` has `data-section`, so a Toc can mark it |
| Paragraph, list, strong text, emphasis, deleted text, code in a line | The native element |
| Link | [Link](Link.md). A link to another site is external |
| Table | [Table](Table.md) with rich cells. The name is hidden, because the heading above shows it |
| Code block | [CopyButton](CopyButton.md) over `pre` and `code`. The heading above is its `description` |
| Picture alone in its paragraph | [Figure](Figure.md). The Markdown title is the caption |
| Picture in a line | `img` |
| Quote | `blockquote` with a line at its start (K-13) |
| Quote that starts with `[!word]` | [Callout](Callout.md) with the word of the text |
| Task | A drawn check box (K-4), and the text `done` or `open` for a screen reader |
| Footnote | A Link in `sup`, and a list at the end with a Link back for each reference |

### Astro

- The Astro component has 3 more props, because a function and a tree are not values of the core contract.
- `tree`: a tree that `parseMarkdown` gave, in place of `text`. Use it when the page needs the title or the headings, for example for a Toc.
- `resolve`: a function that changes a relative address, for example `guide.md` to a route. It gets the address and its use, `link` or `figure`.
- `components`: a component of the page for a node type, for example `{ codeBlock: Diagram }`. It gets the props `node` and `texts`, and its content in the default slot.
- With `tree`, give `resolve`, `figureHosts` and `idPrefix` to `parseMarkdown`. The build stops when the component gets one of them with a tree.

## Anatomy

| Part | Definition |
|---|---|
| root | A `div` that holds each block of the text as a direct child |
| block | A heading, a paragraph, a list, a Table, a code block, a quote, a Callout, a Figure or a divider |
| footnotes | A `section` with the name `texts.footnotes`, under a line at the end. Only when the text has a footnote |

- The component has no slot. Its content comes from the text.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `text` | `string` | None | The Markdown text. The page gives it, or a `tree` in Astro |
| `texts` | `{ copy, externalHint, table, footnotes, footnote, back, done, open }`, required | None | Each fixed text. See the table under this one |
| `part` | `string` | None | The number of the part, for a [Toc](Toc.md) with the same `part`. The behaviour `scrollspy` then marks the heading in view |
| `omitTitle` | `boolean` | `false` | Leaves out the first `h1`. Use it when the page shows the title, for example in a [DocLayout](DocLayout.md) |
| `idPrefix` | `string` | None | Goes before each id and before each link to a place in the text. Use it when 2 texts are on 1 page |
| `figureHosts` | `string[]` | None | The hosts of other sites that a picture can come from |

| Text | Use |
|---|---|
| `copy` | The 4 texts of each [CopyButton](CopyButton.md): `label`, `done`, `error` and `errorLabel` |
| `externalHint` | The new tab text of an external [Link](Link.md) |
| `table` | The name of a table with no heading above it |
| `footnotes` | The name of the list of footnotes |
| `footnote` | The word before the number of a footnote, for a screen reader |
| `back` | The Link from a footnote back to the text |
| `done`, `open` | The state of a task, for a screen reader |

- The core function `markdownProblems` refuses a missing or empty text, an empty `part` and an `idPrefix` that is not an id. The build stops with the problem.

## States

The component has no state. Each Link, CopyButton and Table in it has its own states.

## Tokens

The style reads only `--ui-*` variables. Each component in the text reads its own.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.8` | `--ui-space-8` | 89 px | L-1 | Above an `h1` and an `h2`: between sections |
| `space.7` | `--ui-space-7` | 55 px | L-1 | Above an `h3`, around a divider and above the footnotes |
| `space.6` | `--ui-space-6` | 34 px | L-1 | Above an `h4`, an `h5` and an `h6`. The start of a numbered list |
| `space.5` | `--ui-space-5` | 21 px | L-1 | Between 2 blocks, from a heading to its text, and above a heading of level 3 to 6 straight after an `h2` or `h3`. The start of a list and the check box of a numbered task |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-13 | From the line of a quote to its text. Between 2 items of a loose list |
| `space.3` | `--ui-space-3` | 8 px | L-1 | Between 2 items of a list, and between 2 blocks in an item or a quote |
| `radius.small` | `--ui-radius-small` | 5 px | L-5 | The corner of the check box of a task |
| `width.measure` | `--ui-width-measure` | 672 px | L-2, T-2 | The largest width of a paragraph, a list, a quote, a Callout and the footnotes. A Table, a code block and a Figure take the full width |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The line of a quote, a divider and the edge of a check box |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-4, K-13 | The line of a quote and the edge of a check box |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | A divider and the line above the footnotes |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2, K-4 | The text, and the fill of a checked box |
| `color.page` | `--ui-color-page` | Light `#F5F4F0`, dark `#171717` | C-1, C-2, K-4 | The check mark in a checked box |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The footnotes |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text that is not code |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400 | T-2 | The text. The size of a check box is the size of the text |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px | T-2 | The footnotes and the number of a footnote |
| `type.h2.*` | `--ui-type-h2-*` | 42 px, line height 48 px | T-2 | An `h1` in a narrow Frame, as in the DocLayout |

- The headings take the type roles of the theme, and strong text takes its weight from it (T-2).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | Native elements for each part of the text. The heading levels are the levels of the text, so the writer of the text sets the outline. The check box of a task is a drawing with a text for a screen reader, not a control, because the reader cannot change the file. The page reflows at 320 CSS px. Only a Table scrolls in its own box |
| DS-2 | `color.text` on `color.page` is 17.66:1 light and 16.44:1 dark. `color.muted` on `color.page` is 6.09:1 and 5.54:1. `color.subtle` on `color.page` is 3.35:1 and 3.46:1, over the 3:1 for a part that is not text (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms Markdown, Callout, Link, Table, CopyButton, Figure, Toc, DocLayout and slot. The vocabulary has Markdown and Callout |
| DS-5 | The root takes no focus. Each Link, CopyButton and Table shows its own ring |
| DS-6 | A Link in a line of text is an inline target. A CopyButton is 34 px high |
| DS-7 | The style has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `text`: one paragraph with a link and code, `texts` | A paragraph |
| `elements` | `text`: one of each element, `texts`, `idPrefix: "elements-"` | Each row of the table "What draws each part", but no picture |
| `omitTitle` | `text`: a title and a paragraph, `texts`, `omitTitle: true` | The text with no `h1` |
| `inPart` | `text`: 2 headings of level 2, `texts`, `part: "1"` | The headings that a Toc can mark |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. Which files must the component read? | Owner answer, 2026-12-22: "It does not matter, it can be any repository" |
| Q-2 | Closed. A cell of a Table held text only | Owner answer, 2026-12-22: a cell can hold links, code and strong text ([Table](Table.md) Q-11) |
| Q-3 | Closed. Markdown gives a table no name, and a Table needs one | Owner answer, 2026-12-22: the heading above names the table for a screen reader, and nothing more shows |
| Q-4 | Closed. No rule gave the look of a quote | Owner answer, 2026-12-22: a 1 px line at its start (K-13). Its grey is open: [Callout](Callout.md) Q-2 |
| Q-5 | Closed. L-1 named no space for a heading level | Owner answer, 2026-12-22: 89 px above an `h2`, 55 px above an `h3` and 34 px above a smaller heading (L-1). The option of 1 step less for each, 55, 34 and 21 px, is not picked |
| Q-6 | T-2 gives code 13 px. Code in a heading of 42 px then looks too small | A: code in a heading takes the size of the heading. B: 13 px in each place. The style uses A until the owner answers |
| Q-7 | K-10 gives a picture a frame and corners. A picture in a line of text is often a badge or a small icon | A: no frame and no corner in a line of text. B: the look of K-10 in each place. The style uses A until the owner answers |
| Q-8 | No rule gives the look of footnotes | A: Small, 13 px, in the muted colour. B: Body in the text colour. The style uses A until the owner answers |
| Q-9 | Closed. Strong text had weight 500 in this component only, and 700 in a Table or a Callout on its own | Owner answer, 2026-12-22: 500 in each component (T-2) |
