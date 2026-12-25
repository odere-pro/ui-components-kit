---
description: 'The folder of the Checkbox for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Checkbox

**Bottom line:** A box that turns one option of a form on or off, or picks many options of a group.

## Why

All files of the Checkbox are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Checkbox.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Checkbox.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Checkbox): the same part, with the same files

## How

| File | Role |
|---|---|
| `Checkbox.astro` | The component. An app gets this file |
| `Checkbox.stories.ts` | The states in Storybook, each with its check |
| `Checkbox.test.ts` | The tests of the HTML that it renders |
| `example/Checkbox.astro` | The example: the code to copy for a first use |
| `example/CheckboxExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
