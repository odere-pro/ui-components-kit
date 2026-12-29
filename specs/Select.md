---
description: "The spec of the Select: a native select with 1 choice, its label, its help text and its invalid state."
tags: [spec, component]
timestamp: 2026-12-23T15:00:35Z
---

# Select

Bottom line: a Select is one form field with 1 choice. It is a native `select` with a visible label, and it has the look of a [Field](Field.md).

## Purpose

- The user chooses 1 option of many (K-4). Use an [OptionGroup](OptionGroup.md) for a few options, an [Autocomplete](Autocomplete.md) for a list that is too long to read, and a [MultiSelect](MultiSelect.md) for more than one choice.
- The label, the edge, the help text, the message and the states are those of the [Field](Field.md). The 4 controls of a form share 1 style.
- It works in a native `form` with no script. The browser owns the value after the first render.
- The `label` element has `for` with the id of the control. So a click on the label moves the focus to the control.
- The control has `aria-describedby` with the ids of the message and the help text, the message first.
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- With a `message`, the control has `aria-invalid="true"`. The message says what is wrong and what the user can do (K-5, Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- The browser draws the open list and owns its keys. The library does not draw it (Q-1).
- The Select writes no `style` attribute and no inline event handler. It has no script.
- Keyboard: Tab moves to the control. The keys inside it are those of the native element.
- Screen reader: it reads the label, the option, the word for an invalid entry and the text under the control.
- `labelHidden` is for a control in a place that says what it does, such as a cell of a table or the head of a part. The label stays the accessible name (WCAG 4.1.2). Name the object in it. In a form, the label shows.
- The Select holds no fixed text. Each text comes from a prop.
- `filledLabel` shows who filled the value, between the message and the help text. The line goes away when the user changes the value. The [Field](Field.md) tells how it works in each library.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label`. With `labelHidden`, only a screen reader gets it, and the root has `data-label-hidden` |
| box | `div` | `box` | Holds the control and the chevron |
| control | `select` | `control` | The native element with the value |
| chevron | An icon with `aria-hidden="true"` | `chevron` | Shows that the control opens: `chevron_down` at 16 px (M-2) |
| message | `p` | `message` | The error icon, the word and the message of the invalid state. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The message sits above the help text, so it is the first text after the control (K-4).
- The Select has no slot.
- It fills the width of its container. The container sets the space between 2 fields.
- A long option is cut with an ellipsis in the closed control. The list of the browser shows the full text.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `options` | Array of `{ value, label }`, required | None | The options, in their order |
| `options[].value` | `string`, required | None | The value of the option in the form |
| `options[].label` | `string`, required | None | The visible text of the option |
| `labelHidden` | `boolean` | No value | Only a screen reader gets the label (K-4) |
| `value` | `string` | No value | The value of the first choice. With no value, the browser chooses the first option |
| `help` | `string` | No value | The help text under the control |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". With no `message`, it gives a script the place for one |
| `autocomplete` | `string` | No value | The native `autocomplete`. Data about the user needs it (WCAG 1.3.5) |
| `required` | `boolean` | No value | The user must choose an option with a value before the browser sends the form |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- The Select sends no event of its own. The page listens to the native `input` and `change` events.
- For "no choice yet", the page gives a first option with an empty value and a text, such as "Choose a store". With `required`, the browser then refuses the form until the user chooses.
- Core refuses an empty `label` or `name`, a list with no option, an option with no label, 2 options with the same value, and a `value` that is no option.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The control takes a value | A 1 px edge in the control colour (K-4, L-4) |
| hover | The pointer is over the control | No change (K-4) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| open | The user opened the list | The list of the browser (Q-1) |
| invalid | `message` has a text | The error edge, the error icon and the word in front of the message (K-4, K-5) |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control, as the [Field](Field.md) (K-2, K-4). The help text keeps its colour |
| print | The page prints | The edge is ink (C-8). The chevron stays |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text, the line of the agent and the chevron |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | K-4, C-4 | The edge and the icon of the invalid state |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px out | L-4 | The ring |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge, inside the size |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P of the control, less the 1 px edge |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control, and the value to the chevron |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the text under it, and the icon to the word |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners of the control |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon and the chevron. The icon carries its own size: no token yet (SQ-6) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label, the value, the text under the control |

- The value has 16 px, so a phone does not zoom in when the control gets the focus.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label` and `select`. `aria-describedby` names the text under the control, and `aria-invalid` gives the state (WCAG 1.3.1, 3.3.1, 3.3.2, 4.1.2). A focus never changes the page (WCAG 3.2.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 3.22 to 1 or more. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). A disabled Select has no contrast need |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Select, options, value, help and message are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control (L-4) |
| DS-6 | The control is 34 px high (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The Select has no motion |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Model", name: "model", value: "default", options: [{ value: "default", label: "Default" }, { value: "small", label: "Small" }, { value: "large", label: "Large" }] }` | A Select with a first choice |
| `help` | `{ label: "Model", name: "model", value: "small", options: [{ value: "default", label: "Default" }, { value: "small", label: "Small" }, { value: "large", label: "Large" }], help: "The next run of the agent uses it." }` | The help text under the control |
| `invalid` | `{ label: "Store (required)", name: "store", required: true, options: [{ value: "", label: "Choose a store" }, { value: "north", label: "North" }, { value: "south", label: "South" }], invalidLabel: "Invalid.", message: "Choose the store of the report.", help: "The report counts the orders of this store." }` | The error edge, the icon and the word, with the help text under the message |
| `labelHidden` | `{ label: "Store of order 2184", name: "store", value: "north", options: [{ value: "", label: "Choose a store" }, { value: "north", label: "North" }, { value: "south", label: "South" }], labelHidden: true }` | The control alone, 34 px high |
| `required` | `{ label: "Store (required)", name: "store", required: true, options: [{ value: "", label: "Choose a store" }, { value: "north", label: "North" }, { value: "south", label: "South" }] }` | The browser refuses the empty first option |
| `disabled` | `{ label: "Model", name: "model", options: [{ value: "default", label: "Default" }, { value: "small", label: "Small" }, { value: "large", label: "Large" }], disabled: true }` | A Select that the user cannot use now |
| `filled` | `{ label: "From (required)", name: "from", value: "malmo", options: [{ value: "malmo", label: "Malmö" }, { value: "lund", label: "Lund" }, { value: "uppsala", label: "Uppsala" }], required: true, filledLabel: "Filled by agent-2" }` | The line of the agent with no help text |
| `long` | `{ label: "The store that gets the weekly report of the open orders", name: "store", value: "all", options: [{ value: "all", label: "Each store of the north, the south and the east of the country" }, { value: "north", label: "North" }] }` | A long label, and a long option that is cut in the closed control |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Can the open list look like a menu (`appearance: base-select`)? Chromium draws it well, and its keys work. The closed control then loses the ellipsis of a long option. The markup that brings the ellipsis back breaks the closed control in WebKit 27.2 | A: the list of the browser. B: the look of a menu, and a long option is cut with no ellipsis. The component has A |
