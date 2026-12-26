---
description: 'The folder of the Dialog for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Dialog

**Bottom line:** A question or a short form over the page, that the user must answer before the work goes on.

## Why

All files of the Dialog are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Dialog.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Dialog.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Dialog): the same part, with the same files

## How

| File                                 | Role                                          |
| ------------------------------------ | --------------------------------------------- |
| `Dialog.svelte`                      | The component. An app gets this file          |
| `Dialog.test.ts`                     | The tests of the HTML that it renders         |
| `bind-with-openers.ts`               | A helper of the component                     |
| `example/Dialog.svelte`              | The example: the code to copy for a first use |
| `example/DialogExample.stories.ts`   | Shows the example in Storybook                |
| `stories/Dialog.stories.ts`          | The states in Storybook, each with its check  |
| `stories/DialogWithField.stories.ts` | More cases in Storybook, each with its check  |
| `stories/DialogWithField.svelte`     | Used by the stories only                      |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/DialogWithField.svelte` puts 2 fields in a Dialog.
- `bind-with-openers.ts` binds the Dialog, and each button that opens it and comes later.
