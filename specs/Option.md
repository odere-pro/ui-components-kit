---
description: "The spec of the Option: a native radio button with its label at the end side, for 1 choice of a group."
tags: [spec, component]
timestamp: 2026-12-23T16:00:00Z
---

# Option

Bottom line: an Option is a native radio button with a visible label at its end side. It has the look of the [Checkbox](Checkbox.md), with a round box and a dot. An [OptionGroup](OptionGroup.md) renders its Options, so a page seldom needs an Option alone.

## Purpose

- The user picks 1 option of a group. All Options of a group have the same `name`, and the browser clears the last choice.
- Use an [OptionGroup](OptionGroup.md) for a group. Use an Option alone only when the page draws the group, for example with a text between 2 options. The page then writes the `fieldset` and the `legend`.
- Use a [Checkbox](Checkbox.md) for an option that the user turns on or off alone. The user cannot clear a checked Option.
- The Option is a native `input` with `type="radio"` in a native `label`. So the full row is the target.
- It works in a native `form` with no script. The browser owns the checked state after the first render.
- 2 groups in the same form need 2 names. With 1 name, the browser takes them as 1 group.
- The Option writes no `style` attribute and no inline event handler.
- Keyboard: a group has 1 tab stop. Tab moves to the checked Option, or to the first one if none is checked. The arrow keys move the choice and the focus, and they go around at the end. Space checks the Option with the focus.
- Screen reader: it reads the label, the role, the checked state and the place in the group.
- In forced colours, the control has `appearance: auto`. So the browser draws it, and the checked state shows (Web Content Accessibility Guidelines (WCAG) 1.4.11).
- The Option holds no fixed text. The label comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `label` | `root` | The row, and the target |
| control | `input` with `type="radio"` | `control` | The native control. When it is checked, its edge is 4 px of ink around a dot of 8 px |
| label | `span` | `label` | The visible text, from the prop `label` |

- A long label wraps. The control stays at the first line.
- The Option has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible text of the option |
| `name` | `string`, required | None | The native `name`. It joins the Options of 1 group |
| `value` | `string`, required | None | The native `value` that the form sends for the checked Option. It can be empty |
| `checked` | `boolean` | `false` | The first state |
| `required` | `boolean` | No value | The user must check 1 Option of the group before the browser sends the form |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- An attribute that is not a prop goes to the root `label`, not to the `input`. See [Attributes of the root](README.md#attributes-of-the-root).
- The Option sends no event of its own. The page listens to the native `change` event.
- Core refuses an empty `label` and an empty `name`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The Option is not checked | A 1 px edge in the control colour (K-4, L-4) |
| checked | The user picked the Option | An ink ring with a dot in the page colour, as the check of the Checkbox (K-4, Q-1) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the control (L-4, K-2) |
| disabled | `disabled` is `true`, or the `fieldset` around it is disabled | 40% opacity, no pointer (K-2, K-4) |
| print | The page prints | The ink ring is a border, so it prints. The dot keeps its colour with `print-color-adjust: exact` (C-8) |

- The Option has no hover state and no invalid state. K-4 gives a check box none.

## Tokens

The component style reads only `--ui-*` variables. `styles/shared/choice.css` holds the rules that the Option shares with the Checkbox.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | K-4, C-1, C-2 | The ring of a checked Option, and the label |
| `color.page` | `--ui-color-page` | The page ground | K-4 | The dot |
| `color.subtle`, `border.width` | `--ui-color-subtle`, `--ui-border-width` | 1 px in the control colour | K-4, L-4 | The edge |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `type.body.size` | `--ui-type-body-size` | 16 px | K-4 | The control |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-1 | The control to the label, and the dot (Q-1) |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The least height of the row |
| `font.sans`, `type.body.*` | `--ui-font-sans`, `--ui-type-body-*` | 16 px on 26 px | T-1, T-2 | The label |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | K-2, M-3 | The fade of the edge and the dot |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `input` in a native `label` (WCAG 1.3.1, 4.1.2). No ARIA role. The thick ring and the dot are a second cue next to the colour (WCAG 1.4.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (C-5, L-4). The ink ring on the page and the dot on the ink ring: 17.66 and 16.44 to 1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Option and checked are terms of the vocabulary. The text writes "radio button" for the native control |
| DS-5 | The 2 px ring in `color.focus` around the control (L-4) |
| DS-6 | The row is 34 px high and the full row is the target (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The fade in 150 ms. Reduced motion sets it to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Each week", name: "rhythm", value: "week" }` | An Option that is not checked |
| `checked` | `{ label: "Each day", name: "rhythm-now", value: "day", checked: true }` | The ink ring and the dot |
| `required` | `{ label: "Each month", name: "rhythm-first", value: "month", required: true }` | An Option of a group that needs a choice |
| `disabled` | `{ label: "Each hour", name: "rhythm-old", value: "hour", checked: true, disabled: true }` | An option that the user cannot pick now |
| `long` | `{ label: "After each run of the agent, with the open orders of each store and the changes since the last report", name: "rhythm-run", value: "run" }` | A label that wraps |

- Each fixture has its own `name`. A page that shows all of them would else join them into 1 group.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-4 gives the check of a check box, and no rule gives the dot of a radio button | A: an ink ring with a dot of 8 px in the page colour, as the check on the ink fill. B: the edge stays 1 px, with a dot of 8 px in ink. C: as A, with a dot of 5 px. Open: the build uses option A, the closest to K-4 |
