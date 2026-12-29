---
description: "A button in the corner of a code block that copies the full block and tells the user the result. For a short command in a sentence, use an InlineCommand."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# CopyButton

## Use it when

- The page shows a command or a piece of code that the user pastes in another place.
- A step of a guide has a command of 2 lines or more, or a file such as a config.

## Use something else when

- The command is short and in a sentence: use an InlineCommand.
- The code is in a Markdown file: use a Markdown. It puts a CopyButton on each code block.
- The text to copy is not on the page: use a Button with your own script.
- The page shows the keys of a shortcut: use a Kbd.

## Needs

- A `pre` element in the slot. The button copies the text of the first one.
- A page on HTTPS or on localhost. On another page the browser gives no copy function, and the button shows `error`.
- `language`, when a page shows code in more than 1 language. The button does not copy it.
- `labelHidden`, in a cell of a Table. The button then shows only its icon, and a screen reader reads the label.
- No place of its own: the button is in the top right corner of the block, and it covers no code. When the copy fails, it moves under the block.

## Slots

- `default`: the code block, as a `pre` element with a `code` element in it. For a colour, put a word in a `span` with `data-code` and the value `option`, `name`, `string` or `comment`. The page finds these words. The component does not.

## Accessibility

- A screen reader reads the result after each copy.
- With 2 or more CopyButtons on a page, give each one a `description`, such as "the install command".
- The colours of the code are a help. The code must have the same meaning in 1 colour.
- Write in `error` what the user can do: "Select the text".

## Mistakes

- A slot with no `pre` element. The button stays hidden.
- A colon at the end of `errorLabel`. The button adds it: "Error: Select the text".
- 2 code blocks in one CopyButton. It copies only the first one.
