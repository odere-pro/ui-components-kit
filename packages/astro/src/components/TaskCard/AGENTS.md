---
description: 'The folder of the TaskCard for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# TaskCard

**Bottom line:** A card for 1 task of an agent with its state, age, branch and diff size. Its button opens the review, and the card is not the review.

## Why

All files of the TaskCard are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/TaskCard.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/TaskCard.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/TaskCard): the same part, with the same files

## How

| File | Role |
|---|---|
| `TaskCard.astro` | The component. An app gets this file |
| `TaskCard.stories.ts` | The states in Storybook, each with its check |
| `TaskCard.test.ts` | The tests of the HTML that it renders |
| `example/TaskCard.astro` | The example: the code to copy for a first use |
| `example/TaskCardExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [AgentState](../AgentState), [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
