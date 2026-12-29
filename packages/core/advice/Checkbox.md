---
description: "A box that turns 1 option of a form on or off. The form sends it later, and nothing changes at the press."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Checkbox

## Use it when

- The user turns on an option in a form, such as "Send me a copy", and the form sends it later.
- The page draws a group of boxes itself. For a plain list, use a CheckboxGroup.
- A box above a group chooses each option or none. Set `indeterminate` while a part of the group is chosen.
- A row of a table needs a box to choose it. Set `labelHidden`.

## Use something else when

- The change acts at once, with no form: use a Button with `pressed`.
- The user picks one option of a list: use a Select.
- The user picks more than one option of a list: use a CheckboxGroup.
- The user filters the rows of a table: use a FilterBar.
- The user gives a text, a number or a day: use a Field.
- The user picks 1 answer of a few: use an OptionGroup, or an Option in a group that the page draws.
- The user changes the dark and the light mode: use a ModeSwitch.

## Needs

- A `fieldset` with a `legend` around the boxes of one group.
- A Button with `submit`, which sends the form.

## Accessibility

- The full row is the target: a click on the label turns the box on or off.
- Space turns the box on or off.
- The `legend` names the group for a screen reader.
- With `indeterminate`, a screen reader reads "mixed" or "partly checked".
- With `labelHidden`, a screen reader still reads the `label`. Name the object in it: "Choose order 2184".

## Mistakes

- A group with one `name` and no `value`. The form sends "on" for each box, so you cannot tell which one.
- A form handler that waits for a value of an empty box. The browser sends nothing for it.
- `required` with no word about it in `label`. The Checkbox shows no mark. Write "(required)" in the label.
- `indeterminate` that stays on after each option is chosen. Compute it again at each change: some are chosen, but not all.
- `labelHidden` in a form. The user then sees a box with no text.
- An `id` or a `data-*` attribute for the input. It goes to the `label` element around it.
