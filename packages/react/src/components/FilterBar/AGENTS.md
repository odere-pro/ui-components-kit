---
description: 'The folder of the FilterBar for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# FilterBar

**Bottom line:** A row of chips above a table or a list of cards. A press shows only the rows of 1 value, and a text tells how many show. A search by name can join it.

## Why

All files of the FilterBar are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/FilterBar.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/FilterBar.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/FilterBar): the same part, with the same files

## How

| File | Role |
|---|---|
| `FilterBar.test.ts` | The tests of the HTML that it renders |
| `FilterBar.tsx` | The component. An app gets this file |
| `bind-with-part.ts` | A helper of the component |
| `example/FilterBar.tsx` | The example: the code to copy for a first use |
| `example/FilterBarExample.stories.ts` | Shows the example in Storybook |
| `stories/FilterBar.stories.ts` | The states in Storybook, each with its check |
| `stories/FilterBarByName.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarByName.tsx` | Used by the stories only |
| `stories/FilterBarCards.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarCards.tsx` | Used by the stories only |
| `stories/FilterBarCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarNotes.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarNotes.tsx` | Used by the stories only |
| `stories/FilterBarOwnRows.tsx` | Used by the stories only |
| `stories/FilterBarTable.tsx` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `bind-with-part.ts` binds the FilterBar again when another table or list gets the id, and applies the chip and the search again when the items change.
