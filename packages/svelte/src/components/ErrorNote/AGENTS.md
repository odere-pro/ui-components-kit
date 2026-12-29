---
description: 'The folder of the ErrorNote for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ErrorNote

**Bottom line:** An error at the place where it happened: what went wrong, what the user can do, and an optional button to try again. It stays until the problem is solved.

## Why

All files of the ErrorNote are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ErrorNote.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ErrorNote.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ErrorNote): the same part, with the same files

## How

| File | Role |
|---|---|
| `ErrorNote.stories.ts` | The states in Storybook, each with its check |
| `ErrorNote.svelte` | The component. An app gets this file |
| `ErrorNote.test.ts` | The tests of the HTML that it renders |
| `example/ErrorNote.svelte` | The example: the code to copy for a first use |
| `example/ErrorNoteExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
