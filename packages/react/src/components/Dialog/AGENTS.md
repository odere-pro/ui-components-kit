---
description: 'The folder of the Dialog for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Dialog

**Bottom line:** A question or a form of 1 or 2 values on top of the page, that the user must answer before the work goes on. The page behind it is not in use.

## Why

All files of the Dialog are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Dialog.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Dialog.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Dialog): the same part, with the same files

## How

| File | Role |
|---|---|
| `Dialog.test.ts` | The tests of the HTML that it renders |
| `Dialog.tsx` | The component. An app gets this file |
| `bind-with-openers.ts` | A helper of the component |
| `example/Dialog.tsx` | The example: the code to copy for a first use |
| `example/DialogExample.stories.ts` | Shows the example in Storybook |
| `stories/Dialog.stories.ts` | The states in Storybook, each with its check |
| `stories/DialogDetails.stories.ts` | More cases in Storybook, each with its check |
| `stories/DialogDetails.tsx` | Used by the stories only |
| `stories/DialogWithField.stories.ts` | More cases in Storybook, each with its check |
| `stories/DialogWithField.tsx` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [has-content.ts](../../has-content.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/DialogWithField.tsx` puts 2 fields in a Dialog.
- `bind-with-openers.ts` binds the Dialog, and each button that opens it and comes later.
