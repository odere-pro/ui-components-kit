---
description: 'The folder of the StatTiles for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# StatTiles

**Bottom line:** A row of 2 to 6 main numbers, each with a name and a short text that explains it. The reader sees them first, and there are no bars.

## Why

All files of the StatTiles are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/StatTiles.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/StatTiles.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/StatTiles): the same part, with the same files

## How

| File | Role |
|---|---|
| `StatTiles.test.ts` | The tests of the HTML that it renders |
| `StatTiles.tsx` | The component. An app gets this file |
| `example/StatTiles.tsx` | The example: the code to copy for a first use |
| `example/StatTilesExample.stories.ts` | Shows the example in Storybook |
| `stories/StatTiles.stories.ts` | The states in Storybook, each with its check |
| `stories/StatTilesCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/StatTilesCounts.tsx` | Used by the stories only |
| `stories/StatTilesFramed.stories.ts` | More cases in Storybook, each with its check |
| `stories/StatTilesFramed.tsx` | Used by the stories only |

The component needs:

- Other components: [Badge](../Badge)
- Shared files: [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/StatTilesFramed.tsx` puts StatTiles in a Frame. `stories/StatTilesCounts.tsx` renders one StatTiles for each count of tiles, so 1 image shows the rows of each count.
