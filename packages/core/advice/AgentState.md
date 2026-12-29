---
description: "The state of an agent in words with a colour mark: working, waiting for input, error or done. It tells what 1 agent does now, not the steps before it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# AgentState

## Use it when

- The user must see at a glance if an agent works, waits for input, failed or is done.
- The agent works on a known step. Give the step in `step`, such as "Reads the order list".

## Use something else when

- The result of a check or an order needs a mark: use a Badge.
- The share of the work that is done is known: use a ProgressBar.
- The page lists each step of the agent: use a ProgressLog.
- The state is for a card with a quieter look: use an AgentLine.
- The row tells how the app is, not what 1 agent does: use a StatusBar.
- The agent works on 1 control of the page: use an AgentAura.
- The text only names the agent: use an AgentLabel.
- The agent is done, and the user wants the totals: use a WorkSummary.
- The user reads the input and the output of a tool: use a ToolCallCard in a ProgressLog.
- The list shows tasks with a branch and a diff to review: use a TaskCard.

## Needs

- To change the state with no new page, call `stateChange.setAgentState(places, { state, label, step })` of `@odere-pro/ui-components-kit-core`. `places` can be a list of AgentStates and TaskCards together.

## Accessibility

- A screen reader reads the label and the step as plain text. The mark and the icon have no text.
- A change of the state is silent. Put a text with `role="status"` on the page to announce it.

## Mistakes

- A `label` that does not match `state`. Nothing checks it, and the colour then tells a different state.
- The state `working` only after the first result. Set it when the task arrives, so the user sees that the agent has it.
- A state `working` for a page part that loads data. The 4 states are for an agent.
- An empty `label` or `step`. The build stops. Leave `step` out when there is no step.
