---
description: 'The folder of the Composer for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Composer

**Bottom line:** The field under a chat where the user writes to an agent, sends the text and stops the agent. For a long text in a form, use a TextArea.

## Why

All files of the Composer are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Composer.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Composer.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Composer): the same part, with the same files

## How

| File | Role |
|---|---|
| `Composer.stories.ts` | The states in Storybook, each with its check |
| `Composer.test.ts` | The tests of the HTML that it renders |
| `Composer.tsx` | The component. An app gets this file |
| `example/Composer.tsx` | The example: the code to copy for a first use |
| `example/ComposerExample.stories.ts` | Shows the example in Storybook |
| `stories/ComposerButtons.tsx` | Used by the stories only |
| `stories/ComposerSlot.stories.ts` | More cases in Storybook, each with its check |
| `stories/talk.ts` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [has-content.ts](../../has-content.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
