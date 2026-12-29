---
description: "The steps of an agent in a list, where the user opens a step to see its tool call. A WorkSummary is the 1 line with the totals that opens it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ProgressLog

## Use it when

- The user wants to see what the agent did, step by step, such as "Read the orders" and "Ran the tests".
- The steps have a state, a command or a run time.

## Use something else when

- 1 line with the totals is enough: use a WorkSummary. It can open the ProgressLog.
- The page shows only the current step: use an AgentState with `step`.
- The user must see the input and the output of a step: give the step a `call`. The log draws a ToolCallCard.
- The share of the work that is done is known: use a ProgressBar.
- The block has no steps of an agent, only more detail: use a Disclosure.
- An agent works on 1 control: use an AgentAura.
- The items are the steps of a text that the reader does: use a List.

## Needs

- `open`, or a WorkSummary and a listener that shows the log. Without `open` the log is hidden.
- A new render for each new step. The log has no script that adds a step.

## Accessibility

- `label` is the name of the list for a screen reader. It does not show on the page.
- Each row is a native `summary`: Enter and Space open it.
- A new state is silent. Put a text with `role="status"` outside the log to announce it.

## Mistakes

- No `open` and no control that shows the log. The user sees nothing.
- A step with no `call`. The row still opens, but it shows nothing under it.
- The `state` of the log as the only sign of the result. It does not show, so add an AgentState.
- An empty `command` or `duration`. The build stops. Leave it out when there is no value.
