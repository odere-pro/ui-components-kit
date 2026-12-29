---
description: "A text field that suggests options while the user types, for 1 value of a list that is too long to read. A text that is not in the list can be permitted."
tags: [advice, component]
timestamp: 2026-12-23T15:10:00Z
---

# Autocomplete

## Use it when

- The user writes a text that is often one of a known list, such as a city or a repository.
- The list is too long to read in a Select.

## Use something else when

- The user can read the full list, and only its options are permitted: use a Select.
- The user picks more than one option: use a MultiSelect.
- The user gives several texts, and a new one is permitted: use a TagField.
- No list exists: use a Field.
- The user goes to a page or a record, and gives no value: use a SearchDialog.

## Needs

- `emptyLabel` and `countLabel`. The library holds no text. `{count}` in `countLabel` is the number of options.
- For options from a server, a script that puts `option` elements in the `datalist` of the part. The open list follows.
- With `optionsOnly`, a check on the server too. With no script, no check runs.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- The focus stays in the input. The arrow keys mark an option, Enter takes it, and Escape closes the list.
- A screen reader hears the number of options after each change.
- The filter ignores the case and the accents.
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- `optionsOnly` with no `unknownMessage`. The user then reads `emptyLabel`, which does not say what to do.
- A `message` or `optionsOnly` with no `invalidLabel`. The error then has only the icon in front of it.
- An option with a value that differs from its text. The form sends the text. Look the value up on the server, or use a Select.
- `options` with the same text 2 times. The build stops.
- An option as an action or a link. Use a Menu or a Link.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
