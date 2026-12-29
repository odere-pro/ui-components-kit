---
description: 'The folder of the FilterBar for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# FilterBar

**Bottom line:** A row of chips above a table or a list of cards. A press shows only the rows of 1 value, and a text tells how many show. A search by name can join it.

## Why

All files of the FilterBar are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/FilterBar.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/FilterBar.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/FilterBar): the same part, with the same files

## How

| File | Role |
|---|---|
| `FilterBar.astro` | The component. An app gets this file |
| `FilterBar.test.ts` | The tests of the HTML that it renders |
| `example/FilterBar.astro` | The example: the code to copy for a first use |
| `example/FilterBarExample.stories.ts` | Shows the example in Storybook |
| `stories/FilterBar.stories.ts` | The states in Storybook, each with its check |
| `stories/FilterBarByName.astro` | Used by the stories only |
| `stories/FilterBarByName.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarCards.astro` | Used by the stories only |
| `stories/FilterBarCards.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarNotes.astro` | Used by the stories only |
| `stories/FilterBarNotes.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarOwnRows.astro` | Used by the stories only |
| `stories/FilterBarTable.astro` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- The stories bind the filter bar in `play` (JS-1). They do not wait for the script of the component, because that script loads late under load.
