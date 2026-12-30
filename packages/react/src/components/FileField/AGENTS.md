---
description: 'The folder of the FileField for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# FileField

**Bottom line:** A form field where the user chooses 1 or more files to send with the form. For a file in a message to an agent, use a Composer.

## Why

All files of the FileField are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/FileField.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/FileField.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/FileField): the same part, with the same files

## How

| File | Role |
|---|---|
| `FileField.stories.ts` | The states in Storybook, each with its check |
| `FileField.test.ts` | The tests of the HTML that it renders |
| `FileField.tsx` | The component. An app gets this file |
| `example/FileField.tsx` | The example: the code to copy for a first use |
| `example/FileFieldExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [form/FormControl.tsx](../../form/FormControl.tsx), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
