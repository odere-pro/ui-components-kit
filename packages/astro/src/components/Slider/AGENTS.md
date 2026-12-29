---
description: 'The folder of the Slider for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Slider

**Bottom line:** A form field for a value on a scale, where the exact number is not important. The value shows next to the label. For an exact number, use a Field.

## Why

All files of the Slider are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Slider.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Slider.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Slider): the same part, with the same files

## How

| File | Role |
|---|---|
| `Slider.astro` | The component. An app gets this file |
| `Slider.stories.ts` | The states in Storybook, each with its check |
| `Slider.test.ts` | The tests of the HTML that it renders |
| `example/Slider.astro` | The example: the code to copy for a first use |
| `example/SliderExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [form/FormControl.astro](../../form/FormControl.astro), [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
