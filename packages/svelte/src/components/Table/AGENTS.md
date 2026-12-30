---
description: 'The folder of the Table for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Table

**Bottom line:** A short table whose cells you write in the page. A cell can hold a Link, a Button or a Menu. For the rows of a data file, use a DataTable.

## Why

All files of the Table are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Table.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Table.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Table): the same part, with the same files

## How

| File | Role |
|---|---|
| `Table.stories.ts` | The states in Storybook, each with its check |
| `Table.svelte` | The component. An app gets this file |
| `Table.test.ts` | The tests of the HTML that it renders |
| `example/Table.svelte` | The example: the code to copy for a first use |
| `example/TableExample.stories.ts` | Shows the example in Storybook |
| `stories/EdgeControls.svelte` | Used by the stories only |
| `stories/FramedTable.svelte` | Used by the stories only |
| `stories/LayerTables.svelte` | Used by the stories only |
| `stories/RowNotes.svelte` | Used by the stories only |
| `stories/SlotCells.svelte` | Used by the stories only |
| `stories/SortedTable.svelte` | Used by the stories only |
| `stories/TableAgent.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableChoices.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableFramed.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableLayers.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableLooks.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableNotes.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableRings.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableSlot.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableSorts.stories.ts` | More cases in Storybook, each with its check |
| `stories/WorkingRow.svelte` | Used by the stories only |
| `stories/agent-rows.ts` | Used by the stories only |
| `stories/stores.ts` | Used by the stories only |
| `stories/table-cells.ts` | Used by the stories only |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [table/Bar.svelte](../../table/Bar.svelte), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
