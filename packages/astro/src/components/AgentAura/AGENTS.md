---
description: 'The folder of the AgentAura for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# AgentAura

**Bottom line:** A line and a soft light around 1 control, such as a Field or a Button, while an agent works on it. An AgentState tells the state of the agent in words.

## Why

All files of the AgentAura are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/AgentAura.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/AgentAura.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/AgentAura): the same part, with the same files

## How

| File | Role |
|---|---|
| `AgentAura.astro` | The component. An app gets this file |
| `AgentAura.test.ts` | The tests of the HTML that it renders |
| `example/AgentAura.astro` | The example: the code to copy for a first use |
| `example/AgentAuraExample.stories.ts` | Shows the example in Storybook |
| `stories/AgentAura.stories.ts` | The states in Storybook, each with its check |
| `stories/AgentAuraControls.stories.ts` | More cases in Storybook, each with its check |
| `stories/AgentAuraFocus.stories.ts` | More cases in Storybook, each with its check |
| `stories/AgentAuraOnControls.stories.ts` | More cases in Storybook, each with its check |
| `stories/AuraControl.astro` | Used by the stories only |
| `stories/AuraControlPart.astro` | Used by the stories only |
| `stories/AuraControls.astro` | Used by the stories only |
| `stories/AuraFocus.astro` | Used by the stories only |
| `stories/aura-control.ts` | Used by the stories only |
| `stories/aura-controls.ts` | Used by the stories only |

The component needs:

- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- The page of the aura stories holds 1 control, with 3 buttons for the agent, the focus and the disabled state. `stories/aura-controls.ts` lists the controls. A new control gets a row there and a story.
