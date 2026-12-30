---
description: 'The folder of the Markdown for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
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
| `Markdown.svelte` | The component. An app gets this file |
| `Markdown.test.ts` | The tests of the HTML that it renders |
| `example/Markdown.svelte` | The example: the code to copy for a first use |
| `example/MarkdownExample.stories.ts` | Shows the example in Storybook |
| `mapping.test.ts` | A test |
| `stories/Markdown.stories.ts` | The states in Storybook, each with its check |
| `stories/MarkdownAsPage.svelte` | Used by the stories only |
| `stories/MarkdownCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownInAPage.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownOwn.svelte` | Used by the stories only |
| `stories/MarkdownSlot.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownSlot.svelte` | Used by the stories only |
| `stories/MarkdownTwice.stories.ts` | More cases in Storybook, each with its check |
| `stories/MarkdownTwice.svelte` | Used by the stories only |
| `stories/by-hand.css` | Used by the stories only |
| `stories/report.ts` | Used by the stories only |

The component needs:

- Other components: [Link](../Link), [List](../List), [Section](../Section)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [markdown/Blocks.svelte](../../markdown/Blocks.svelte), [markdown/Inlines.svelte](../../markdown/Inlines.svelte), [markdown/draw.ts](../../markdown/draw.ts), [markdown/page-ids.ts](../../markdown/page-ids.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-markdown`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/MarkdownAsPage.svelte` draws the same page by hand or from Markdown, and 1 play test checks the 2. `stories/MarkdownTwice.svelte` puts 2 texts on 1 page.
- `mapping.test.ts` compares the 2 mapping tables of the spec with the specs, the code and the stories of `src/compositions/markdown-mapping/`. It fails when a node type of `packages/markdown/src/types.ts` has no page.
