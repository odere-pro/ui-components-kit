---
description: 'The folder of the BarList for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# BarList

**Bottom line:** Named rows, each with a bar and its number, to find the largest thing or the one that is near its limit. A row can be a link to its thing.

## Why

All files of the BarList are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/BarList.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/BarList.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/BarList): the same part, with the same files

## How

| File | Role |
|---|---|
| `BarList.astro` | The component. An app gets this file |
| `BarList.stories.ts` | The states in Storybook, each with its check |
| `BarList.test.ts` | The tests of the HTML that it renders |
| `example/BarList.astro` | The example: the code to copy for a first use |
| `example/BarListExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Badge](../Badge), [Link](../Link)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
