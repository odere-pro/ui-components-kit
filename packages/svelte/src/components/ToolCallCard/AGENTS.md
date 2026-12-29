---
description: 'The folder of the ToolCallCard for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ToolCallCard

**Bottom line:** What 1 tool of an agent got and what it gave back, with the state of the call. A step of a ProgressLog opens to show it.

## Why

All files of the ToolCallCard are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ToolCallCard.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ToolCallCard.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ToolCallCard): the same part, with the same files

## How

| File | Role |
|---|---|
| `ToolCallCard.stories.ts` | The states in Storybook, each with its check |
| `ToolCallCard.svelte` | The component. An app gets this file |
| `ToolCallCard.test.ts` | The tests of the HTML that it renders |
| `example/ToolCallCard.svelte` | The example: the code to copy for a first use |
| `example/ToolCallCardExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [AgentState](../AgentState)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
