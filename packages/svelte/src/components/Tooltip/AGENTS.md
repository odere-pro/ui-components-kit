---
description: 'The folder of the Tooltip for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Tooltip

**Bottom line:** A text hint of 1 short sentence for 1 control, on hover and on keyboard focus. A finger cannot open it, so it holds nothing that the user must read.

## Why

All files of the Tooltip are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Tooltip.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Tooltip.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Tooltip): the same part, with the same files

## How

| File | Role |
|---|---|
| `Tooltip.svelte` | The component. An app gets this file |
| `Tooltip.test.ts` | The tests of the HTML that it renders |
| `bind-to-control.ts` | A helper of the component |
| `example/Tooltip.svelte` | The example: the code to copy for a first use |
| `example/TooltipExample.stories.ts` | Shows the example in Storybook |
| `stories/Tooltip.stories.ts` | The states in Storybook, each with its check |
| `stories/TooltipPlaces.stories.ts` | More cases in Storybook, each with its check |
| `stories/TooltipPlaces.svelte` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/TooltipPlaces.svelte` puts a Tooltip at 3 edges of the page.
- `bind-to-control.ts` binds the Tooltip again when the app draws its control again.
- When the app gives the control a new `aria-describedby`, `bind-to-control.ts` adds the id of the hint again.
