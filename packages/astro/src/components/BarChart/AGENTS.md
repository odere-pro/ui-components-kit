---
description: 'The folder of the BarChart for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# BarChart

**Bottom line:** A bar for each step or day in its order, with a number on each bar. 1 bar is marked: the peak, or the measured value against a target. No bar is a link.

## Why

All files of the BarChart are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/BarChart.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/BarChart.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/BarChart): the same part, with the same files

## How

| File | Role |
|---|---|
| `BarChart.astro` | The component. An app gets this file |
| `BarChart.stories.ts` | The states in Storybook, each with its check |
| `BarChart.test.ts` | The tests of the HTML that it renders |
| `example/BarChart.astro` | The example: the code to copy for a first use |
| `example/BarChartExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Legend](../Legend)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
