---
description: 'The folder of the StatTiles for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# StatTiles

**Bottom line:** A row of 2 to 6 main numbers, each with a name and a short text that explains it.

## Why

All files of the StatTiles are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/StatTiles.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/StatTiles.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/StatTiles): the same part, with the same files

## How

| File                                  | Role                                          |
| ------------------------------------- | --------------------------------------------- |
| `StatTiles.svelte`                    | The component. An app gets this file          |
| `StatTiles.test.ts`                   | The tests of the HTML that it renders         |
| `example/StatTiles.svelte`            | The example: the code to copy for a first use |
| `example/StatTilesExample.stories.ts` | Shows the example in Storybook                |
| `stories/StatTiles.stories.ts`        | The states in Storybook, each with its check  |
| `stories/StatTilesCases.stories.ts`   | More cases in Storybook, each with its check  |
| `stories/StatTilesCounts.svelte`      | Used by the stories only                      |
| `stories/StatTilesFramed.stories.ts`  | More cases in Storybook, each with its check  |
| `stories/StatTilesFramed.svelte`      | Used by the stories only                      |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/StatTilesFramed.svelte` puts StatTiles in a Frame. `stories/StatTilesCounts.svelte` renders one StatTiles for each count of tiles, so 1 image shows the rows of each count.
