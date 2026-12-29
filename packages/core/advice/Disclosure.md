---
description: "A short label that shows and hides 1 block of more detail in its place in the page. The text under it moves down, and nothing lies over the page."
tags: [advice, component]
timestamp: 2026-12-28T23:10:00Z
---

# Disclosure

## Use it when

- The user wants to read the main point first, and the detail only when they need it.
- A detail that few users need takes much space, such as how a value was found.
- A page has a list of questions, and each answer opens under its question. Give each Disclosure the same `name`, and 1 answer is open at a time.

## Use something else when

- Each user needs the text, or it holds the only place of an action: show it on the page.
- The text is an error: use an ErrorNote.
- The content opens on top of the page, next to its control: use a Popover.
- The label opens a list of actions: use a Menu.
- The label opens the list of the sections of a part: use a PartMenu.
- The block holds the steps of an agent: use a ProgressLog.
- The user switches between several views of the same rank: use Tabs.

## Slots

- `default`: the block that opens. It gets no type role: the text has the look of the page around it.

## Accessibility

- `label` is the text of the control. Name the content: "How the total is counted", not "More".
- The part is a native `details`, so it works with no script, and the search of the browser finds a text in a closed block.
- The label is not a heading. For a title that must be in the outline of the page, use a Section with a Disclosure in it.

## Mistakes

- A listener for `toggle` on a parent. The event does not bubble, so listen on the Disclosure.
- A page that writes `open` again after each change. After the first render, the browser owns the state.
- A text that must print in a closed block. It stays closed on paper.
