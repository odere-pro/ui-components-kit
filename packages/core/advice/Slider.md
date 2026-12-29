---
description: "A form field for a value on a scale, where the exact number is not important. The value shows next to the label. For an exact number, use a Field."
tags: [advice, component]
timestamp: 2026-12-23T22:00:00Z
---

# Slider

## Use it when

- The user sets a value on a scale, and the exact number is not important, such as a share or a weight.
- The user tries some values and looks at the result after each one.

## Use something else when

- The exact number is important, or the scale has more than 100 steps: use a Field with `type="number"`.
- The scale has only a few named steps, such as small, medium and large: use an OptionGroup.
- The page shows the progress of a task: use a ProgressBar.

## Needs

- A `value` from `min` to `max` and on a `step`. The build stops for any other value.
- `valueLabel` when the number has a unit, such as "{value}%". The library holds no text.
- An `input` event when a script of the page sets the value. Without it, the text next to the label stays the same.

## Accessibility

- The keys are those of the browser: an arrow key moves the value 1 step, and Home and End go to the ends.
- A screen reader reads `label`, then the value with the text of `valueLabel`, then `help`.
- Write the ends of the scale in `help` when they are important, such as "1 to 8".
- A screen reader reads `filledLabel` with the control, before the `help`.

## Mistakes

- A Slider for a price or a date. A small move of the hand changes the number by many steps.
- A `valueLabel` with no `{value}`. The build stops.
- A request to the server at each `input` event. Listen to `change`: the browser sends it when the user lets go.
- `min` or `max` as the only check. The server must check the value too.
- `filledLabel` for a value that the user wrote, or a `help` such as "Filled by agent-2". Write who filled the value in `filledLabel`, and keep the `help`.
- The same `filledLabel` after the user changed the value. The line stays away until the text changes. Take it away with the change, and set it again when the agent fills the value again.
