---
description: 'The folder of the InlineDiff for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# InlineDiff

**Bottom line:** The changed lines of 1 file, where the user accepts or rejects each part and can undo each decision. A ChangePreview has 1 decision for the full change.

## Why

All files of the InlineDiff are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/InlineDiff.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/InlineDiff.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/InlineDiff): the same part, with the same files

## How

| File | Role |
|---|---|
| `InlineDiff.stories.ts` | The states in Storybook, each with its check |
| `InlineDiff.svelte` | The component. An app gets this file |
| `InlineDiff.test.ts` | The tests of the HTML that it renders |
| `example/InlineDiff.svelte` | The example: the code to copy for a first use |
| `example/InlineDiffExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [diff/DiffCode.svelte](../../diff/DiffCode.svelte), [events.ts](../../events.ts), [focus.ts](../../focus.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- The text that a screen reader says counts the decisions on the page, also those that the app did not store.
- If the app takes away the hunk that has the focus, the next hunk gets the focus. After the last hunk, the one before it gets the focus.
