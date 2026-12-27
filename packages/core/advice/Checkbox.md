---
description: "A box that turns one option of a form on or off, or picks many options of a group."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Checkbox

## Use it when

- The user turns on an option in a form, and the form sends it later.
- The page draws a group of boxes itself. For a plain list, use a CheckboxGroup.
- A box above a group chooses each option or none. Set `indeterminate` while a part of the group is chosen.
- A row of a table needs a box to choose it. Set `labelHidden`.

## Use something else when

- The change acts at once, with no form: use a Button with `pressed`.
- The user picks one option of a list: use a Select.
- The user picks more than one option of a list: use a CheckboxGroup.
- The user filters the rows of a table: use a FilterBar.

## Needs

- A `fieldset` with a `legend` around the boxes of one group.
- A control that sends the form. A Button does not send it, so call `form.requestSubmit()`.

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
