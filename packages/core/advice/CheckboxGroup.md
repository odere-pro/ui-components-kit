---
description: "A question of a form with a short list of answers that are all in view, where the user picks as many as needed. A MultiSelect asks the same in less space."
tags: [advice, component]
timestamp: 2026-12-23T16:00:00Z
---

# CheckboxGroup

## Use it when

- The user picks more than 1 answer in a form, such as the stores of a report.
- The list is short, and it helps to see all answers at the same time.

## Use something else when

- The user picks 1 answer: use an OptionGroup.
- There is only 1 thing to turn on or off: use a Checkbox.
- The user filters the rows of a table: use a FilterBar.
- The list is long, or the page has no space for it: use a MultiSelect.
- The user can add a word that is not in the list: use a TagField.
- The Buttons act at once, with no form: use a ButtonGroup.
- The page only shows which tasks are done: use a List.

## Needs

- A Button with `submit`, which sends the form.
- For at least 1 answer, a check of the page. Call `setCustomValidity` on the first box while no box is checked, and check again on the server.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- `label` is the visible title, and a screen reader reads it as the name of the group.
- Each box is a tab stop, and Space turns it on or off.
- After a failed send, show the message, and move the focus to its first box.
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- `required` on each box in your own markup. The browser then wants all of them. The group has no such prop.
- `form.get(name)` on the server or in a script. It gives only the first value. Use `getAll(name)`.
- A need for at least 1 answer that shows only after the send. Write "(1 or more)" in the label.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
