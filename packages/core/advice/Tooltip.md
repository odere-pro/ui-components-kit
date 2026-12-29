---
description: "A text hint of 1 short sentence for 1 control, on hover and on keyboard focus. A finger cannot open it, so it holds nothing that the user must read."
tags: [advice, component]
timestamp: 2026-12-23T13:00:00Z
---

# Tooltip

## Use it when

- A control needs 1 short sentence more, such as what a button with an icon alone does, or its shortcut.
- The users who come each day want the shortcut of a control, such as "⌘ S" on the Button "Save".

## Use something else when

- The user must read the text: put it on the page, such as in the `help` of a Field. A finger cannot hover.
- The hint holds a link, a button or more than 1 sentence: use a Popover.
- Only a screen reader needs the words: use a VisuallyHidden.

## Slots

- `default`: 1 control, such as a Button or a Link.

## Accessibility

- The control gets the hint as its description. A screen reader reads the name of the control first.
- The hint shows on hover and on keyboard focus. Escape closes it, and the focus stays.

## Mistakes

- A `text` that repeats the label of the control. A screen reader then reads it 2 times.
- A Menu or a Popover in the slot. The list or the panel opens at the same place as the hint.
- A plain text in the slot. The hint needs a control that can have the focus.
