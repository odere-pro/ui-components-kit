---
description: 'The folder of the Table for React: its files, what it needs and where its rules are.'
tags: [react, component]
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
| `Table.test.ts` | The tests of the HTML that it renders |
| `Table.tsx` | The component. An app gets this file |
| `example/Table.tsx` | The example: the code to copy for a first use |
| `example/TableExample.stories.ts` | Shows the example in Storybook |
| `stories/EdgeControls.tsx` | Used by the stories only |
| `stories/FramedTable.tsx` | Used by the stories only |
| `stories/LayerTables.tsx` | Used by the stories only |
| `stories/RowNotes.tsx` | Used by the stories only |
| `stories/SlotCells.tsx` | Used by the stories only |
| `stories/TableCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableFramed.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableLayers.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableNotes.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableRings.stories.ts` | More cases in Storybook, each with its check |
| `stories/TableSlot.stories.ts` | More cases in Storybook, each with its check |
| `stories/table-cells.ts` | Used by the stories only |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [checked.ts](../../checked.ts), [has-content.ts](../../has-content.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
