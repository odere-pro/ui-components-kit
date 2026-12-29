---
description: 'The folder of the TextArea for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# TextArea

**Bottom line:** A form field for a text of more than 1 line, such as a reason or a comment. For a message to an agent, use a Composer.

## Why

All files of the TextArea are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/TextArea.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/TextArea.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/TextArea): the same part, with the same files

## How

| File | Role |
|---|---|
| `TextArea.stories.ts` | The states in Storybook, each with its check |
| `TextArea.test.ts` | The tests of the HTML that it renders |
| `TextArea.tsx` | The component. An app gets this file |
| `example/TextArea.tsx` | The example: the code to copy for a first use |
| `example/TextAreaExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.tsx](../../form/FormControl.tsx), [form/controls.ts](../../form/controls.ts), [form/use-filled.ts](../../form/use-filled.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
