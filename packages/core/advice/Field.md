---
description: "A form field for 1 short value that the user types: a text, a number, a day or a time. It has a label, a help text and an error message."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Field

## Use it when

- The user types a short text, such as a name, an address or a password.
- The user gives a number, a day or a time. Set `type` to `number`, `date`, `time` or `datetime-local`.
- The user types a password. Set `type` to `password`, and `showLabel` to the name of the button that shows the text, such as "Show password".
- The control stands in a cell of a table, and the row and the column say what it does. Set `labelHidden`, and name the object in `label`, such as "Pieces of the wool blanket".

## Use something else when

- The text has more than 1 line: use a TextArea.
- The user sends a file: use a FileField.
- The user picks 1 option of a short list: use a Select. For more than one option, use a MultiSelect.
- The text is often one of a known list: use an Autocomplete.
- The user gives several short texts in 1 field: use a TagField.
- The user turns an option on or off: use a Checkbox.
- The user writes a message to an agent: use a Composer.
- The user filters the rows of a table: use a FilterBar.
- The user sets a value on a scale, and the exact number is not important: use a Slider.
- The user looks for a page or a record from any place of the app: use a SearchDialog.
- The control needs a hint, not a help text that each user reads: use a Tooltip.
- A request failed, not a value: use an ErrorNote.
- A form has more than 1 error: add an ErrorSummary at its top. Each Field keeps its own message.

## Needs

- A Button with `submit`, which sends the form.
- A check of the value in the page or on the server. The Field shows the `message`, and it checks nothing itself.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.
- To show that an agent filled the value, set `filledLabel`, which can be empty, and call `filledLine.setFilled(control, text)` of `@odere-pro/ui-components-kit-core` after the new value.

## Accessibility

- `label` names the control, also with `labelHidden`. A click on it moves the focus to the control.
- A screen reader reads the `message` and the `help` with the control.
- After a failed send, move the focus to the first invalid Field, or use an ErrorSummary, which moves it.
- Set `autocomplete` for data about the user, such as "email".
- The button of `showLabel` says if the text shows. Its name stays the same, so do not write "Show or hide".
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- `labelHidden` in a form. The user then sees a control with no name.
- `type` with `number` for a code, such as a post code or a card number. The browser drops a 0 at the start. Use `text`.
- A `min`, a `max` or a `step` for a text, or a `value` such as `24/12/2026`. The build stops. Write `2026-12-24`.
- A `placeholder`. It goes to the `div` around the control and does not show. Write the example in `help`.
- `required` with no word about it in `label`. The Field shows no mark. Write "(required)" in the label.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
