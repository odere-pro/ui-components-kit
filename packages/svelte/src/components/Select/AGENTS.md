---
description: 'The folder of the Select for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Select

**Bottom line:** A form field for 1 choice of a longer list in a small space, on the native select of the browser. An OptionGroup shows all answers at the same time.

## Why

All files of the Select are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Select.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Select.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Select): the same part, with the same files

## How

| File | Role |
|---|---|
| `Select.stories.ts` | The states in Storybook, each with its check |
| `Select.svelte` | The component. An app gets this file |
| `Select.test.ts` | The tests of the HTML that it renders |
| `example/Select.svelte` | The example: the code to copy for a first use |
| `example/SelectExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.svelte](../../form/FormControl.svelte), [form/controls.ts](../../form/controls.ts), [form/filled-by.ts](../../form/filled-by.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [two-way.svelte.ts](../../two-way.svelte.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
