---
description: "1 change that an agent plans, shown as a diff with Apply and Discard. Nothing happens before the user decides, and the decision is for the full change."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ChangePreview

## Use it when

- An agent wants to change a file or a setting, such as the time limit of a server, and the user decides first.
- The change is 1 decision: apply all of it or nothing.

## Use something else when

- The agent made the change already, or the user decides on each part: use an InlineDiff.
- The task changes more than 1 file: use a ReviewPanel with InlineDiffs.
- The user confirms an action with no diff, such as a delete: use a Dialog.
- The item is a block with no change to decide on: use a Card.
- The user writes to the agent: use a Composer.

## Needs

- A listener for `apply` that does the change, and a listener for `discard`. The ChangePreview changes nothing itself.
- The events have no detail. With more than 1 ChangePreview, read the `id` of `event.target`.
- A page that renders again gives the saved choice in `decision`. Then no button shows.

## Accessibility

- After a decision, the focus moves to the heading, and a screen reader reads the word of the decision.
- The title is always an `h3`. Put it under an `h2` of the page.
- With no script, the change shows and the 2 buttons do not.

## Mistakes

- More than 1 ChangePreview that waits on a page. Each has a seal button, and a page has 1.
- A Dialog after Apply. The user has decided, so do not ask again.
- A change that is not allowed, with no `event.preventDefault()` in the listener. The card then says "Applied".
- A `+` or a `-` at the start of a line text. The card adds the sign, so it shows 2 times.
