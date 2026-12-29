---
description: 'The folder of the Autocomplete for React: its files, what it needs and where its rules are.'
tags: [react, component]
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
| `Autocomplete.test.ts` | The tests of the HTML that it renders |
| `Autocomplete.tsx` | The component. An app gets this file |
| `example/Autocomplete.tsx` | The example: the code to copy for a first use |
| `example/AutocompleteExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/FormControl.tsx](../../form/FormControl.tsx), [form/FormMessage.tsx](../../form/FormMessage.tsx), [form/controls.ts](../../form/controls.ts), [form/use-filled.ts](../../form/use-filled.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- React writes the `aria-describedby` and the `aria-invalid` of the input when a prop changes. `keepUnknown` then links the message of an unknown text again.
