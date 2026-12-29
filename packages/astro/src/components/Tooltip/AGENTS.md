---
description: 'The folder of the Tooltip for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Tooltip

**Bottom line:** A text hint of 1 short sentence for 1 control, on hover and on keyboard focus. A finger cannot open it, so it holds nothing that the user must read.

## Why

All files of the Tooltip are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Tooltip.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Tooltip.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Tooltip): the same part, with the same files

## How

| File | Role |
|---|---|
| `Tooltip.astro` | The component. An app gets this file |
| `Tooltip.test.ts` | The tests of the HTML that it renders |
| `example/Tooltip.astro` | The example: the code to copy for a first use |
| `example/TooltipExample.stories.ts` | Shows the example in Storybook |
| `stories/Tooltip.stories.ts` | The states in Storybook, each with its check |
| `stories/TooltipPlaces.astro` | Used by the stories only |
| `stories/TooltipPlaces.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/TooltipPlaces.astro` puts a Tooltip at 3 edges of the page.
