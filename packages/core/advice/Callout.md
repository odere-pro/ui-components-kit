---
description: "A note, a tip or a warning in a text that the reader must not miss."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Callout

## Use it when

- One point in a text is more important than the lines around it.
- The reader needs a warning before a step.

## Use something else when

- A view, a run or a request failed: use an ErrorNote.
- The errors of a form need a list with links: use an ErrorSummary.
- The message confirms an action: use a Toast.
- A list or a view has no data: use an EmptyState.
- The text is a Markdown file: use a Markdown. It draws a Callout for a quote that starts with `[!NOTE]`.

## Slots

- `default`: the content under the label, such as a paragraph, a list or a code block.

## Accessibility

- `label` is the name of the note. A screen reader reads "note" and the label, then the content.
- The Callout is not a live region. A screen reader does not read it when a script shows it later.

## Mistakes

- A warning with no `icon`. It then shows the info icon. Set `icon` to match the word in `label`.
- A label with a title only, such as "The copy step". Start with the word: "Warning: the copy step".
- Many Callouts on one page. The reader stops to see them.
- An empty `label`, or an `icon` that is not in the list. The build stops.
