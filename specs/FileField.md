---
description: "The spec of the FileField: one native file input with its label, for 1 or more files."
tags: [spec, component]
timestamp: 2026-12-23T19:40:00Z
---

# FileField

Bottom line: a FileField is one form field for 1 or more files of the user. It is the native file input in the look of the [Field](Field.md), and its button has the look of a quiet [Button](Button.md).

## Purpose

- The user sends a file with a form, such as a list or an image (K-4).
- The label, the edge, the help text, the message and the states are those of the Field.
- The button and the text next to it come from the browser, in the language of the browser. The library cannot change these words. The text gives the name of the file, or the number of files.
- A press on the button or on the name opens the window of the system. A click on the label opens it too.
- The browser has its own drop: the user can drop a file on the control.
- With `dropLabel`, the FileField shows a drop area around the control (Q-2, Q-3). The user drops a file anywhere in the area. The control stays, so a user with no mouse chooses a file with it (WCAG 2.5.7, 2.1.1).
- A drop puts the files in the control, so the form sends them. It takes only the files that `accept` allows, and 1 file with no `multiple`. The new files replace the files before them, as in the window of the system.
- The behaviour `fileChoice` of the core package owns the drop and the event. With no script, the FileField shows no drop area, and the control works.
- The FileField works in a native `form` with no script. The `form` needs `method="post"` and `enctype="multipart/form-data"`, or only the name of the file goes to the server.
- `accept` is a help for the user, not a check. The user can still choose another file, so the server checks the type and the size.
- With a `message`, the control has `aria-invalid="true"`. The message says what is wrong and what the user can do (K-5, Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- `aria-describedby` names the message and the help text, the message first.
- Keyboard: Tab moves to the control. Space opens the window of the system.
- Screen reader: it reads the label, the button of the browser, the name of the file and the text under the control.
- The FileField writes no `style` attribute and no inline event handler. Each text that is not from the browser comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label` |
| box | `div` | `box` | Holds the control. With `dropLabel`, it is the drop area |
| control | `input` of the type `file` | `control` | The native element with its button and the name of the file |
| drop | `p` | `drop` | The words of the drop area. Only with `dropLabel`, and `hidden` until the script runs |
| message | `p` | `message` | The error icon, the word and the message of the invalid state. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The button has no `data-part`, because the browser makes it. The style finds it with `::file-selector-button`.
- The FileField has no slot. It fills the width of its container.
- A long label, a long help text and a long message wrap. The browser cuts a long file name.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `accept` | `string` | No value | The native `accept`: the types of file that the window shows, such as `.csv,text/csv` |
| `multiple` | `boolean` | No value | The user can choose more than 1 file |
| `dropLabel` | `string` | No value | The words of the drop area. It turns the area on |
| `help` | `string` | No value | The help text under the control |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". With no `message`, it gives a script the place for one |
| `required` | `boolean` | No value | The user must choose a file before the browser sends the form. The label says so |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

| Event | Payload | When |
|---|---|---|
| `chooseFiles` | `{ files, refused }` | The user chooses files in the window or drops them. `files` are the native `File` objects in the control. `refused` are the dropped files that the FileField did not take |

- The event is a Document Object Model (DOM) `CustomEvent` that bubbles. See [Events](README.md#events). When no dropped file fits, `files` is empty and the control keeps its files. Then show a `message`.
- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- It has no `value`. A page cannot choose a file for the user.
- After a failed send, the browser empties the control when the page loads again. So the message asks for the file again.
- The control also sends the native `input` and `change` events, after a drop too.
- Core refuses an empty `label` or `name`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The control takes a file | A 1 px edge in the control colour (K-4, L-4). The button is in the edge, with the fill of a quiet Button (K-2, Q-1) |
| hover | The pointer is over the control | The button has the hover fill of a quiet Button (K-2). The edge does not change (K-4) |
| over | The user holds a file over the drop area | A solid edge in the text colour and the quiet fill (Q-3) |
| pressed | The user holds the control down | The button has the pressed fill of a quiet Button (K-2) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| invalid | `message` has a text | The error edge, the error icon and the word in front of the message (K-4, K-5) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control, as the [Field](Field.md) (K-2, K-4). The help text keeps its colour |
| print | The page prints | The edge is ink (C-8). The drop area and its words do not print |

- In forced colours, a line shows where the button ends.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the word, the message and the words of the drop area |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | K-4, C-4 | The edge and the icon of the invalid state |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px out | L-4 | The ring |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge, inside the size |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P of the button and of the drop area, each less the edge of 1 px |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control, the control to the words of the drop area, and the button to the name of the file |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the text under it, and the icon to the word |
| `radius.large` | `--ui-radius-large` | 13 px | L-5 | The corners of the drop area |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners of the control. The corners of the button are 1 px smaller, because it is inside the edge |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon. The icon carries its own size: no token yet (SQ-6) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `color.fill.quiet`, `color.fill.quiet-hover`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-hover`, `--ui-color-fill-quiet-pressed` | The fills of a quiet Button | K-2, C-1 | The button at rest, on hover and pressed |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | The change of a fill | M-3 | The fill of the button |
| `type.button.*` | `--ui-type-button-*` | The Button role of T-2 | T-2, K-2 | The text of the button |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label, the value, the text under the control |

- The value has 16 px, so a phone does not zoom in when the control gets the focus.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label` and file `input`. `aria-describedby` names the text under the control, and `aria-invalid` gives the state (WCAG 1.3.1, 3.3.1, 3.3.2, 4.1.2). A focus never changes the page (WCAG 3.2.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 3.22 to 1 or more. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). A disabled FileField has no contrast need |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | FileField, help and message are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control (L-4) |
| DS-6 | The control is 34 px high or more (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | Only the fill of the button changes, as in the Button. With reduced motion, it changes at once |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "List of the orders", name: "orders", accept: ".csv,text/csv", help: "A CSV file of 5 MB or less" }` | 1 file, with the type and the size in the help text |
| `multiple` | `{ label: "Images of the store", name: "images", accept: "image/*", multiple: true }` | More than 1 file |
| `dropLabel` | As `default`, with `dropLabel: "Drop a CSV file here, or choose one."` | The drop area |
| `invalid` | `{ label: "List of the orders (required)", name: "orders", accept: ".csv,text/csv", required: true, invalidLabel: "Invalid.", message: "Choose a CSV file.", help: "A CSV file of 5 MB or less" }` | The error edge, the icon and the word, with the help text under the message |
| `required` | `{ label: "Contract (required)", name: "contract", required: true }` | The browser refuses the form until the user chooses a file |
| `disabled` | `{ label: "List of the orders", name: "orders", disabled: true }` | A FileField that the user cannot use now |
| `long` | `{ label: "The list of the open orders of each store of the country", name: "orders", multiple: true, invalidLabel: "Invalid.", message: "The file the-list-of-the-open-orders-of-each-store-of-the-country.csv has no orders." }` | A long label and a message with a long file name |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of a file input | A: the control edge around the button and the name, so it is a field like the others and can show the error edge. B: only a quiet Button with the name next to it, and no edge. The component has A |
| Q-2 | Does the FileField show an area to drop a file? | A: no area. The browser already takes a drop on the control. B: a large area with a dashed edge. The component has A, and B with `dropLabel` |
| Q-3 | How does the drop area look, and what does it do with a file that `accept` does not allow? | Open. Option A, built until the owner answers: a dashed 1 px edge in the control colour with a corner of 13 px, a solid edge and the quiet fill while a file is over it. It refuses the file and gives it to the page in `chooseFiles`. Option B: it takes each file, and the page checks them |
