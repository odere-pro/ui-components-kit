---
description: 'The folder of the ChatBubble for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ChatBubble

**Bottom line:** 1 message that the user wrote in a chat with an agent, with a fill that shows the words as their own. A text of the agent has a ProvenanceBadge.

## Why

All files of the ChatBubble are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ChatBubble.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ChatBubble.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ChatBubble): the same part, with the same files

## How

| File | Role |
|---|---|
| `ChatBubble.stories.ts` | The states in Storybook, each with its check |
| `ChatBubble.svelte` | The component. An app gets this file |
| `ChatBubble.test.ts` | The tests of the HTML that it renders |
| `example/ChatBubble.svelte` | The example: the code to copy for a first use |
| `example/ChatBubbleExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
