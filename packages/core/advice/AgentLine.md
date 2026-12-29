---
description: "A quiet line above the title of a card: the word Agent, the state in words and the run time. An AgentState is stronger, for a row where the state is the main fact."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# AgentLine

## Use it when

- A card or an article shows the work of an agent, such as a summary that waits for an answer. Put the AgentLine above its title.
- The state must show, but another part of the card is more important.

## Use something else when

- The state is the main fact, as in a list of tasks: use an AgentState or a TaskCard.
- The page shows the name of the agent in body text: use an AgentLabel.
- The card is a ChangePreview: give it the prop `agentLine`. It draws the line and keeps the state correct.
- An agent works on 1 control: use an AgentAura.

## Accessibility

- The line shows in uppercase by style only. Write "Agent", so a screen reader reads a word.
- It is a paragraph, not a heading. The card needs a heading of its own.
- A change of the state is silent. Put a text with `role="status"` on the page to announce it.

## Mistakes

- A `state` that is not one of the 4 values, such as "running". The build stops.
- A `stateLabel` that does not match `state`. Nothing checks it, and the error icon then shows next to a wrong word.
- A raw number in `time`. The page formats the time, such as "12.4 s".
