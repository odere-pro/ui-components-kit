---
description: "The draft spec of the Field: one native input or select with its label, its help text and its invalid state."
tags: [spec, component]
timestamp: 2026-12-22T12:38:00Z
---

# Field

Bottom line: a Field is one form field: a visible label, a native `input` or `select`, and a help text. An invalid Field shows the error icon and the word "Invalid" in front of its message.

## Purpose

- The user types a short text or chooses one option (K-4).
- The text field, the invalid field and the select are one component. The label, the box, the help text and the states are the same. Only the native element differs.
- With `options`, the Field renders a native `select`. With no `options`, it renders a native `input`.
- A check box is a different component, because its label sits at its side and it has no box around a text. See [Checkbox](Checkbox.md).
- The Field works in a native `form` with no script. The page sends the form and checks the value.
- The `label` element has `for` with the id of the control. So a click on the label moves the focus to the control.
- The help text and the message have an id. The control has `aria-describedby` with these ids, the message first.
- With a `message`, the Field is invalid. The control has `aria-invalid="true"`. The message says what is wrong and what the user can do (K-5, Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- The Field sets no live region. After a failed send, the page moves the focus to the first invalid Field.
- The list of a `select` is the list of the browser. The library does not draw it.
- The Field writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the control. The keys inside it are those of the native element.
- Screen reader: it reads the label, the value, the word for an invalid entry and the text under the control.
- The Field holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label` |
| box | `div` | `box` | Holds the control and the chevron |
| control | `input` or `select` | `control` | The native element with the value |
| chevron | An icon with `aria-hidden="true"` | `chevron` | Shows that a `select` opens: `chevron_down` at 16 px (M-2). Only with `options` |
| message | `p` | `message` | The error icon, the word and the message of an invalid Field. Only with `message` |
| help | `p` | `help` | The help text. Only with `help` |

- The Field has no slot.
- The message sits above the help text, so it is the first text after the control (Q-3).
- The Field fills the width of its container. The container sets the space between 2 fields: 13 px in a card and 21 px in a dialog (K-4, L-3).
- A long label, a long help text and a long message wrap. A long value scrolls inside the `input`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `value` | `string` | No value | The first value. After the first render, the native element owns it |
| `type` | `text`, `email`, `url`, `tel` or `password` | `text` | The native `type` of the `input`. Never with `options` |
| `options` | Array of `{ value, label }` | No value | The options of the `select` |
| `options[].value` | `string`, required | None | The value of the option in the form |
| `options[].label` | `string`, required | None | The visible text of the option |
| `help` | `string` | No value | The help text under the control, for example the form of the value |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message, such as "Invalid". Required with `message` |
| `autocomplete` | `string` | No value | The native `autocomplete`. Required for data about the user (WCAG 1.3.5) |
| `required` | `boolean` | No value | The native `required` attribute (Q-6) |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- The Field sends no event of its own. The page listens to the native `input` and `change` events.
- Core refuses an empty `label` or `name`, an empty array of `options`, `type` with `options`, and `message` with no `invalidLabel`.
- The Field has no placeholder prop. A placeholder goes away when the user types, so the help text gives the example.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The control takes a value | A 1 px edge in the control colour (K-4, L-4) |
| hover | The pointer is over the control | No change. No rule gives one (Q-5) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| invalid | `message` has a text | The error edge, the error icon and the word in front of the message (K-4, K-5) |
| disabled | `disabled` is `true` | 40% opacity, no pointer, as a disabled button (K-2, Q-5) |

- A click in an `input` also shows the focus ring, because the browser matches `:focus-visible` on a text input.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text and the chevron |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | K-4, C-4 | The edge and the icon of an invalid Field |
| `color.focus` | `--ui-color-focus` | The focus ring | L-4 | The ring |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge, inside the size |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P, less the 1 px edge |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control, and the value to the chevron |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the help text, and the icon to the word |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon and the chevron |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label (Q-1), the value, the text under the control |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | K-2, M-3 | The fade of the edge |

- The value has 16 px, so a phone does not zoom in when the field gets the focus.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label`, `input` and `select`. `aria-describedby` names the text under the control, and `aria-invalid` gives the state (WCAG 1.3.1, 3.3.1, 3.3.2, 4.1.2). `autocomplete` gives the purpose of the input (WCAG 1.3.5). A focus never changes the page (WCAG 3.2.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 4.65 and 3.51 to 1 on the page, and 4.29 and 3.22 to 1 on the surface. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). A disabled Field has no contrast need |
| DS-3 | The style uses only the variables of the section "Tokens". The 40% opacity of a disabled control is a number, as in the Button |
| DS-4 | Field, help and message are proposals. The states and the label are terms. See [Proposed terms](#proposed-terms) |
| DS-5 | The 2 px ring in `color.focus` on the control (L-4) |
| DS-6 | The control is 34 px high (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The fade of the edge in 150 ms. Reduced motion sets it to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Agent name", name: "agent", value: "agent-2", help: "Shows on each message and change." }` | An `input` with a help text |
| `invalid` | `{ label: "Branch", name: "branch", value: "agent/docs move", invalidLabel: "Invalid", message: "A branch name has no spaces. Use a hyphen." }` | The error edge, the icon and the word |
| `select` | `{ label: "Model", name: "model", value: "default", options: [{ value: "default", label: "Default" }, { value: "small", label: "Small" }] }` | A `select` with the chevron |
| `disabled` | `{ label: "Agent name", name: "agent", value: "agent-2", disabled: true }` | A Field that the user cannot use now |
| `long` | `{ label: "The name of the branch for the weekly report of each store", name: "branch", value: "a-branch-with-a-long-name-for-the-weekly-report-of-each-store", invalidLabel: "Invalid", message: "The name has 61 characters. Use 50 characters or less, and no spaces." }` | A long label, value and message |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-4 gives the space from the label to the field, not the type role of the label. The guide uses the Label role in `color.text` | A: the Label role (13 px, uppercase) in `color.text`. B: the Small role in `color.text`, with no change of case. Recommended: A, as in the guide |
| Q-2 | The guide fills a field with white in light mode and `#1F1F1F` in dark mode. No colour role has these 2 values. L-4 lets a component have a fill or a visible border, not both | A: no fill. The Field shows the ground under it, and L-4 holds. B: a new colour role for the ground of a field, and an exception in L-4. Recommended: A |
| Q-3 | K-4 puts the icon and the word "in front of its help text". No rule says if the message takes the place of the help text | A: the message takes its place. B: the message shows, and the help text stays under it. Recommended: B, because the help text can hold the form that the user must type |
| Q-4 | No rule gives a text area of more than one line | A: no text area in the first version. The [Composer](Composer.md) has its own. B: a prop `rows` renders a `textarea`. Recommended: A |
| Q-5 | No rule gives the hover state and the disabled state of a field | A: no change on hover, and the disabled look of K-2. B: the strong edge on hover. Recommended: A |
| Q-6 | No rule says how the user sees that a field is required | A: the page writes it in the label, such as "Branch (required)". B: the Field adds a sign. Recommended: A, because a component holds no fixed text |
| Q-7 | L-3 gives a large control of 55 px for touch. No rule says when a field uses it | A: 34 px on each screen. B: 55 px with a coarse pointer. Recommended: A, because 34 px meets WCAG 2.2 and the rule has no width |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Field | component | One form field: a label, a native input or select, and the text under it |
| help | anatomy | The text under the control of a Field that tells how to fill it |
| message | anatomy | The text of an error: what happened and what the user can do next |
| invalidLabel | anatomy | The word in front of the message of an invalid Field |
| options | anatomy | The entries of the native list of a Field |
