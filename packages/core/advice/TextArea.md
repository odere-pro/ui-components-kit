---
description: "A form field for a text of more than 1 line, such as a reason or a comment. For a message to an agent, use a Composer."
tags: [advice, component]
timestamp: 2026-12-23T19:40:00Z
---

# TextArea

## Use it when

- The user writes a text of more than 1 line in a form, such as a reason, a comment or an address.
- The user can paste a long text, such as the rows of a list.

## Use something else when

- The text has 1 line: use a Field.
- The user writes a message to an agent: use a Composer.
- The page shows a text that nobody can change: use a Markdown or a plain paragraph.
- The user sends the text as a file: use a FileField.
- The user adds several short words: use a TagField.

## Needs

- A Button with `submit`, which sends the form.
- A check of the value on the server. The TextArea shows the `message`, and it checks nothing itself.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- `label` always shows and names the control. A click on it moves the focus to the control.
- A screen reader reads the `message` and the `help` with the control.
- After a failed send, move the focus to the first invalid field.
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- A `placeholder`. It goes to the `div` around the control and does not show. Write the example in `help`.
- `rows` with 1. The build stops. Use a Field.
- `required` with no word about it in `label`. The TextArea shows no mark. Write "(required)" in the label.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
- A limit of the length that shows only after the send. Write it in `help`.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
