---
description: "The field under a chat where the user writes to an agent, sends the text and stops the agent."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Composer

## Use it when

- The user writes messages to an agent, and the page shows that the agent works.

## Use something else when

- The form has 1 or more named values, such as a name: use a Field.
- The user decides on a change of the agent: use a ChangePreview.
- The agent asks for a yes or a no before a delete: use a Dialog.

## Needs

- A listener for `send`. It adds the message to the chat and sends `event.detail.text` to the agent.
- A script that calls `compose.setWorking(element, text)` of `@odere-pro/ui-components-kit-core` when the agent starts.
- The same call with `undefined` when the agent stops, also after an error.
- With `stopLabel` or `attachLabel`, a listener for `stop` or `attach`. The page opens the file dialog.

## Accessibility

- `label` is the name of the field. The placeholder goes away, so it is not enough.
- A screen reader reads each new working text. It reads nothing when the agent stops, so announce the reply.
- Enter sends and Shift+Enter makes a new line. The focus stays in the field.

## Mistakes

- A Composer in a `form`. It is a form itself, and HTML allows no form in a form.
- No `stopLabel` when the agent can stop. A script cannot add the button later.
- A text that the page cannot send, with no `event.preventDefault()` in the listener. The field becomes empty.
- A working text such as "Please wait". Say what the agent does: "agent-2 reads the orders".
