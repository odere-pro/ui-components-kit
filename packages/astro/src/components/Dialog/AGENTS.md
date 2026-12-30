---
description: 'The folder of the Dialog for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Dialog

**Bottom line:** A question or a form of 1 or 2 values on top of the page, that the user must answer before the work goes on. The page behind it is not in use.

## Why

All files of the Dialog are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Dialog.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Dialog.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Dialog): the same part, with the same files

## How

| File | Role |
|---|---|
| `Dialog.astro` | The component. An app gets this file |
| `Dialog.test.ts` | The tests of the HTML that it renders |
| `example/Dialog.astro` | The example: the code to copy for a first use |
| `example/DialogExample.stories.ts` | Shows the example in Storybook |
| `stories/Dialog.stories.ts` | The states in Storybook, each with its check |
| `stories/DialogDetails.astro` | Used by the stories only |
| `stories/DialogDetails.stories.ts` | More cases in Storybook, each with its check |
| `stories/DialogWithField.astro` | Used by the stories only |
| `stories/DialogWithField.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Other components: [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/DialogWithField.astro` puts 2 fields in a Dialog.
