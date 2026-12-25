---
description: "A form field for a short text, a number, a day or a time, with its label, help text and error message."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Field

## Use it when

- The user types a short text, such as a name, an address or a password.
- The user gives a number, a day or a time. Set `type` to `number`, `date`, `time` or `datetime-local`.

## Use something else when

- The text has more than 1 line: use a TextArea.
- The user sends a file: use a FileField.
- The user picks 1 option of a short list: use a Select. For more than one option, use a MultiSelect.
- The text is often one of a known list: use an Autocomplete.
- The user turns an option on or off: use a Checkbox.
- The user writes a message to an agent: use a Composer.
- The user filters the rows of a table: use a FilterBar.

## Needs

- A control that sends the form. A Button does not send it, so call `form.requestSubmit()`.
- A check of the value in the page or on the server. The Field shows the `message`, and it checks nothing itself.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- `label` always shows and names the control. A click on it moves the focus to the control.
- A screen reader reads the `message` and the `help` with the control.
- After a failed send, move the focus to the first invalid Field.
- Set `autocomplete` for data about the user, such as "email".

## Mistakes

- `type` with `number` for a code, such as a post code or a card number. The browser drops a 0 at the start. Use `text`.
- A `min`, a `max` or a `step` for a text, or a `value` such as `24/12/2026`. The build stops. Write `2026-12-24`.
- A `placeholder`. It goes to the `div` around the control and does not show. Write the example in `help`.
- `required` with no word about it in `label`. The Field shows no mark. Write "(required)" in the label.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
