---
description: "1 message that the user wrote in a chat with an agent, with a fill that shows the words as their own. A text of the agent has a ProvenanceBadge."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ChatBubble

## Use it when

- A chat shows a text that the user wrote.
- The user must find their own questions in a long chat, such as "Which orders are late?".

## Use something else when

- An agent wrote the text: use a ProvenanceBadge with the text in the muted colour under it.
- The agent failed: use an ErrorNote in the list of messages.
- The page shows a tip or a warning: use a Callout.
- The words come from another text or another person, not from the chat: use a Quote.

## Needs

- A list for the messages: an `ol` with 1 `li` for each message.
- For a chat that grows, a region with `role="log"` around the list, on the page from the start.

## Slots

- `default`: the message, as 1 or more `p` elements. A line break in a `p` shows as a line break.

## Accessibility

- A screen reader reads `author` first, such as "You". The word does not show.
- The bubble does not announce itself. The region with `role="log"` reads each new message.

## Mistakes

- A ChatBubble for the text of an agent. The user then cannot see which words are their own.
- A message with no `p` around it. The line breaks that the user typed do not show.
- `isNew` on each message of a saved chat. All bubbles move when the page opens.
- The text of the user as HTML. Write it as text, because it is not safe.
