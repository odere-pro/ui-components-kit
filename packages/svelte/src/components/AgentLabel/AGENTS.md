---
description: 'The folder of the AgentLabel for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# AgentLabel

**Bottom line:** The name of an agent with the bot icon and the word Agent. It tells which agent did the work, and it tells no state.

## Why

All files of the AgentLabel are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/AgentLabel.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/AgentLabel.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/AgentLabel): the same part, with the same files

## How

| File | Role |
|---|---|
| `AgentLabel.stories.ts` | The states in Storybook, each with its check |
| `AgentLabel.svelte` | The component. An app gets this file |
| `AgentLabel.test.ts` | The tests of the HTML that it renders |
| `example/AgentLabel.svelte` | The example: the code to copy for a first use |
| `example/AgentLabelExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
