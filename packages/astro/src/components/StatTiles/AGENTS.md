---
description: 'The folder of the StatTiles for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# StatTiles

**Bottom line:** A row of 2 to 6 main numbers, each with a name and a short text that explains it. The reader sees them first, and there are no bars.

## Why

All files of the StatTiles are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/StatTiles.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/StatTiles.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/StatTiles): the same part, with the same files

## How

| File | Role |
|---|---|
| `StatTiles.astro` | The component. An app gets this file |
| `StatTiles.test.ts` | The tests of the HTML that it renders |
| `example/StatTiles.astro` | The example: the code to copy for a first use |
| `example/StatTilesExample.stories.ts` | Shows the example in Storybook |
| `stories/StatTiles.stories.ts` | The states in Storybook, each with its check |
| `stories/StatTilesCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/StatTilesCounts.astro` | Used by the stories only |
| `stories/StatTilesFramed.astro` | Used by the stories only |
| `stories/StatTilesFramed.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Other components: [Badge](../Badge)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/StatTilesFramed.astro` puts StatTiles in a Frame. `stories/StatTilesCounts.astro` renders one StatTiles for each count of tiles, so 1 image shows the rows of each count.
