---
description: "A form field for 1 choice of a longer list in a small space, on the native select of the browser. An OptionGroup shows all answers at the same time."
tags: [advice, component]
timestamp: 2026-12-23T15:10:00Z
---

# Select

## Use it when

- The user picks 1 option of many in a form, such as a store or a language.
- The page has no space to show each option.
- The control stands in a cell of a table, and the row and the column say what it does. Set `labelHidden`, and name the object in `label`, such as "Store of order 2184".

## Use something else when

- The list has only a few options, and the page has the space: use an OptionGroup. The user then sees each option.
- The user picks more than one option: use a MultiSelect.
- The list is too long to read, or a text of the user is permitted: use an Autocomplete.
- The list holds actions: use a Menu.
- The user turns 1 option on or off: use a Checkbox.
- The value is a text that the user types: use a Field.
- The choice shows fewer rows of a table: use a FilterBar.

## Needs

- A Button with `submit`, which sends the form.
- A check of the value on the server. The Select shows the `message`, and it checks nothing itself.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- `label` names the control, also with `labelHidden`. A click on it moves the focus to the control.
- A screen reader reads the `message` and the `help` with the control.
- After a failed send, move the focus to the first invalid field.
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- `labelHidden` in a form. The user then sees a control with no name.
- `required` with a first option that has a value. The browser then never refuses the form. Give the first option an empty value: `{ value: '', label: 'Choose a store' }`.
- `required` with no word about it in `label`. The Select shows no mark. Write "(required)" in the label.
- A `value` that is not in `options`, or 2 options with the same value. The build stops.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
- A page that changes when the user picks an option. Let the user send the form.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
