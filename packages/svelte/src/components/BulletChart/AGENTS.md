---
description: 'The folder of the BulletChart for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# BulletChart

**Bottom line:** A row for each measure, with a bar for the value now and a dashed line for its own target. The rows can have different units.

## Why

All files of the BulletChart are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/BulletChart.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/BulletChart.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/BulletChart): the same part, with the same files

## How

| File | Role |
|---|---|
| `BulletChart.stories.ts` | The states in Storybook, each with its check |
| `BulletChart.svelte` | The component. An app gets this file |
| `BulletChart.test.ts` | The tests of the HTML that it renders |
| `example/BulletChart.svelte` | The example: the code to copy for a first use |
| `example/BulletChartExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Legend](../Legend)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
