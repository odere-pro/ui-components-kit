---
description: "The name of an agent with the bot icon and the word Agent. It tells which agent did the work, and it tells no state."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# AgentLabel

## Use it when

- The page shows the work of an agent, such as a log or a review. Put the AgentLabel at the start.
- More than 1 agent works, and the user must know which one.

## Use something else when

- An agent wrote the text under it: use a ProvenanceBadge.
- A card needs the state and the run time in the same quiet line: use an AgentLine.
- The user must see what the agent does now: use an AgentState. It can stand next to the AgentLabel.
- The card needs the name and the state of a task with a branch: use a TaskCard. Give the name in `agent`.

## Accessibility

- A screen reader reads the name, then the word. The icon has no text.
- It is not a heading and not a control. Give the part of the page a heading of its own.

## Mistakes

- An empty `agent` or `label`. The build stops.
- The name of the agent also in `label`. Give the word for the role there, such as "Agent".
- An AgentLabel for a person. The bot icon tells the user that an agent did the work.
