---
description: "The field under a chat where the user writes to an agent, sends the text and stops the agent. For a long text in a form, use a TextArea."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Composer

## Use it when

- The user writes messages to an agent, such as "Show the late orders", and the page shows that the agent works.
- The user adds a file to a message for an agent. Set `attachLabel`.
- The user speaks a message or adds data to it. Put the buttons in the slot `buttonsContent`.
- The agent takes a message of a limited length. Set `maxLength` with `limitLabel`.

## Use something else when

- The form has 1 or more named values, such as a name: use a Field.
- The user decides on a change of the agent: use a ChangePreview.
- The agent asks for a yes or a no before a delete: use a Dialog.
- The user writes a long text in a form, and no agent answers: use a TextArea.
- The user sends a file with a form: use a FileField.
- The user looks for a page or a record by its name: use a SearchDialog.
- An agent works on 1 other control of the page: use an AgentAura.

## Needs

- A listener for `send`. It adds the message to the chat and sends `event.detail.text` to the agent.
- A script that calls `compose.setWorking(element, text)` of `@odere-pro/ui-components-kit-core` when the agent starts.
- The same call with `undefined` when the agent stops, also after an error.
- With `stopLabel` or `attachLabel`, a listener for `stop` or `attach`. The page opens the file dialog.

## Slots

- `buttonsContent`: more buttons, next to the field. Use a Button with `iconAlone`, or a Menu with `iconAlone`. Listen to each one yourself: the Composer sends no event for them. While a model writes what the user says, put an AgentAura around the microphone.

## Accessibility

- `label` is the name of the field. The placeholder goes away, so it is not enough.
- A screen reader reads each new working text. It reads nothing when the agent stops, so announce the reply.
- A status region reads `limitLabel` when the text is at its limit. Say the limit in it: "A message has 2,000 characters or less."
- Enter sends and Shift+Enter makes a new line. The focus stays in the field.

## Mistakes

- A Composer in a `form`. It is a form itself, and HTML allows no form in a form.
- No `stopLabel` when the agent can stop. A script cannot add the button later.
- A text that the page cannot send, with no `event.preventDefault()` in the listener. The field becomes empty.
- More than 2 buttons in the slot. On a phone, the field is then too narrow for a sentence. Put the other actions in a Menu.
- A working text such as "Please wait". Say what the agent does: "agent-2 reads the orders".
