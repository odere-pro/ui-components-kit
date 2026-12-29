---
description: 'The folder of the DataTable for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# DataTable

**Bottom line:** A table that a CSV text fills at build time, for the many rows of a data file. It draws known cell texts as a Badge, and a FilterBar can filter it.

## Why

All files of the DataTable are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/DataTable.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/DataTable.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/DataTable): the same part, with the same files

## How

| File | Role |
|---|---|
| `DataTable.astro` | The component. An app gets this file |
| `DataTable.stories.ts` | The states in Storybook, each with its check |
| `DataTable.test.ts` | The tests of the HTML that it renders |
| `example/DataTable.astro` | The example: the code to copy for a first use |
| `example/DataTableExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [AgentState](../AgentState), [Badge](../Badge), [VisuallyHidden](../VisuallyHidden)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
