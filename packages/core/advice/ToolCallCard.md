---
description: "What 1 tool of an agent got and what it gave back, with the state of the call. A step of a ProgressLog opens to show it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ToolCallCard

## Use it when

- The user must see what a tool got and what it gave back, such as a command and its output. Give the step of a ProgressLog a `call`.
- 1 step of the agent has an error, and the user reads the output of the tool to find the cause.

## Use something else when

- The page shows the steps of an agent: use a ProgressLog. Its prop `call` draws a ToolCallCard in the step.
- The page shows only the state: use an AgentState.
- The page shows code to copy: use a Markdown code block.

## Accessibility

- It is a group with the name of the tool. A screen reader reads the state, then each label with its text.
- A change of the state is silent. Put a text with `role="status"` outside the card to announce it.

## Mistakes

- An `output` with no `outputLabel`. The build stops.
- A code output with no `outputIsCode`. The code shows in the text font, and its columns do not line up.
- A very long output. The card shows all of it and does not scroll, so cut it first.
- A secret or personal data in `input` or `output`. The card shows each text as it is.
