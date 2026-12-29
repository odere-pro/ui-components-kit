---
description: 'The folder of the ReviewPanel for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ReviewPanel

**Bottom line:** The review of 1 task of an agent before a commit: its changed files, the changes of the file in view, and a commit button. It holds an InlineDiff.

## Why

All files of the ReviewPanel are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ReviewPanel.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ReviewPanel.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ReviewPanel): the same part, with the same files

## How

| File | Role |
|---|---|
| `ReviewPanel.stories.ts` | The states in Storybook, each with its check |
| `ReviewPanel.svelte` | The component. An app gets this file |
| `ReviewPanel.test.ts` | The tests of the HTML that it renders |
| `example/ReviewPanel.svelte` | The example: the code to copy for a first use |
| `example/ReviewPanelExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [focus.ts](../../focus.ts), [given-props.ts](../../given-props.ts), [new-change.svelte.ts](../../new-change.svelte.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- With no `currentFile`, the file that the user chose keeps its mark when the list of the files changes.
- If the app takes away the file that has the focus, the title gets the focus.
