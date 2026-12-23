---
description: "A button above a code block that copies its text and tells the user the result."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# CopyButton

## Use it when

- The page shows a command or a piece of code that the user pastes in another place.

## Use something else when

- The code is in a Markdown file: use a Markdown. It puts a CopyButton on each code block.
- The text to copy is not on the page: use a Button with your own script.

## Needs

- A `pre` element in the slot. The button copies the text of the first one.
- A page on HTTPS or on localhost. On another page the browser gives no copy function, and the button shows `error`.

## Slots

- `default`: the code block, as a `pre` element with a `code` element in it.

## Accessibility

- A screen reader reads the result after each copy.
- With 2 or more CopyButtons on a page, give each one a `description`, such as "the install command".
- Write in `error` what the user can do: "Select the text".

## Mistakes

- A slot with no `pre` element. The button stays hidden.
- A colon at the end of `errorLabel`. The button adds it: "Error: Select the text".
- 2 code blocks in one CopyButton. It copies only the first one.
