---
description: 'The folder of the Table for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Table

**Bottom line:** A short table whose cells you write in the page, with a caption and number columns.

## Why

All files of the Table are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Table.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Table.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Table): the same part, with the same files

## How

| File | Role |
|---|---|
| `Table.astro` | The component. An app gets this file |
| `Table.stories.ts` | The states in Storybook, each with its check |
| `Table.test.ts` | The tests of the HTML that it renders |
| `example/Table.astro` | The example: the code to copy for a first use |
| `example/TableExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
