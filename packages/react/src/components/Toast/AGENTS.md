---
description: 'The folder of the Toast for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Toast

**Bottom line:** A short message at the edge of the page after an action of the user, such as Link copied. It can have a button to undo the action. It is not for an error.

## Why

All files of the Toast are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Toast.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Toast.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Toast): the same part, with the same files

## How

| File | Role |
|---|---|
| `Toast.stories.ts` | The states in Storybook, each with its check |
| `Toast.test.ts` | The tests of the HTML that it renders |
| `Toast.tsx` | The component. An app gets this file |
| `example/Toast.tsx` | The example: the code to copy for a first use |
| `example/ToastExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- The Toast shows a `message` 1 time. If the app sends the same text again, it must first set `message` to `undefined` in `onDismiss` and `onAction`.
