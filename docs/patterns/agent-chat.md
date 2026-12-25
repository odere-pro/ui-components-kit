---
description: "The pattern for a chat with an agent: the messages, the field to write in, the working state and 1 change to decide on, with do and do not."
tags: [design, patterns, agentic-ui]
timestamp: 2026-12-23T13:00:00Z
---

# Pattern: chat with an agent

Bottom line: put the chat and the change next to each other. The chat holds the messages and a [Composer](../../specs/Composer.md). The change is a [ChangePreview](../../specs/ChangePreview.md) that the user applies or discards.

## When to use it

- The user tells an agent what to do, and the agent answers and proposes a change.
- The user must see that the agent works, and must be able to stop it.
- For many tasks at the same time, use the pattern "agent task view".

## Parts

| Part | Job |
|---|---|
| [ChatBubble](../../specs/ChatBubble.md) | The words of the user only |
| [ProvenanceBadge](../../specs/ProvenanceBadge.md) | Stands above each text that the agent wrote |
| [WorkSummary](../../specs/WorkSummary.md) | 1 line of what the agent did. It opens a [ProgressLog](../../specs/ProgressLog.md) with the steps |
| [Composer](../../specs/Composer.md) | The field, the buttons and the working text |
| [ChangePreview](../../specs/ChangePreview.md) | The proposed change, with 2 buttons to decide |

## How it works

1. The messages are an ordered list in a region with `role="log"`. The region is on the page from the start, so a screen reader hears each new message.
2. The user sends a text. The Composer sends the event `send` with the text in `event.detail.text`.
3. The page adds the message to the list and calls `compose.setWorking(composer, text)` of `@odere-pro/ui-components-kit-core`.
4. The page sends the text to the agent. The Composer sends `stop` when the user stops the agent.
5. The answer comes. The page adds it to the list and calls `compose.setWorking(composer, undefined)`.
6. The user decides on the change. The ChangePreview sends `apply` or `discard`, and the page does the work.

The page `packages/astro/examples/patterns/agent-chat.astro` is this pattern, and `make pkg fixture` tests it.

## Do

- Say in words what the agent does now, such as "agent-2 reads the orders".
- Write each text of the agent and of the user as text, with `textContent`. The text is not safe HTML.
- Keep the chat first in the page order. On a phone, the change comes under it.
- Tell the user when the agent failed, in the list of messages, with an [ErrorNote](../../specs/ErrorNote.md).

## Don't

- Don't put the text of an agent in a ChatBubble. The user must see at a glance which words are their own.
- Don't change a file before the event `apply`.
- Don't ask again in a Dialog after Apply.
- Don't show more than 1 change at a time. Each change has 1 seal button, and a page shows 1.
- Don't show a spinner with no words.
