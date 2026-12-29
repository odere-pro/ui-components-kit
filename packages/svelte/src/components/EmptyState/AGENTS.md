---
description: 'The folder of the EmptyState for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# EmptyState

**Bottom line:** A block in the place of a list or a view that has no data. It tells why, and 1 button starts the next step. If the data did not load, use an ErrorNote.

## Why

All files of the EmptyState are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/EmptyState.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/EmptyState.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/EmptyState): the same part, with the same files

## How

| File | Role |
|---|---|
| `EmptyState.stories.ts` | The states in Storybook, each with its check |
| `EmptyState.svelte` | The component. An app gets this file |
| `EmptyState.test.ts` | The tests of the HTML that it renders |
| `example/EmptyState.svelte` | The example: the code to copy for a first use |
| `example/EmptyStateExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
