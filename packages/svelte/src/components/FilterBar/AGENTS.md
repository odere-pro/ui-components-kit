---
description: 'The folder of the FilterBar for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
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
| `FilterBar.svelte` | The component. An app gets this file |
| `FilterBar.test.ts` | The tests of the HTML that it renders |
| `example/FilterBar.svelte` | The example: the code to copy for a first use |
| `example/FilterBarExample.stories.ts` | Shows the example in Storybook |
| `stories/FilterBar.stories.ts` | The states in Storybook, each with its check |
| `stories/FilterBarByName.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarByName.svelte` | Used by the stories only |
| `stories/FilterBarCards.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarCards.svelte` | Used by the stories only |
| `stories/FilterBarCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarNotes.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilterBarNotes.svelte` | Used by the stories only |
| `stories/FilterBarOwnRows.svelte` | Used by the stories only |
| `stories/FilterBarTable.svelte` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
