---
description: "A question with a short list of answers in a form, where the user picks 1."
tags: [advice, component]
timestamp: 2026-12-23T16:00:00Z
---

# OptionGroup

## Use it when

- The user picks 1 answer in a form, and it helps to see all answers at the same time.
- The list is short: about 2 to 6 options.

## Use something else when

- The user picks more than 1 answer: use a CheckboxGroup.
- The answer is yes or no: use a Checkbox.
- The change acts at once, with no form: use a ButtonGroup of Buttons with `pressed`.

## Needs

- A control that sends the form. A Button does not send it, so call `form.requestSubmit()`.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- `label` is the visible title, and a screen reader reads it as the name of the group.
- Tab moves to the checked option, and the arrow keys move the choice.
- After a failed send, show the message, and move the focus to its first option.
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- `required` with no word about it in `label`. The group shows no mark. Write "(required)" in the label.
- No option for "none" when that is an answer. The user cannot clear a choice.
- 2 groups with the same `name` in 1 form. The browser takes them as 1 group.
- A `message` with no `invalidLabel`. The word, such as "Invalid.", tells the state without the colour of the icon.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
