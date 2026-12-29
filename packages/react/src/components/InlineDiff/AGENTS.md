---
description: 'The folder of the InlineDiff for React: its files, what it needs and where its rules are.'
tags: [react, component]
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
| `InlineDiff.test.ts` | The tests of the HTML that it renders |
| `InlineDiff.tsx` | The component. An app gets this file |
| `example/InlineDiff.tsx` | The example: the code to copy for a first use |
| `example/InlineDiffExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [diff/DiffCode.tsx](../../diff/DiffCode.tsx), [events.ts](../../events.ts), [focus.ts](../../focus.ts), [new-change.tsx](../../new-change.tsx), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
