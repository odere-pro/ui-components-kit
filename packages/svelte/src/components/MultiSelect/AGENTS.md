---
description: 'The folder of the MultiSelect for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# MultiSelect

**Bottom line:** A form field for several choices of a fixed list in a small space. A button shows a summary and opens a panel of check boxes.

## Why

All files of the MultiSelect are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/MultiSelect.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/MultiSelect.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/MultiSelect): the same part, with the same files

## How

| File | Role |
|---|---|
| `MultiSelect.stories.ts` | The states in Storybook, each with its check |
| `MultiSelect.svelte` | The component. An app gets this file |
| `MultiSelect.test.ts` | The tests of the HTML that it renders |
| `example/MultiSelect.svelte` | The example: the code to copy for a first use |
| `example/MultiSelectExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Checkbox](../Checkbox)
- Shared files: [checked.ts](../../checked.ts), [form/FormControl.svelte](../../form/FormControl.svelte), [form/controls.ts](../../form/controls.ts), [form/filled-by.ts](../../form/filled-by.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [two-way.svelte.ts](../../two-way.svelte.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `core` reads the texts of the root 1 time. So the MultiSelect writes its summary and its check again after each change, with the texts of now. It does not bind again, because this closes an open panel.
