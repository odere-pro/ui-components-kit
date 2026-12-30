---
description: 'The folder of the ProgressBar for React: its files, what it needs and where its rules are.'
tags: [react, component]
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
| `ProgressBar.test.ts` | The tests of the HTML that it renders |
| `ProgressBar.tsx` | The component. An app gets this file |
| `example/ProgressBar.tsx` | The example: the code to copy for a first use |
| `example/ProgressBarExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [page-scrollspy.ts](../../page-scrollspy.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- The key of the value text and of the counter is the template, because `core` writes in these elements.
- The counter binds the scrollspy again when `detail` changes, so that it shows the part at once.
