---
description: 'The folder of the MultiSelect for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# MultiSelect

**Bottom line:** A form field for several choices of a fixed list in a small space. A button shows a summary and opens a panel of check boxes.

## Why

All files of the MultiSelect are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/MultiSelect.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/MultiSelect.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/MultiSelect): the same part, with the same files

## How

| File | Role |
|---|---|
| `MultiSelect.astro` | The component. An app gets this file |
| `MultiSelect.stories.ts` | The states in Storybook, each with its check |
| `MultiSelect.test.ts` | The tests of the HTML that it renders |
| `example/MultiSelect.astro` | The example: the code to copy for a first use |
| `example/MultiSelectExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Checkbox](../Checkbox)
- Shared files: [form/FormControl.astro](../../form/FormControl.astro), [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
