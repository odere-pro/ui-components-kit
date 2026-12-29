---
description: "The spec of the Field: one native input with its label, its help text and its invalid state."
tags: [spec, component]
timestamp: 2026-12-22T12:38:00Z
---

# Field

Bottom line: a Field is one form field: a visible label, a native `input`, and a help text. An invalid Field shows the error icon and the word "Invalid" in front of its message.

## Purpose

- The user types a short text, or gives a number, a day or a time (K-4).
- A number, a day and a time are values of `type`, not components. The browser gives the keys, the spin buttons and the picker, as it gives the list of a [Select](Select.md). The picker follows the mode of the page (`color-scheme`), and the browser writes the day in the language of the user.
- `min`, `max` and `step` are only for the types `number`, `date`, `time` and `datetime-local`. The browser refuses the form when the value is out of these limits. The server must check it too.
- The [TextArea](TextArea.md) takes a text of more than 1 line, the [FileField](FileField.md) takes files, and the [Slider](Slider.md) takes a value on a scale when the exact number is not important. The [Select](Select.md) takes 1 choice, the [MultiSelect](MultiSelect.md) takes more than one, and the [Autocomplete](Autocomplete.md) takes a text with suggestions. The 6 controls share the label, the edge, the text under the control and the states.
- A check box is a different component, because its label sits at its side and it has no box around a text. See [Checkbox](Checkbox.md).
- The Field works in a native `form` with no script. The page sends the form and checks the value.
- The `label` element has `for` with the id of the control. So a click on the label moves the focus to the control.
- The help text and the message have an id. The control has `aria-describedby` with these ids, the message first.
- With a `message`, the Field is invalid. The control has `aria-invalid="true"`. The message says what is wrong and what the user can do (K-5, Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- The Field sets no live region. After a failed send, the page moves the focus to the first invalid Field.
- The Field writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the control. The keys inside it are those of the native element.
- Screen reader: it reads the label, the value, the word for an invalid entry and the text under the control.
- `showLabel` gives the type `password` a button that shows the text and hides it again (Q-8). The user can then check a long password. The button has `aria-pressed`, so a screen reader says if the text shows. When the form is sent or reset, the text hides again. The control has no spell check, so a browser sends the text to no spelling service. With no script, no button shows.
- `labelHidden` is for a control in a place that says what it does, such as a cell of a table or the head of a part. The label stays the accessible name (WCAG 4.1.2). Name the object in it. In a form, the label shows.
- The Field holds no fixed text. Each text comes from a prop.
- `filledLabel` shows who filled the value, for example an agent. The line is a part of the description of the control, after the message and before the help text. The user reads the value, who wrote it and the help text in one place. The [TextArea](TextArea.md), the [Slider](Slider.md), the [Select](Select.md), the [MultiSelect](MultiSelect.md), the [Autocomplete](Autocomplete.md), the [OptionGroup](OptionGroup.md) and the [CheckboxGroup](CheckboxGroup.md) have the same line.
- The line goes away at the first `input` or `change` event of the control, because the value is now the value of the user. After a reset of the form, the first value comes back, and so does its line. If the page stops the reset, the line stays away. A change before the script of the page runs does not take the line away.
- In Svelte, `bind:filledLabel` gives the page an empty value when the line goes away. In React, the page takes `filledLabel` away in `onChange`, and gives it again after a reset. If a page of Svelte or React keeps the same text, a second fill shows no line.
- In Astro, a script shows the line with `filledLine.setFilled(control, text)` of the core package, and takes it away with no text. It needs the prop `filledLabel`, which can be empty. Set the value first: an `input` event after the call takes the line away.
- The line is not a live region. The part that starts the agent says that the work is done, for example with an [AgentState](AgentState.md) or a [Toast](Toast.md). A line for each field would interrupt the user.
- The [FileField](FileField.md) has no such line, because a script cannot choose a file. A [Checkbox](Checkbox.md) alone has no text under it, so it has none either.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label`. With `labelHidden`, only a screen reader gets it, and the root has `data-label-hidden` |
| box | `div` | `box` | Holds the control |
| control | `input` | `control` | The native element with the value |
| show | `button` | `show` | A [Button](Button.md) with the icon `eye` alone, 24 by 24 px, 5 px from the edges of the control. Only with `showLabel` |
| message | `p` | `message` | The error icon, the word and the message of an invalid Field. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The Field has no slot.
- The message sits above the help text, so it is the first text after the control (Q-3).
- The Field fills the width of its container. The container sets the space between 2 fields: 13 px in a card and 21 px in a dialog (K-4, L-3).
- A long label, a long help text and a long message wrap. A long value scrolls inside the `input`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `labelHidden` | `boolean` | No value | Only a screen reader gets the label (K-4) |
| `value` | `string` | No value | The first value. After the first render, the native element owns it |
| `type` | `text`, `email`, `url`, `tel`, `password`, `"search"`, `number`, `date`, `time` or `datetime-local` | `text` | The native `type` of the `input` |
| `min` | `string` | No value | The smallest value, in the form of `value`. Only for a number, a day or a time |
| `max` | `string` | No value | The largest value, as `min` |
| `step` | `string` | No value | The native `step`: a number above 0 or `any`. For a time, in seconds |
| `help` | `string` | No value | The help text under the control, for example the form of the value |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". A `message` needs it. With no `message`, it gives a script the place for one |
| `autocomplete` | `string` | No value | The native `autocomplete`. Data about the user needs it (WCAG 1.3.5) |
| `showLabel` | `string` | No value | The name of the button that shows the password, such as "Show password" (Q-8). Only for the type `password` |
| `required` | `boolean` | No value | The user must fill the control before the browser sends the form (Q-6) |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- The Field sends no event of its own. The page listens to the native `input` and `change` events.
- Core refuses an empty `label` or `name`, and a `min`, a `max` or a `step` for a type that has none.
- Core refuses a `value`, a `min` or a `max` that the browser would drop. A number is `38` or `1.5`, a day is `2026-12-24`, a time is `09:30`, and a `datetime-local` is `2026-12-24T09:30`. It also refuses a `min` above the `max`. For a time it permits it, because the time can go over midnight.
- A `message` with no `invalidLabel` shows after the icon with no word. The control is still invalid for a screen reader (`aria-invalid`).
- The Field has no placeholder prop. A placeholder goes away when the user types, so the help text gives the example.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The control takes a value | A 1 px edge in the control colour (K-4, L-4) |
| hover | The pointer is over the control | No change. No rule gives one (Q-5) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| invalid | `message` has a text | The error edge, the error icon and the word in front of the message (K-4, K-5) |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control, no pointer, as a disabled button (K-2, Q-5). The help text keeps its colour, because the user can still read it |
| shown | The user pressed the button of a password | The text shows. The button has the ink fill of a toggle that is on (K-1) |
| print | The page prints | The edge is ink (C-8). The button of a password does not print |

- A click in an `input` also shows the focus ring, because the browser matches `:focus-visible` on a text input.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text, the line of the agent |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | K-4, C-4 | The edge and the icon of an invalid Field |
| `color.focus` | `--ui-color-focus` | The focus ring | L-4 | The ring |
| `focus.width`, `focus.offset` | `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The ring |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge, inside the size |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P, less the 1 px edge |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the help text, and the icon to the word |
| `radius.small` | `--ui-radius-small` | 5 px | L-5 | The corners of the button of a password |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon. The icon carries its own size: no token yet (SQ-6) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label (Q-1), the value, the text under the control |

- The value has 16 px, so a phone does not zoom in when the field gets the focus.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label` and `input`. `aria-describedby` names the text under the control, and `aria-invalid` gives the state (WCAG 1.3.1, 3.3.1, 3.3.2, 4.1.2). `autocomplete` gives the purpose of the input (WCAG 1.3.5). A focus never changes the page (WCAG 3.2.1) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 4.65 and 3.51 to 1 on the page, and 4.29 and 3.22 to 1 on the surface. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). A disabled Field has no contrast need |
| DS-3 | The style uses only the variables of the section "Tokens". The 40% opacity of a disabled control is a number, as in the Button |
| DS-4 | Field, help, message and `invalidLabel` are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control (L-4) |
| DS-6 | The control is 34 px high (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The Field has no motion |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Agent name", name: "agent", value: "agent-2", help: "Shows on each message and change." }` | An `input` with a help text |
| `invalid` | `{ label: "Branch", name: "branch", value: "agent/docs move", invalidLabel: "Invalid.", message: "A branch name has no spaces. Use a hyphen.", help: "Letters, numbers and hyphens" }` | The error edge, the icon and the word, with the help text under the message |
| `labelHidden` | `{ label: "Pieces of the wool blanket", name: "pieces", type: "number", value: "1", min: "0", labelHidden: true }` | The control alone, 34 px high |
| `text` | `{ label: "Agent name", name: "agent", type: "text" }` | An empty `input` |
| `email` | `{ label: "Work email", name: "email", type: "email", autocomplete: "email" }` | The type `email` with its purpose |
| `url` | `{ label: "Address of the repository", name: "repository", type: "url" }` | The type `url` |
| `tel` | `{ label: "Phone number", name: "phone", type: "tel", autocomplete: "tel" }` | The type `tel` with its purpose |
| `password` | `{ label: "Password", name: "password", type: "password", autocomplete: "current-password" }` | The type `password` with its purpose |
| `passwordShow` | `{ label: "Password", name: "password", type: "password", autocomplete: "current-password", showLabel: "Show password" }` | The button that shows the text |
| `searchType` | `{ label: "Name of the run", name: "run", type: "search", value: "report" }` | `type="search"`. The browser gives a button that empties it |
| `number` | `{ label: "Agents at the same time", name: "agents", type: "number", value: "4", min: "1", max: "8", help: "1 to 8" }` | The type `number` with its limits |
| `date` | `{ label: "First day", name: "day", type: "date", value: "2026-12-24", min: "2026-12-01" }` | The type `date`, with the first day that counts |
| `time` | `{ label: "Start of the run", name: "start", type: "time", value: "09:30", step: "900" }` | The type `time` in steps of 15 minutes |
| `datetimeLocal` | `{ label: "End of the run", name: "end", type: "datetime-local", value: "2026-12-24T17:00" }` | The type `datetime-local` |
| `required` | `{ label: "Branch (required)", name: "branch", required: true }` | The label says that the user must fill it |
| `disabled` | `{ label: "Agent name", name: "agent", value: "agent-2", disabled: true }` | A Field that the user cannot use now |
| `filled` | `{ label: "Boxes (required)", name: "boxes", type: "number", value: "7", required: true, filledLabel: "Filled by agent-2", help: "16 boxes fit in the van." }` | The line of the agent above the help text |
| `filledInvalid` | `{ label: "Day (required)", name: "day", type: "date", value: "2026-12-13", required: true, invalidLabel: "Invalid.", message: "This day is in the past.", filledLabel: "Filled by agent-2", help: "The van leaves on this day." }` | The message, the line of the agent and the help text, in this order |
| `long` | `{ label: "The name of the branch for the weekly report of each store", name: "branch", value: "a-branch-with-a-long-name-for-the-weekly-report-of-each-store", invalidLabel: "Invalid.", message: "The name has 61 characters. Use 50 characters or less, and no spaces." }` | A long label, value and message |

## Questions to the owner

Q-8 is open. The owner answered each other question on 2026-12-22 with "accept recommended".

| ID | Question | Answer | Home |
|---|---|---|---|
| Q-1 | The label has no type role in K-4 | A: the Label role in `color.text` | Rule K-4 |
| Q-2 | The guide fills a field with 2 colours that no role has | A: no fill | Rule K-4 and L-4 |
| Q-3 | Does the message take the place of the help text? | B: the message shows, and the help text stays under it | Rule K-4 |
| Q-4 | A text area of more than one line | A: none in the first version. On 2026-12-23 the owner asked for the missing inputs, so the [TextArea](TextArea.md) now takes it | [TextArea](TextArea.md) |
| Q-5 | The hover state and the disabled state | A: no change on hover, and the disabled look of K-2 | Rule K-4 |
| Q-6 | How does the user see that a field is required? | A: the page writes it in the label | Rule K-4 |
| Q-7 | The height for a finger | A: 34 px on each screen | Rule K-4 |
| Q-8 | How does a user see the password? | Open. Option A, built until the owner answers: 1 button with the eye and 1 name, with the ink fill while the text shows. Option B: 2 names and 2 icons, `eye` and `eye_off`, and no fill | Rule K-4 |
