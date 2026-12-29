---
description: 'The folder of the TagField for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# TagField

**Bottom line:** A form field where the user adds several short texts, also new ones, and removes each one with a press. In a MultiSelect, the list is fixed.

## Why

All files of the TagField are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/TagField.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/TagField.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/TagField): the same part, with the same files

## How

| File | Role |
|---|---|
| `TagField.astro` | The component. An app gets this file |
| `TagField.stories.ts` | The states in Storybook, each with its check |
| `TagField.test.ts` | The tests of the HTML that it renders |
| `example/TagField.astro` | The example: the code to copy for a first use |
| `example/TagFieldExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [form/FormControl.astro](../../form/FormControl.astro), [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
