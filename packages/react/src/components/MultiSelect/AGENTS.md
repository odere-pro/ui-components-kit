---
description: 'The folder of the MultiSelect for React: its files, what it needs and where its rules are.'
tags: [react, component]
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
| `MultiSelect.test.ts` | The tests of the HTML that it renders |
| `MultiSelect.tsx` | The component. An app gets this file |
| `example/MultiSelect.tsx` | The example: the code to copy for a first use |
| `example/MultiSelectExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Checkbox](../Checkbox)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [form/FormControl.tsx](../../form/FormControl.tsx), [form/controls.ts](../../form/controls.ts), [form/in-order.ts](../../form/in-order.ts), [form/use-filled.ts](../../form/use-filled.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `core` reads the texts of the root 1 time. So the MultiSelect writes its summary and its check again after each change, with the texts of now. It does not bind again, because this closes an open panel.
