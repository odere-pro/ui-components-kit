---
description: "A button with a sun or a moon that changes the full page between the dark mode and the light mode. It keeps the choice for the next visit. For another setting, use a Checkbox or a Button."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ModeSwitch

## Use it when

- The app has the 2 modes, and the user picks one. Put it in the navigation column.
- A reader wants another mode than the system has, such as the dark mode at night.

## Use something else when

- The user turns another setting on or off: use a Button with `pressed`, or a Checkbox in a form.
- The app has one mode only: set `data-mode` on the `html` element, and use no ModeSwitch.

## Needs

- An inline script in the `head` with the text `mode.prePaint` of `@odere-pro/ui-components-kit-core`. It sets the saved mode before the page shows.

## Accessibility

- The button shows an icon alone: a sun in the dark mode, and a moon in the light mode. The label is only for a screen reader.
- A screen reader reads the label and the state: "Dark mode, toggle button, pressed". The button is pressed in the dark mode.
- The key of `shortcut` works only while the button has the focus. It is T when you do not set it.
- After a change, a screen reader reads the new state. The label does not change.

## Mistakes

- No script in the `head`. A page with a saved mode can show the other mode for a moment.
- A `label` that names the light mode or an action, such as "Light mode" or "Change the mode". The button is pressed in the dark mode, so write "Dark mode".
- A fixed `data-mode` on the `html` element. The first visit then ignores the setting of the system.
- A `shortcut` of more than 1 character. The build stops.
