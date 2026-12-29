---
description: "A short command of 1 line in a sentence, that the user copies with 1 press on it. For a code block, use a CopyButton."
tags: [advice, component]
timestamp: 2026-12-29T00:05:00Z
---

# InlineCommand

## Use it when

- A sentence, a list item or a cell names a command of 1 line that works as it is, such as `make check`.
- A table of commands lists 1 command in each row, and the user copies the one that they need.

## Use something else when

- The command is the main point of the step, has 2 lines or more, or is longer than 40 characters: use a CopyButton with a code block.
- The code is a name, such as a file or a prop: use `code`.
- The press starts an action: use a Button.
- The text is a key that the user presses, not a command to copy: use a Kbd.

## Needs

- A page on HTTPS or on localhost. On another page the browser gives no copy function, and the command shows `error`.
- With no script, the page shows the command as code and no control.

## Accessibility

- A screen reader reads `label`, then the command, such as "Copy make check".
- A screen reader reads `done` or the fault after each press. The focus stays on the command.
- Write in `error` what the user can do: "Select the text".

## Mistakes

- A command with a part that the reader must replace, such as `<name>`. The copied text then does not work.
- A `label` that repeats the command. The screen reader then reads it 2 times.
