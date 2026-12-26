---
description: 'The folder of the AgentState for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# AgentState

**Bottom line:** The state of an agent in words with a colour mark: working, waiting for input, error or done.

## Why

All files of the AgentState are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/AgentState.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/AgentState.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/AgentState): the same part, with the same files

## How

| File                                   | Role                                          |
| -------------------------------------- | --------------------------------------------- |
| `AgentState.stories.ts`                | The states in Storybook, each with its check  |
| `AgentState.svelte`                    | The component. An app gets this file          |
| `AgentState.test.ts`                   | The tests of the HTML that it renders         |
| `example/AgentState.svelte`            | The example: the code to copy for a first use |
| `example/AgentStateExample.stories.ts` | Shows the example in Storybook                |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
