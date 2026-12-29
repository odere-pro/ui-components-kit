---
description: "A small mark above a text that says which agent wrote it, such as Written by agent-2. An AgentLabel names the agent of a log or a review."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ProvenanceBadge

## Use it when

- An agent wrote a text on the page, such as a reply, a summary or a description.
- Texts of an agent and of a person are on the same page.

## Use something else when

- The user wrote the text in a chat: use a ChatBubble.
- The page names the agent of a log or a review, not of a text: use an AgentLabel.
- The mark tells a result or a category: use a Badge.

## Needs

- The text of the agent under it, in the colour `--ui-color-muted`. The badge does not style the text.

## Accessibility

- Put the badge before the text in the page, so a screen reader reads the writer first.
- To link the 2, give the badge an `id`, and give the text `aria-describedby` with this `id`.

## Mistakes

- 1 badge for a page with texts of an agent and of a person. Put a badge above each text of an agent.
- The name of the agent in `label`. The words go in `label`, and the name goes in `agent`.
- An empty `label` or `agent`. The build stops.
