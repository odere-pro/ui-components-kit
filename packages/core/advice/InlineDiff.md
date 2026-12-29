---
description: "The changed lines of 1 file, where the user accepts or rejects each part and can undo each decision. A ChangePreview has 1 decision for the full change."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# InlineDiff

## Use it when

- An agent changed a file, and the user reviews each part of the change, such as 3 of 5 new lines.
- A ReviewPanel shows the changes of 1 file. Put the InlineDiff in its slot `changes`.

## Use something else when

- The change did not happen yet, and it is 1 decision: use a ChangePreview.
- The task changes more than 1 file: use a ReviewPanel around the InlineDiffs.
- The page shows code with no decision: use a Markdown code block.

## Needs

- A listener for `accept`, `reject` and `undo`. `event.detail.id` is the `id` of the part.
- A listener for `acceptAll`. It has no detail, and no `accept` comes for each part.
- A page that renders again gives each saved choice in `decision` of its part.

## Accessibility

- After a decision, the focus moves to Undo, and a screen reader reads the decision and the count.
- A screen reader reads `texts.added` or `texts.removed` before a changed line. It does not read the sign.
- With no script, the lines and the decisions show, and the buttons do not.

## Mistakes

- No listener for `acceptAll`. The parts look accepted, but the page saves nothing.
- 2 parts with the same `id`, or an empty list of parts. The build stops.
- A `texts.count` without `{reviewed}` or `{total}`. The build stops.
- More than 1 InlineDiff in view. Each has a seal button, so show 1 file at a time.
