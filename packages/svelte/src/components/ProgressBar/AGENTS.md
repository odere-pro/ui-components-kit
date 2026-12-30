---
description: 'The folder of the ProgressBar for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ProgressBar

**Bottom line:** A bar that shows how much of 1 task is done, or that a task with no known end runs. It can also show how much of a long page the reader has read.

## Why

All files of the ProgressBar are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ProgressBar.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ProgressBar.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ProgressBar): the same part, with the same files

## How

| File | Role |
|---|---|
| `ProgressBar.stories.ts` | The states in Storybook, each with its check |
| `ProgressBar.svelte` | The component. An app gets this file |
| `ProgressBar.test.ts` | The tests of the HTML that it renders |
| `example/ProgressBar.svelte` | The example: the code to copy for a first use |
| `example/ProgressBarExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [page-scrollspy.ts](../../page-scrollspy.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
