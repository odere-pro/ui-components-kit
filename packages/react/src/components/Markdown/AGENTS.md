---
description: 'The folder of the Markdown for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Markdown

**Bottom line:** The full text of a Markdown file, drawn with the parts of this library: headings, lists, tables, code, notes and pictures. It writes no HTML of the text.

## Why

All files of the Markdown are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Markdown.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Markdown.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Markdown): the same part, with the same files

## How

| File | Role |
|---|---|
| `Markdown.test.ts` | The tests of the HTML that it renders |
| `Markdown.tsx` | The component. An app gets this file |
| `example/Markdown.tsx` | The example: the code to copy for a first use |
| `example/MarkdownExample.stories.ts` | Shows the example in Storybook |
| `mapping.test.ts` | A test |
| `stories/Markdown.stories.ts` | The states in Storybook, each with its check |
| `stories/MarkdownAsPage.tsx` | Used by the stories only |
| `stories/MarkdownCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownInAPage.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownOwn.tsx` | Used by the stories only |
| `stories/MarkdownSlot.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownSlot.tsx` | Used by the stories only |
| `stories/MarkdownTwice.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownTwice.tsx` | Used by the stories only |
| `stories/by-hand.css` | Used by the stories only |
| `stories/report.ts` | Used by the stories only |

The component needs:

- Other components: [Link](../Link), [List](../List), [Section](../Section)
- Shared files: [checked.ts](../../checked.ts), [markdown/Blocks.tsx](../../markdown/Blocks.tsx), [markdown/Inlines.tsx](../../markdown/Inlines.tsx), [markdown/draw.ts](../../markdown/draw.ts), [markdown/use-text-on-page.ts](../../markdown/use-text-on-page.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-markdown`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `Markdown.tsx` starts with `'use client'`. `resolve` and `components` hold functions, so the part of an app that gives them starts with `'use client'` too.
- `useTextOnPage` gives the tree to draw, and reads a text again only when the text, the prefix or an option changes. [ADR 0033](../../../../../docs/adr/0033-ids-of-a-text-in-react.md) tells how 2 texts share no id, and its 3 known limits.
- `joinTexts` in `markdown/draw.ts` makes 1 text of the texts that stand side by side in the tree. React draws a text node for each text, and Chromium places the letters of 2 nodes in another way than those of 1. Astro writes 1 text. If the page gives its own part for `text`, the texts stay apart, as in Astro.
- `Frame` puts `PageTexts` around its content, so the texts of its slots share 1 list.
- `stories/MarkdownAsPage.tsx` draws the same page by hand or from Markdown, and 1 play test checks the 2. `stories/MarkdownTwice.tsx` puts 2 texts on 1 page.
- `markdown/PageTexts.tsx` keeps its context under a global symbol. The code to copy of a story holds its own copy of this file, and that copy must share the context with the package. Only the context object is global. Each `PageTexts` has its own list of texts.
- `mapping.test.ts` compares the 2 mapping tables of the spec with the specs, the code and the stories of `src/compositions/markdown-mapping/`. It fails when a node type of `packages/markdown/src/types.ts` has no page.
