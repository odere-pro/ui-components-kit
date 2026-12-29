---
description: 'The folder of the Slider for React: its files, what it needs and where its rules are.'
tags: [react, component]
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
| `Slider.test.ts` | The tests of the HTML that it renders |
| `Slider.tsx` | The component. An app gets this file |
| `example/Slider.tsx` | The example: the code to copy for a first use |
| `example/SliderExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.tsx](../../form/FormControl.tsx), [form/controls.ts](../../form/controls.ts), [form/use-filled.ts](../../form/use-filled.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- The Slider binds its behaviour after `useFormValue`. The behaviour then writes the text of the value that shows, also when React wrote the text of a new first value.
- If the app gives no value after a value, the Slider keeps its last value. The Slider of Svelte does the same.
