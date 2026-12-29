---
description: 'The folder of the CheckboxGroup for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# CheckboxGroup

**Bottom line:** A question of a form with a short list of answers that are all in view, where the user picks as many as needed. A MultiSelect asks the same in less space.

## Why

All files of the CheckboxGroup are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/CheckboxGroup.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/CheckboxGroup.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/CheckboxGroup): the same part, with the same files

## How

| File | Role |
|---|---|
| `CheckboxGroup.stories.ts` | The states in Storybook, each with its check |
| `CheckboxGroup.svelte` | The component. An app gets this file |
| `CheckboxGroup.test.ts` | The tests of the HTML that it renders |
| `example/CheckboxGroup.svelte` | The example: the code to copy for a first use |
| `example/CheckboxGroupExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Checkbox](../Checkbox)
- Shared files: [checked.ts](../../checked.ts), [form/FilledLine.svelte](../../form/FilledLine.svelte), [form/FormMessage.svelte](../../form/FormMessage.svelte), [form/controls.ts](../../form/controls.ts), [form/filled-by.ts](../../form/filled-by.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [two-way.svelte.ts](../../two-way.svelte.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
