---
description: 'The folder of the AgentLine for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# AgentLine

**Bottom line:** A quiet line above the title of a card: the word Agent, the state in words and the run time. An AgentState is stronger, for a row where the state is the main fact.

## Why

All files of the AgentLine are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/AgentLine.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/AgentLine.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/AgentLine): the same part, with the same files

## How

| File | Role |
|---|---|
| `AgentLine.astro` | The component. An app gets this file |
| `AgentLine.stories.ts` | The states in Storybook, each with its check |
| `AgentLine.test.ts` | The tests of the HTML that it renders |
| `example/AgentLine.astro` | The example: the code to copy for a first use |
| `example/AgentLineExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
