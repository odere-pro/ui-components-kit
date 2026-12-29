---
description: 'The folder of the Legend for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Legend

**Bottom line:** The names of the colours and lines of a chart that you draw yourself. The charts of this library need no Legend from you.

## Why

All files of the Legend are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Legend.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Legend.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Legend): the same part, with the same files

## How

| File | Role |
|---|---|
| `Legend.astro` | The component. An app gets this file |
| `Legend.stories.ts` | The states in Storybook, each with its check |
| `Legend.test.ts` | The tests of the HTML that it renders |
| `example/Legend.astro` | The example: the code to copy for a first use |
| `example/LegendExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
