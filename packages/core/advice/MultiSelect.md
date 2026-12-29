---
description: "A form field for several choices of a fixed list in a small space. A button shows a summary and opens a panel of check boxes."
tags: [advice, component]
timestamp: 2026-12-23T15:10:00Z
---

# MultiSelect

## Use it when

- The user picks more than one option, and the page has no space for the full list, such as in a row of filters.
- The list is long, such as 30 countries, and the user picks a few of them.

## Use something else when

- The list has only a few options, and the page has the space: use a CheckboxGroup. The user then sees each option with no press.
- The user picks 1 option: use a Select.
- A word that is not in the list is permitted: use a TagField.
- The panel holds more than check boxes: use a Popover.
- The user writes a text and takes 1 suggestion: use an Autocomplete.
- The value is 1 text that the user types: use a Field.

## Needs

- `noneLabel` and `countLabel`. The library holds no text. `{count}` in `countLabel` is the number of choices.
- A server that reads each value with the same name, such as `form.getAll('store')`.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- The name of the button is the label and the summary. Write a summary that makes sense after the label: "Stores 2 stores".
- Space turns a box on or off, and the panel stays open. Escape closes it and keeps the choice.
- With no script, the check boxes show on the page in place of the button.
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- `required` with no `requiredMessage`. The user then reads the text of the browser, which speaks of 1 box.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
- `required` with no word about it in `label`. The MultiSelect shows no mark. Write "(required)" in the label.
- A check of `required` in the browser only. With no script, no check runs. Check it on the server too.
- A `countLabel` with no `{count}`, or a value in `values` that is no option. The build stops.
- A script that sets `checked` on a box. The summary changes only after a `change` event, so send one.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
