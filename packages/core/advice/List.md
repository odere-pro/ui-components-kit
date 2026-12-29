---
description: "The items of a text: short facts with bullets, steps with numbers, or tasks that show if they are done. The user cannot change an item."
tags: [advice, component]
timestamp: 2026-12-23T21:05:00Z
---

# List

## Use it when

- A text has 2 or more short facts of 1 kind, such as what is in the box.
- The reader does steps in an order: set `numbered`.
- The reader sees which tasks are done and which are open, and does not change them.

## Use something else when

- The user turns the items on and off: use a CheckboxGroup.
- Each item has 2 or more values: use a Table.
- The items are the steps of an agent: use a ProgressLog.
- The items are links to the Sections of a page: use a Toc.
- The text is a Markdown file: use a Markdown. It draws each list with a List.
- Each item is a block with its own content, such as a chart: use a CardGrid.

## Slots

- `itemsContent`: the items as `li` elements, for an item with a Link, code, strong text or a List of a deeper level. Leave `items` out.

## Accessibility

- The List is a native `ul` or `ol`. A screen reader reads the count of the items.
- `doneLabel` and `openLabel` say the state of a task. The box is a drawing, so give the 2 words.
- The box is not a control. The reader cannot press it.

## Mistakes

- Numbers for items with no order. The reader then looks for the first step.
- An item of 1 List that is a sentence next to an item that is 1 word. Give each item the same form.
- `start` with no `numbered`. It has no effect.
- A task with no `doneLabel` or no `openLabel`, or an item with an empty `text`. The build stops.
- A List with no item. It shows nothing, so leave it out.
