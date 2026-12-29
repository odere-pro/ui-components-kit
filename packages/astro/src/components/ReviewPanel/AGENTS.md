---
description: 'The folder of the ReviewPanel for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# ReviewPanel

**Bottom line:** The review of 1 task of an agent before a commit: its changed files, the changes of the file in view, and a commit button. It holds an InlineDiff.

## Why

All files of the ReviewPanel are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ReviewPanel.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ReviewPanel.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/ReviewPanel): the same part, with the same files

## How

| File | Role |
|---|---|
| `ReviewPanel.astro` | The component. An app gets this file |
| `ReviewPanel.stories.ts` | The states in Storybook, each with its check |
| `ReviewPanel.test.ts` | The tests of the HTML that it renders |
| `example/ReviewPanel.astro` | The example: the code to copy for a first use |
| `example/ReviewPanelExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
