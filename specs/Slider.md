---
description: "The spec of the Slider: one native range input with its label, its value and its help text."
tags: [spec, component]
timestamp: 2026-12-23T22:00:00Z
---

# Slider

Bottom line: a Slider is one form field for a value on a scale. It is the native range input, and it shows its value next to the label.

## Purpose

- The user sets a value when the exact number is not important (K-4). For an exact number, use a [Field](Field.md) of the type `number`.
- The label, the help text and the space around them are those of the Field.
- The value is always visible as a text, so the place of the thumb is never the only sign (Web Content Accessibility Guidelines (WCAG) 1.4.1).
- A script writes the text of the value at each move of the thumb, after a reset of the form, and when the browser puts an old value back. With no script, the first text is correct, and it does not follow the thumb.
- The user drags the thumb, or presses on a place of the track. The keys do the same, so a drag is never necessary (WCAG 2.5.7).
- The Slider works in a native `form`. The form sends the number alone, without the text of `valueLabel`.
- A Slider always has a value on its scale. So it has no `required`, no `message` and no state invalid. A limit that changes goes into `min` and `max`.
- Keyboard: Tab moves to the control. An arrow key moves the value 1 step. Home and End go to the ends of the scale. These keys come from the browser.
- Screen reader: it reads the label, the value with its text (`aria-valuetext`) and the help text. The `output` has `aria-live="off"`, so the reader does not say each value 2 times.
- The Slider writes no `style` attribute and no inline event handler. Each text comes from a prop.
- `filledLabel` shows who filled the value, above the help text. The line goes away when the user changes the value. The [Field](Field.md) tells how it works in each library.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label` |
| value | `output` | `value` | The value of the control as a text, at the end of the line of the label |
| box | `div` | `box` | Holds the control |
| control | `input` of the type `range` | `control` | The native element with the track, the filled part and the thumb |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- The track, the filled part and the thumb have no `data-part`, because the browser makes them.
- The Slider has no slot. It fills the width of its container.
- The value takes 40% of the width at most. A long label, a long value and a long help text wrap.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `value` | `number`, required | None | The first value. After the first render, the native element owns it |
| `min` | `number` | 0 | The start of the scale |
| `max` | `number` | 100 | The end of the scale |
| `step` | `number` | 1 | The distance between 2 values |
| `valueLabel` | `string` | The number alone | The text of the value, with `{value}` in the place of the number, such as "{value}%" |
| `help` | `string` | No value | The help text under the control |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `disabled` | `boolean` | No value | The native `disabled` attribute. The form then sends no value |

- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- The Slider sends no event of its own. The page listens to the native `input` and `change` events. A script that sets the value sends an `input` event too, or the text stays the same.
- Core refuses an empty `label` or `name`, a `max` that is not more than `min`, a `step` that is not above 0, and a `valueLabel` with no `{value}`.
- Core refuses a `value` that is not from `min` to `max` or not on a step. The browser would change it, and the first text would be wrong.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The control takes a value | The filled part and the thumb are ink, and the rest of the track has the control colour (Q-1). No seal (C-3) |
| hover | The pointer is over the control | No change, as the [Field](Field.md) (K-4) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the control (L-4, K-2) |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control (K-2, K-4). The value and the help text keep their colour, so the user can read them |
| print | The page prints | The track and the thumb are ink (C-8). The place of the thumb and the text give the value |

- In forced colours, the browser draws its own range input in the colours of the system.
- In an [AgentAura](AgentAura.md), the aura follows the box around the control, because the control has no edge of its own.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the filled part and the thumb |
| `color.subtle` | `--ui-color-subtle` | The control colour | K-4, L-4 | The rest of the track |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text, the line of the agent |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px out | L-4 | The ring |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control and of the target of the thumb |
| `space.1` | `--ui-space-1` | 3 px | L-3 | The height of the track |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the help text, and the free space of the thumb at each end of the track |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control |
| `space.4` | `--ui-space-4` | 13 px | L-3 | The label to the value |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners of the ring |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label, the size of the thumb, and the value and the help text |

- The thumb is a circle of 16 px, as a check box. Its target is 26 by 34 px.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label`, `output` and range `input`, which has the role `slider`. `aria-describedby` names the help text (WCAG 1.3.1, 3.3.2, 4.1.2). A move changes only the value and its text (WCAG 3.2.2) |
| DS-2 | The thumb and the filled part have the contrast of text. The rest of the track has the control colour, with 3.35 and 3.46 to 1 on the page and 3.09 and 3.19 to 1 on the surface (L-4, C-5). Each needs 3 to 1. A disabled Slider has no contrast need |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Slider, thumb, track, filled part and `valueLabel` are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control (L-4) |
| DS-6 | The target of the thumb is 26 by 34 px. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The Slider has no motion. The thumb follows the hand |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Agents at the same time", name: "agents", value: 4, min: 1, max: 8, help: "1 to 8" }` | A short scale with its ends in the help text |
| `valueLabel` | `{ label: "Orders to check", name: "share", value: 25, step: 5, valueLabel: "{value}% of the orders" }` | A text around the number |
| `step` | `{ label: "Weight of the price", name: "weight", value: 0.3, max: 1, step: 0.1 }` | A step with a decimal part |
| `disabled` | `{ label: "Agents at the same time", name: "agents", value: 60, disabled: true }` | A Slider that the user cannot use now |
| `filled` | `{ label: "Space in the van", name: "space", value: 45, step: 5, valueLabel: "{value}% of the van", filledLabel: "Filled by agent-2", help: "The rest of the van stays free for returns." }` | The line of the agent above the help text |
| `long` | `{ label: "The share of the late orders that the weekly report shows for each store", name: "share", value: 100, valueLabel: "{value}% of the late orders of the country", help: "The report shows the orders that wait the longest first, and leaves the others out." }` | A long label, value and help text at the end of the scale |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of a slider | A: an ink thumb of 16 px on a track of 3 px, with the filled part in ink and the rest in the control colour. B: the rest in `color.track`, which is lighter and has less than 3 to 1. The component has A |
| Q-2 | Where does the value show? | A: at the end of the line of the label, as a small text. B: over the thumb, only during a move. The component has A |
