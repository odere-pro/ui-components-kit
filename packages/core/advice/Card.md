---
description: "A block for 1 item of a page, with a title, a text, more content and its buttons. Use it when no other component fits the item."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Card

## Use it when

- One item has a title, a short text and its own actions, such as a run or a report.
- No other component fits the item.

## Use something else when

- The item is a task of an agent: use a TaskCard.
- The item is a planned change that the user approves: use a ChangePreview.
- Many items have the same fields: use a Table or a DataTable.
- The item is one figure: use StatTiles.
- Several Cards sit next to each other, or the user moves them: put them in a CardGrid.
- The block is a topic of a document: use a Section.
- The block holds the navigation and the content of a full screen: use a Frame.
- The text is only a label above a heading of your own: use a Kicker.

## Slots

- `default`: more content under the text, such as a Badge or a code block.
- `actions`: the Buttons and the Links of the item, in one row. The row does not print.

## Accessibility

- The Card is an `article`, and `title` is its name.
- Set `level` so that the headings of the page keep their order. It is 3 when you do not set it.
- The Card is not a control. Tab moves only to the controls in it.

## Mistakes

- A Card in a Card, or a Card around each block of the page. Use space and a heading.
- A click on the whole Card. Put a Link or a Button in the slot `actions`.
- A `level` of 1. The build stops, because a level is from 2 to 6.
