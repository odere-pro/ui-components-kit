---
description: "The spec of the TextArea: one native textarea with its label, that grows with its text."
tags: [spec, component]
timestamp: 2026-12-23T19:40:00Z
---

# TextArea

Bottom line: a TextArea is one form field for a text of more than 1 line. It has the look of the [Field](Field.md), and it grows with its text.

## Purpose

- The user writes a text of more than 1 line in a form, such as a reason or an address (K-4). Use a [Field](Field.md) for 1 line.
- It is not the [Composer](Composer.md). The Composer sends a message to an agent and has its own buttons.
- The label, the edge, the help text, the message and the states are those of the Field.
- The TextArea works in a native `form` with no script. The page sends the form and checks the value.
- An empty TextArea shows the number of lines of `rows`. It grows with the text, so the user sees the full text and nothing scrolls inside it (Q-1, Q-2).
- A browser that cannot grow it shows the native handle, and the user makes it higher. The text then scrolls inside it.
- A click on the label moves the focus to the control.
- With a `message`, the control has `aria-invalid="true"`. The message says what is wrong and what the user can do (K-5, Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- `aria-describedby` names the message and the help text, the message first.
- Keyboard: Tab moves to the control and out of it. Enter writes a new line and does not send the form.
- Screen reader: it reads the label, that the text can have more lines, the value and the text under the control.
- The TextArea writes no `style` attribute and no inline event handler. It holds no fixed text. Each text comes from a prop.
- `filledLabel` shows who filled the value, between the message and the help text. The line goes away when the user changes the value. The [Field](Field.md) tells how it works in each library.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label` |
| box | `div` | `box` | Holds the control |
| control | `textarea` | `control` | The native element with the value |
| message | `p` | `message` | The error icon, the word and the message of the invalid state. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The TextArea has no slot. It fills the width of its container.
- A long label, a long help text, a long message and a long word in the value wrap.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `value` | `string` | No value | The first text, with its line ends. After the first render, the native element owns it |
| `rows` | `number`, 2 or more | 3 | The lines that show when it is empty (Q-1) |
| `help` | `string` | No value | The help text under the control |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". With no `message`, it gives a script the place for one |
| `autocomplete` | `string` | No value | The native `autocomplete`, such as `street-address`. Data about the user needs it (WCAG 1.3.5) |
| `required` | `boolean` | No value | The user must write a text before the browser sends the form. The label says so |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- The TextArea sends no event of its own. The page listens to the native `input` and `change` events.
- Core refuses an empty `label` or `name`, and a `rows` that is not a whole number of 2 or more.
- It has no placeholder prop, as the Field.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The control takes a value | A 1 px edge in the control colour (K-4, L-4) |
| hover | The pointer is over the control | No change (K-4) |
| focus-visible | The control has the focus | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| invalid | `message` has a text | The error edge, the error icon and the word in front of the message (K-4, K-5) |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control, as the [Field](Field.md) (K-2, K-4). The help text keeps its colour |
| print | The page prints | The edge is ink (C-8). The full text prints, if the browser can grow the control |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text, the line of the agent |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | K-4, C-4 | The edge and the icon of the invalid state |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px out | L-4 | The ring |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge, inside the size |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of 1 line with its space. Each more line adds the line height of the body text |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P of the control, less the 1 px edge |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the text under it, and the icon to the word |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners of the control |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon. The icon carries its own size: no token yet (SQ-6) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label, the value, the text under the control |

- The value has 16 px, so a phone does not zoom in when the control gets the focus.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label` and `textarea`. `aria-describedby` names the text under the control, and `aria-invalid` gives the state (WCAG 1.3.1, 3.3.1, 3.3.2, 4.1.2). A focus never changes the page (WCAG 3.2.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 3.22 to 1 or more. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). A disabled TextArea has no contrast need |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | TextArea, rows, value, help and message are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control (L-4) |
| DS-6 | The control is 34 px high or more (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The TextArea has no motion. It grows at once |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "What the report must answer", name: "question", value: "Which stores have open orders?", help: "The agent reads this before each run." }` | A text of 1 line in the height of 3 lines |
| `invalid` | `{ label: "What the report must answer (required)", name: "question", required: true, invalidLabel: "Invalid.", message: "Write 1 question or more.", help: "The agent reads this before each run." }` | The error edge, the icon and the word, with the help text under the message |
| `rows` | `{ label: "Address of the store", name: "address", rows: 2, autocomplete: "street-address" }` | A smaller control with its purpose |
| `required` | `{ label: "Reason (required)", name: "reason", required: true }` | The label says that the user must fill it |
| `disabled` | `{ label: "What the report must answer", name: "question", value: "Which stores have open orders?", disabled: true }` | A TextArea that the user cannot use now |
| `filled` | `{ label: "Note to the driver", name: "note", value: "Use the door at the back. Call the store first.", filledLabel: "Filled by agent-2", help: "The driver reads this before the trip." }` | The line of the agent above the help text |
| `long` | `{ label: "What the weekly report must answer for each store of the country", name: "question", value: "Which stores have open orders?\nHow many orders are late, and by how many days?\nWhich orders wait for a delivery?\nWhich customer waits the longest?\nSee the-list-of-the-open-orders-of-each-store-of-the-north-and-the-south" }` | A long label, and a text that makes the control higher |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the height of an empty text of more than 1 line | A: 3 lines, 86 px. B: 2 lines, 60 px. C: 5 lines, 138 px. The component has A |
| Q-2 | No rule says if a long text has a limit | A: it grows with the text, and the page scrolls. B: it stops at a height and scrolls inside. The component has A |
| Q-3 | Does the user also get the native handle where the control grows? | A: no, because the full text always shows. B: yes. The component has A |
