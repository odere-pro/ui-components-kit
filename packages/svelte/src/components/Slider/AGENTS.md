---
description: 'The folder of the Slider for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Slider

**Bottom line:** A form field for a value on a scale, where the exact number is not important. The value shows next to the label. For an exact number, use a Field.

## Why

All files of the Slider are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Slider.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Slider.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Slider): the same part, with the same files

## How

| File | Role |
|---|---|
| `Slider.stories.ts` | The states in Storybook, each with its check |
| `Slider.svelte` | The component. An app gets this file |
| `Slider.test.ts` | The tests of the HTML that it renders |
| `example/Slider.svelte` | The example: the code to copy for a first use |
| `example/SliderExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.svelte](../../form/FormControl.svelte), [form/controls.ts](../../form/controls.ts), [form/filled-by.ts](../../form/filled-by.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [two-way.svelte.ts](../../two-way.svelte.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- If the app gives no value after a value, the Slider keeps its last value. With no value at the start, it stops with an error.
