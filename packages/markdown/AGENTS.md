---
description: "Guide for the Markdown package: the safe tree, the rules for addresses and HTML, the files and the commands."
tags: [markdown, agents]
timestamp: 2026-12-22T14:00:00Z
---

# @odere-pro/ui-components-kit-markdown

**Bottom line:** this package reads a Markdown text into a tree of plain data. The Markdown component of each library draws the tree with the components of the design system. The tree never holds HTML.

## Why

- `core` and each library package have no dependency outside the workspace. The parser is a dependency, so it has its own package. ADR 0021 holds the decision.
- Each library draws the same tree, so 1 set of tests checks the reading for all of them.

## How

`parseMarkdown(text, options)` gives a `MarkdownTree`. `src/types.ts` holds each node type.

| Part of the text | What the tree holds |
|---|---|
| Front matter | `frontMatter`, the text between the 2 lines. The package does not read the YAML |
| The first heading of level 1 | `title` |
| Headings | `headings`, with a unique id for each. `idPrefix` goes before each id |
| Headings of level 2 at the top level of the text | `sections`, the items of a Toc. `groupSections(nodes)` puts the blocks under them |
| Each heading, anchor and footnote | `ids`, so a component can see that 2 texts share an id |
| A table | Its name is the nearest heading above. A column with right alignment is a number column |
| `> [!word] Title` | A `callout` with 1 of 5 icons. Any word is correct, and an unknown word gets the icon `info`. A title with a link, an anchor or a footnote goes to the text, because the label holds words only |
| A code block | Its `place` is the nearest heading above, with a number from the second block on. `languageClass(language)` gives the class of its `code` element, such as `language-bash`, or nothing when the name has another character than a letter, a digit, `+`, `#`, `-` or `_` |
| A short ID or file name, such as `R-M10` or `write-a-spec.md` | A `text` with `unbroken: true`, so a component keeps it on 1 line. `SHORT_ID_LIMIT` is 24 characters. A part of a path, a date, code and an address are not a short ID |
| A code block with the language `diff` | A `diff` with its lines: `same`, `added` or `removed`. The file names and the `@@` lines of git are `same` |
| A code block with the language `csv` | A `dataTable` with the text. The package does not check the CSV. The component does |
| A link with no words | Its address is its name, also as the `alt` of a picture in it |
| `<img alt="x">` | The text `x` |
| A picture alone in its paragraph | A `figure`. Its caption is the Markdown title |
| A footnote | `notes`, in the order of the text, with an id for each way back |
| A comment `<!-- slot: name -->` alone in its block | A `slot` with the name, for a part of the page. The tree has nothing else from the comment |
| Another comment, `script` or `style` | Nothing |
| `<a id="x">`, or `{#x}` at the end of a heading or a paragraph | An `anchor`, or the id of the heading. The first use of an id wins |
| Another HTML tag | The text in the tag. `<br>` is a line break |
| A word such as `<your-name>` | The word, because it is not an HTML tag |

### Safe with a text that nobody checked

- A link keeps its address only with `http`, `https`, `mailto` or a relative address. Any other link is its text.
- The URL parser reads each address, so a tab, `//host` or `\\host` cannot hide a protocol.
- A picture of another site can tell that site who reads the page. So it is a link, until `figureHosts` holds the host.
- `resolve(address, use)` changes a relative address, for example `guide.md` to a route. It does not get an address of the same page, such as `#use`. The package checks its result again.
- Below 60 levels, the tree holds only the words of the text. So a hostile text cannot overflow the stack.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/ui-components-kit-markdown run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/ui-components-kit-markdown run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/ui-components-kit-markdown run test` | Runs the tests with Vitest and the coverage limit |

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports, the 4 dependencies and `publishConfig` |
| `src/index.ts` | The public API: `parseMarkdown`, `groupSections` and the types |
| `src/types.ts` | The node types and the options |
| `src/parse.ts` | The reader of the blocks |
| `src/inline.ts` | The reader of the text inside a block |
| `src/address.ts` | The rule for the address of a link and a picture |
| `src/callout.ts` | The word, the title and the icon of a callout |
| `src/short-id.ts` | The split of a text at each short ID and short file name |
| `src/language.ts` | The class of the language of a code block |
| `src/diff.ts` | The reader of a `diff` block |
| `src/sections.ts` | The groups under the headings of level 2 |
| `src/html.ts` | What stays of HTML |
| `src/front-matter.ts` | The split of the front matter |
| `src/walk.ts` | The link definitions, the footnotes and the limit of the depth |
| `src/index.test.ts`, `src/blocks.test.ts`, `src/safe.test.ts` | The tests of the elements, of the `diff` and `csv` blocks and the sections, and of the safety rules |
| `src/short-id.test.ts` | The tests of the short IDs, of their limit and of the class of a language |
| `TODO.md` | The open items of the package |

## Rules

- A new dependency outside the workspace needs an open licence, a change of ADR 0021 and a row in `scripts/packages.test.mjs`.
- The tree holds data only. Do not add an HTML string to it.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
