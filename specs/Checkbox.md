---
description: "The spec of the Checkbox: a native check box with its label at the end side, and an ink fill when it is checked."
tags: [spec, component]
timestamp: 2026-12-22T13:00:00Z
---

# Checkbox

Bottom line: a Checkbox is a native check box with a label at its end side. The user turns one option on or off. A checked box is ink, not the seal. A box above a group can say that some of the group are chosen.

## Purpose

- The user turns one option on or off, or picks more than one option of a group (K-4).
- The Checkbox is not part of the [Field](Field.md). Its label sits at its side, and it has no text box.
- Use a [Button](Button.md) with `pressed` for a control that acts at once. Use a Checkbox in a form that the user sends.
- The Checkbox is a native `input` with `type="checkbox"` in a native `label`. So the full row is the target.
- It works in a native `form` with no script. The browser owns the checked state after the first render.
- Use a [CheckboxGroup](CheckboxGroup.md) for a group of check boxes. It renders the native `fieldset` with a `legend`.
- The Checkbox writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the box. Space turns it on or off.
- Screen reader: it reads the label, the role and the checked state.
- In forced colours, the box has `appearance: auto`. So the browser draws it, and the checked state shows (Web Content Accessibility Guidelines (WCAG) 1.4.11).
- The Checkbox holds no fixed text. The label comes from a prop.
- `indeterminate` is for the box above a group, for example the rows of a table. It says that the user chose some of the group. A screen reader reads "mixed".
- "Some chosen" is the native state `indeterminate` of the `input`. HTML has no attribute for it, so a script sets it from `data-ui-indeterminate` on the root. With no script, the box shows its checked state only. The Checkbox writes no `aria-checked`: ARIA in HTML forbids it on a native check box.
- A click on a box that shows "some chosen" takes the dash away and turns the box on or off. The browser does this. Then the page chooses each option of the group, or none, and gives the box its next state.
- In Astro, a page script sets `input.indeterminate` for a later state. In Svelte and React, the page gives the prop again. In Svelte, `bind:indeterminate` also works. In React with `onChange`, the page owns the state, so a click that changes nothing gives the dash back.
- After a reset of the form, the box shows the state of the prop again. A state that a page script gave goes away.
- `labelHidden` is for a box in a place that says what it does, such as a row of a table. The label stays the accessible name (WCAG 4.1.2). Name the object in it, for example "Choose order 2184".

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `label` | `root` | The row, and the target |
| control | `input` with `type="checkbox"` | `control` | The native control |
| check | An icon with `aria-hidden="true"` | None | The icon `checkmark` at 16 px on the ink fill (M-2). It sits after the control in the markup and over it on the page |
| dash | An icon with `aria-hidden="true"` | None | The icon `subtract` at 16 px on the ink fill (M-2). It sits after the check in the markup and in the same place on the page |
| label | `span` | `label` | The text, from the prop `label`. With `labelHidden`, only a screen reader gets it |

- A long label wraps. The box stays at the first line.
- With `labelHidden`, the root has `data-label-hidden`. The box stands alone in the row of 34 px, with 5 px at each side. So the target is 26 by 34 px or more, and a table does not cut the focus ring. In a cell of a Table, the box adds no height: the row stays 55 px, or 34 px with `compact` (K-7).
- The Checkbox has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The text of the option, and the name for a screen reader |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `value` | `string` | No value | The native `value` that the form sends for a checked box. An empty `value` counts as no value, so the browser sends its default `on` |
| `checked` | `boolean` | `false` | The first state of the box |
| `indeterminate` | `boolean` | No value | The user chose some of the group. The box shows a dash, also when `checked` is on. The form sends the value only when `checked` is on |
| `labelHidden` | `boolean` | No value | Only a screen reader gets the label |
| `required` | `boolean` | No value | The user must turn the box on before the browser sends the form |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- An attribute that is not a prop goes to the root `label`, not to the `input`. To name a text for the box, put the box in a `fieldset` with that text in its `legend`. See [Attributes of the root](README.md#attributes-of-the-root).
- The Checkbox sends no event of its own. The page listens to the native `change` event.
- Core refuses an empty `label` and an empty `name`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The box is not checked | A 1 px edge in the control colour (K-4, L-4) |
| checked | The user turned the option on | An ink fill with a check in the page colour (K-4) |
| some chosen | The native `indeterminate` is on | An ink fill with a dash in the page colour (K-4) |
| focus-visible | The box has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the box (L-4, K-2) |
| disabled | `disabled` is `true` | 40% opacity, no pointer (K-2, Q-3) |
| print | The page prints | The ink fill and the check keep their colours with `print-color-adjust: exact`, so the state shows on paper (C-8) |

- The Checkbox has no hover state. No rule gives one.
- In forced colours, the browser draws the box, its check and its dash, so the style hides the icons.

## Tokens

The component style reads only `--ui-*` variables. `styles/shared/choice.css` holds the rules that the Checkbox shares with the [Option](Option.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | K-4, C-1, C-2 | The fill of a box that is checked or shows "some chosen", and the label |
| `color.page` | `--ui-color-page` | The page ground | K-4, K-1 | The check and the dash on the ink fill |
| `color.subtle`, `border.width` | `--ui-color-subtle`, `--ui-border-width` | 1 px in the control colour | K-4, L-4 | The edge of the box |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `type.body.size` | `--ui-type-body-size` | 16 px | M-1 | The box and the check (Q-1). `size.icon.inline` has no token yet (SQ-6) |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The least height of the row |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The box to the label |
| `space.2` | `--ui-space-2` | 5 px | K-4 | The sides of a box with a hidden label |
| `space.1` | `--ui-space-1` | 3 px | L-1 | The corners of the box (Q-2) |
| `type.body.*` | `--ui-type-body-*` | 16 px on 26 px | T-2 | The label |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | K-2, M-3 | The fade of the fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `input` in a native `label` (WCAG 1.3.1, 4.1.2). No ARIA role. The check and the dash are a second cue next to the fill (WCAG 1.4.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (C-5, L-4). The ink fill on the page and the check or the dash on the ink fill: 17.66 and 16.44 to 1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Checkbox and checked are terms of the vocabulary. The rules write "check box" for the native control |
| DS-5 | The 2 px ring in `color.focus` around the box (L-4) |
| DS-6 | The row is 34 px high and the full row is the target (L-3). With a hidden label, the target is 26 px wide or more. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The fade of the fill in 150 ms. Reduced motion sets it to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Open a pull request", name: "pull-request" }` | A box that is not checked |
| `checked` | `{ label: "Run the tests first", name: "tests", checked: true }` | The ink fill and the check |
| `indeterminate` | `{ label: "All stores", name: "all-stores", indeterminate: true }` | The dash of a box above a group |
| `labelHidden` | `{ label: "Choose order 2184", name: "order", value: "2184", labelHidden: true }` | The box alone in its row |
| `required` | `{ label: "I read the changes (required)", name: "read", required: true }` | A box that the user must turn on |
| `disabled` | `{ label: "Run the tests first", name: "tests", checked: true, disabled: true }` | An option that the user cannot change now |
| `long` | `{ label: "Send the weekly report of the open orders of each store to the team after each run of the agent", name: "report" }` | A label that wraps |

## Questions to the owner

No question is open. The owner answered Q-1 to Q-4 on 2026-12-22 with "accept recommended", and Q-5 on 2026-12-27 with "Implement all".

| ID | Question | Answer | Home |
|---|---|---|---|
| Q-1 | The size of the box | A: 16 px, the size of an icon in a control | Rule K-4 |
| Q-2 | The corners of the box | A: 3 px (`space.1`) | Rule L-5 |
| Q-3 | The disabled state | The look of K-2, as [Field](Field.md) Q-5 | Rule K-4 |
| Q-4 | An invalid check box, or a box for "some of the group" | A: neither in the first version. Q-5 replaces the second part | Rule K-4 |
| Q-5 | The look of "some chosen", and a hidden label | A: a dash in a box full of ink. The box with a hidden label stands alone in its row | Rule K-4 |
