---
description: "A card for 1 task of an agent with its state, age, branch and diff size. Its button opens the review, and the card is not the review."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# TaskCard

## Use it when

- The page lists the tasks of 1 or more agents, and the user picks one to review, such as the one that waits for input.
- Each task has a branch and a diff. The card needs both.
- More than 1 agent works. Give the name in `agent`, such as "agent-2".

## Use something else when

- The item is not a task of an agent, or it has no branch: use a Card.
- The user compares many tasks by their values: use a DataTable with a FilterBar.
- The page shows only the state: use an AgentState.
- The card is your own, and a quiet line tells the state of the agent: use an AgentLine.
- The page shows the review of the task: use a ReviewPanel.
- The page only names the agent: use an AgentLabel.

## Needs

- A listener for `review` that opens the ReviewPanel of the task. The event has no detail.
- An attribute such as `data-task` on each card, so the listener knows the task from `event.target`.
- To change the state with no new page, call `stateChange.setAgentState(places, { state, label })` of `@odere-pro/ui-components-kit-core`. `places` can be a list of TaskCards and AgentStates together.

## Accessibility

- The title is always an `h3`. Put the list under an `h2` of the page.
- The button is the only control, and its description is the title. So "Open the review" is clear on each card.
- The words in `texts` are for a screen reader. Only `texts.filesChanged` shows on the page.

## Mistakes

- An `agent` with no `texts.agent`. The build stops, because a screen reader needs the word before the name.
- A `filesChanged` with no `{count}` in `texts.filesChanged`. The build stops.
- A negative number in `removed`. The build stops, because the card adds the sign.
- The text "in {count} files" for 1 file. Give a different text for 1.
- A click on the whole card. Only the button takes the focus, so the keyboard cannot use the card.
