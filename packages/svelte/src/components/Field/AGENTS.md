---
description: 'The folder of the Field for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Field

**Bottom line:** A form field for 1 short value that the user types: a text, a number, a day or a time. It has a label, a help text and an error message.

## Why

All files of the Field are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Field.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Field.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Field): the same part, with the same files

## How

| File | Role |
|---|---|
| `Field.svelte` | The component. An app gets this file |
| `Field.test.ts` | The tests of the HTML that it renders |
| `example/Field.svelte` | The example: the code to copy for a first use |
| `example/FieldExample.stories.ts` | Shows the example in Storybook |
| `stories/Field.stories.ts` | The states in Storybook, each with its check |
| `stories/FieldDate.stories.ts` | More cases in Storybook, each with its check |
| `stories/FieldMessages.stories.ts` | More cases in Storybook, each with its check |
| `stories/FieldNumber.stories.ts` | More cases in Storybook, each with its check |
| `stories/FieldSearch.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilledByAgent.stories.ts` | More cases in Storybook, each with its check |
| `stories/FilledByAgent.svelte` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.svelte](../../form/FormControl.svelte), [form/controls.ts](../../form/controls.ts), [form/filled-by.ts](../../form/filled-by.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [two-way.svelte.ts](../../two-way.svelte.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
