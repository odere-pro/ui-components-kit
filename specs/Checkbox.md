---
description: "The draft spec of the Checkbox: a native check box with its label at the end side, and an ink fill when it is checked."
tags: [spec, component]
timestamp: 2026-12-22T13:00:00Z
---

# Checkbox

Bottom line: a Checkbox is a native check box with a visible label at its end side. The user turns one option on or off. A checked box is ink, not the seal.

## Purpose

- The user turns one option on or off, or picks more than one option of a group (K-4).
- The Checkbox is not part of the [Field](Field.md). Its label sits at its side, and it has no text box.
- Use a [Button](Button.md) with `pressed` for a control that acts at once. Use a Checkbox in a form that the user sends.
- The Checkbox is a native `input` with `type="checkbox"` in a native `label`. So the full row is the target.
- It works in a native `form` with no script. The browser owns the checked state after the first render.
- A group of check boxes is a native `fieldset` with a `legend`. The page renders it.
- The Checkbox writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the box. Space turns it on or off.
- Screen reader: it reads the label, the role and the checked state.
- In forced colours, the box has `appearance: auto`. So the browser draws it, and the checked state shows (Web Content Accessibility Guidelines (WCAG) 1.4.11).
- The Checkbox holds no fixed text. The label comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `label` | `root` | The row, and the target |
| box | `input` with `type="checkbox"` | `box` | The native control |
| check | A style of the box | None | The icon `checkmark` at 16 px on the ink fill (M-2) |
| label | `span` | `label` | The visible text, from the prop `label` |

- A long label wraps. The box stays at the first line.
- The Checkbox has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible text of the option |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `value` | `string` | No value | The native `value` that the form sends for a checked box |
| `checked` | `boolean` | `false` | The first state of the box |
| `required` | `boolean` | No value | The native `required` attribute |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- The Checkbox sends no event of its own. The page listens to the native `change` event.
- Core refuses an empty `label` and an empty `name`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The box is not checked | A 1 px edge in the control colour (K-4, L-4) |
| checked | The user turned the option on | An ink fill with a check in the page colour (K-4) |
| focus-visible | The box has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the box (L-4, K-2) |
| disabled | `disabled` is `true` | 40% opacity, no pointer (K-2, Q-3) |
| print | The page prints | The ink fill and the check keep their colours with `print-color-adjust: exact`, so the state shows on paper (C-8) |

- The Checkbox has no hover state. No rule gives one.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | K-4, C-1, C-2 | The fill of a checked box, and the label |
| `color.page` | `--ui-color-page` | The page ground | K-4, K-1 | The check on the ink fill |
| `color.subtle`, `border.width` | `--ui-color-subtle`, `--ui-border-width` | 1 px in the control colour | K-4, L-4 | The edge of the box |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The box and the check (Q-1) |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The least height of the row |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The box to the label |
| `space.1` | `--ui-space-1` | 3 px | L-1 | The corners of the box (Q-2) |
| `type.body.*` | `--ui-type-body-*` | 16 px on 26 px | T-2 | The label |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | K-2, M-3 | The fade of the fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `input` in a native `label` (WCAG 1.3.1, 4.1.2). No ARIA role. The check is a second cue next to the fill (WCAG 1.4.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (C-5, L-4). The ink fill on the page and the check on the ink fill: 17.66 and 16.44 to 1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Checkbox and checked are proposals. The rules write "check box". See [Proposed terms](#proposed-terms) |
| DS-5 | The 2 px ring in `color.focus` around the box (L-4) |
| DS-6 | The row is 34 px high and the full row is the target (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The fade of the fill in 150 ms. Reduced motion sets it to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Open a pull request", name: "pull-request" }` | A box that is not checked |
| `checked` | `{ label: "Run the tests first", name: "tests", checked: true }` | The ink fill and the check |
| `disabled` | `{ label: "Run the tests first", name: "tests", checked: true, disabled: true }` | An option that the user cannot change now |
| `long` | `{ label: "Send the weekly report of the open orders of each store to the team after each run of the agent", name: "report" }` | A label that wraps |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the size of the box. The guide draws 16 px | A: 16 px, the size of an icon in a control (M-1). B: 21 px (`space.5`). Recommended: A |
| Q-2 | L-5 gives no corner for a check box. The guide draws 3 px | A: 3 px (`space.1`), with a row in L-5. B: 5 px, as a badge. C: square. Recommended: A |
| Q-3 | No rule gives the disabled state of a check box | See [Field](Field.md) Q-5. One answer for both. The recommended answer is the look of K-2 |
| Q-4 | No rule gives an invalid check box or a box for "some of the group" | A: neither in the first version. B: the invalid state of the Field. Recommended: A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Checkbox | component | A native check box with its label |
| checked | state | A Checkbox that the user has turned on |
