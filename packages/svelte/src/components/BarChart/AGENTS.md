---
description: 'The folder of the BarChart for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# BarChart

**Bottom line:** A bar for each step or day in its order, with a number on each bar. 1 bar is marked: the peak, or the measured value against a target. No bar is a link.

## Why

All files of the BarChart are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/BarChart.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/BarChart.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/BarChart): the same part, with the same files

## How

| File | Role |
|---|---|
| `BarChart.stories.ts` | The states in Storybook, each with its check |
| `BarChart.svelte` | The component. An app gets this file |
| `BarChart.test.ts` | The tests of the HTML that it renders |
| `example/BarChart.svelte` | The example: the code to copy for a first use |
| `example/BarChartExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Legend](../Legend)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
