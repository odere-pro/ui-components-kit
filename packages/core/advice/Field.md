---
description: "A form field with its label, help text and error message: a text input, or a select when it has options."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Field

## Use it when

- The user types a short text, such as a name, an address or a password.
- The user picks one option of a list. Set `options`, and the Field becomes a select.

## Use something else when

- The user turns an option on or off, or picks many options: use a Checkbox.
- The user writes a message to an agent: use a Composer.
- The user filters the rows of a table: use a FilterBar.

## Needs

- A control that sends the form. A Button does not send it, so call `form.requestSubmit()`.
- A check of the value in the page or on the server. The Field shows the `message`, and it checks nothing itself.

## Accessibility

- `label` always shows and names the control. A click on it moves the focus to the control.
- A screen reader reads the `message` and the `help` with the control.
- After a failed send, move the focus to the first invalid Field.
- Set `autocomplete` for data about the user, such as "email".

## Mistakes

- A `placeholder`. It goes to the `div` around the control and does not show. Write the example in `help`.
- `required` with no word about it in `label`. The Field shows no mark. Write "(required)" in the label.
- A `message` with no `invalidLabel`, or `type` together with `options`. The build stops.
- A `value` that is not in `options`. The build stops.
