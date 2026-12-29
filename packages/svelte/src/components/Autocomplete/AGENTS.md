---
description: 'The folder of the Autocomplete for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Autocomplete

**Bottom line:** A text field that suggests options while the user types, for 1 value of a list that is too long to read. A text that is not in the list can be permitted.

## Why

All files of the Autocomplete are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Autocomplete.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Autocomplete.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Autocomplete): the same part, with the same files

## How

| File | Role |
|---|---|
| `Autocomplete.stories.ts` | The states in Storybook, each with its check |
| `Autocomplete.svelte` | The component. An app gets this file |
| `Autocomplete.test.ts` | The tests of the HTML that it renders |
| `example/Autocomplete.svelte` | The example: the code to copy for a first use |
| `example/AutocompleteExample.stories.ts` | Shows the example in Storybook |
| `keep-unknown.ts` | A helper of the component |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.svelte](../../form/FormControl.svelte), [form/FormMessage.svelte](../../form/FormMessage.svelte), [form/controls.ts](../../form/controls.ts), [form/filled-by.ts](../../form/filled-by.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [two-way.svelte.ts](../../two-way.svelte.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- Svelte writes the `aria-describedby` and the `aria-invalid` of the input when a message or the help comes or goes. `keep-unknown.ts` then links the error of an unknown text again.
- When the app gives a value of the list, or the text as a new option, `keep-unknown.ts` takes the error away.
