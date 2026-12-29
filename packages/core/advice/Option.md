---
description: "1 radio button with its label, for a group that the page draws itself. For a plain list of answers, use an OptionGroup."
tags: [advice, component]
timestamp: 2026-12-23T16:00:00Z
---

# Option

## Use it when

- The user picks 1 answer, and the page draws the group itself, for example with a text between 2 answers.
- The page needs a field under 1 answer, such as a Field for the day under "Another day".

## Use something else when

- The answers are a plain list: use an OptionGroup. It writes the title, the help text and the message too.
- The user turns 1 thing on or off: use a Checkbox. The user cannot clear an Option.
- The change acts at once, with no form: use a Button with `pressed`.

## Needs

- A `fieldset` with a `legend` around all Options of 1 question.
- The same `name` on each Option of the question, and a different `value`.

## Accessibility

- The full row is the target: a click on the label checks the Option.
- Tab moves to the checked Option. The arrow keys move the choice.
- The `legend` names the group for a screen reader.

## Mistakes

- 2 questions with the same `name` in 1 form. The browser takes them as 1 question.
- An Option alone. The user can check it, but not clear it.
- An `id` or a `data-*` attribute for the input. It goes to the `label` element around it.
