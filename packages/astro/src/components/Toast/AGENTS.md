---
description: 'The folder of the Toast for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Toast

**Bottom line:** A short message at the edge of the page after an action of the user, such as Link copied. It can have a button to undo the action. It is not for an error.

## Why

All files of the Toast are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Toast.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Toast.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Toast): the same part, with the same files

## How

| File | Role |
|---|---|
| `Toast.astro` | The component. An app gets this file |
| `Toast.stories.ts` | The states in Storybook, each with its check |
| `Toast.test.ts` | The tests of the HTML that it renders |
| `example/Toast.astro` | The example: the code to copy for a first use |
| `example/ToastExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
