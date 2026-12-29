---
description: 'The folder of the Quote for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Quote

**Bottom line:** The words of another text or another person, with a line at their start. A Callout holds a note of the writer.

## Why

All files of the Quote are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Quote.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Quote.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Quote): the same part, with the same files

## How

| File | Role |
|---|---|
| `Quote.stories.ts` | The states in Storybook, each with its check |
| `Quote.svelte` | The component. An app gets this file |
| `Quote.test.ts` | The tests of the HTML that it renders |
| `example/Quote.svelte` | The example: the code to copy for a first use |
| `example/QuoteExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
