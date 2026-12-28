---
description: "The spec of the TagField: a form field where the user adds several short texts, each one with a button that removes it."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# TagField

Bottom line: a TagField is 1 form field for several short texts. The user types a text and presses Enter, and the text joins the list under the field. A press on an entry removes it.

## Purpose

- The user gives an item several words, such as subjects or names. A new word is permitted.
- The label, the edge, the help text, the message and the states are those of the [Field](Field.md).
- With `suggestions`, the field has the list and the keys of the [Autocomplete](Autocomplete.md). It uses the same behaviour.
- The entries are a list under the field. Each entry is a [Button](Button.md) of the variant `chip` with its text and a close icon.
- The form sends each entry natively, with the same `name`. A hidden `input` in each list item holds it.
- The behaviour `entryList` of the core package adds and removes the entries.
- With no script, the field is a normal text field with the entries as 1 text, with a comma between 2 entries. The server splits the text.
- The TagField holds no fixed text. It writes no `style` attribute and no inline event handler.

### Add an entry

- Enter adds the text of the field and empties the field. With an empty field, Enter does what the browser does in each form.
- The Button `addLabel` does the same. A user with a touch screen or a voice command needs it.
- The choice of a suggestion adds it at once.
- A pasted text with commas or line ends becomes several entries.
- The behaviour removes white space at the 2 ends of a text. An empty text adds nothing.
- A text that is in the list already is not added again. Capitals and accents do not count. The text stays in the field, and the status region reads `knownText`.
- While an input method composes a text, Enter goes to the input method.
- A text in the field that the user did not add is not lost: when the user leaves the field, it stays there. When the form is sent, it becomes the last entry.

### Remove an entry

- A press on an entry removes it. The focus moves to the next entry, or to the one before when it was the last. With no entry left, it moves to the field.
- Backspace in an empty field moves the focus to the last entry. It removes nothing, so 1 key too many loses no data.
- Backspace or Delete on an entry removes it.
- The page can refuse a change: it calls `preventDefault()` on the event. A page that saves on a server does this and later calls `setEntries(root, values)`.

Keyboard:

| Focus | What the user presses | What happens |
|---|---|---|
| The field | Enter | Adds the text. With a marked suggestion, adds the suggestion |
| The field | Backspace, with no text | The focus moves to the last entry |
| The field | Tab | The focus moves to the Button `addLabel`, then to each entry |
| An entry | Enter, Space, Backspace or Delete | Removes the entry |

- Screen reader: the name of an entry is `removeLabel`, such as "Remove Malmö". The status region reads `addedText` or `removedText` after each change (Web Content Accessibility Guidelines (WCAG) 4.1.3).

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** A form field where the user adds several short texts, also new ones, and removes each one with a press.

**Intent:** The user wants to give an item several words of their own, and to take 1 of them away again.

### Use it when

- An item gets several short words, such as the subjects of an article or the names of a group.
- Known words exist, and a new one is permitted too. Set `suggestions`.

### Use something else when

- Only the options of a fixed list are permitted: use a MultiSelect or a CheckboxGroup.
- The user gives 1 text: use a Field. If it is often one of a known list, use an Autocomplete.
- The text has more than 1 line: use a TextArea.
- The words filter the rows of a table: use a FilterBar.
- The page only shows the words, and nobody changes them: write them as a text.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| MultiSelect | Use something else when | A word that is not in the list is permitted: use a TagField. |
| Autocomplete | Use something else when | The user gives several texts, and a new one is permitted: use a TagField. |
| Field | Use something else when | The user gives several short texts in 1 field: use a TagField. |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of the form field |
| label, box, control, panel, message, help | The parts of the [Autocomplete](Autocomplete.md) | The parts of that spec | The text field |
| add | A quiet Button | The parts of that spec | Adds the text. It sits at the end side of the control |
| entries | `ul` with `role="list"` | `entries` | The list, with the name of the label. It has `hidden` when it is empty |
| entry | `li` with a `chip` Button and a hidden `input` | `entry` | 1 text |
| status | `p` with `role="status"` in a [VisuallyHidden](VisuallyHidden.md) | `status` | The last change, for a screen reader |

- The order is the label, the control with its Button, the message, the help text and the entries.
- The entries wrap. A long entry wraps inside its Button.
- The TagField has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name` of each entry in the form |
| `addLabel` | `string`, required | None | The text of the Button that adds |
| `removeLabel` | `string` with `{entry}`, required | None | The name of an entry for a screen reader, such as "Remove {entry}" |
| `addedText` | `string` with `{entry}`, required | None | What a screen reader hears after an entry is added |
| `removedText` | `string` with `{entry}`, required | None | What a screen reader hears after an entry is removed |
| `knownText` | `string` with `{entry}`, required | None | What a screen reader hears when the text is in the list already |
| `values` | List of `string` | No entry | The first entries. After the first render, the component owns them |
| `suggestions` | List of `string` | No list | The options of the Autocomplete. A text that is an entry already does not show |
| `emptyLabel` | `string` | No value | The text when no suggestion matches. `suggestions` needs it |
| `countLabel` | `string` with `{count}` | No value | The number of suggestions for a screen reader. `suggestions` needs it |
| `help` | `string` | No value | The help text |
| `message` | `string` | No value | What is wrong and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message. A `message` needs it |
| `required` | `boolean` | No value | The browser refuses the form while there is no entry |
| `disabled` | `boolean` | No value | The user cannot add or remove |

| Event | Payload | When |
|---|---|---|
| `addEntry` | `{ value }` | Before an entry is added. It can be cancelled |
| `removeEntry` | `{ value }` | Before an entry is removed. It can be cancelled |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). A paste of 3 texts sends 3 events.
- Core refuses an empty required text, and a text with no `{entry}` where the table asks for it.
- Core refuses an empty entry and 2 entries with the same text.
- Core refuses `suggestions` with no `emptyLabel` or no `countLabel`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The user can add | The edge of a Field, and quiet chips under it (K-4, K-1) |
| hover | The pointer is on an entry | Ink at 11% (K-2). The field has no change (K-4) |
| held | The user holds an entry | Ink at 15% (K-2) |
| focus-visible | The field, the Button or an entry has the keyboard focus | The 2 px ring, 2 px outside the edge (K-2, L-4) |
| invalid | `message` has a text | The error edge, the icon and the word (K-4, K-5) |
| disabled | `disabled` is `true` | 40% opacity on the label, the field and each entry (K-2, K-4) |
| touch screen | The pointer is coarse | An entry is 34 px high or more, with 8 px between 2 entries (L-3, K-1) |
| print | The page prints | The label and each entry as a text in ink. No close icon and no Button (C-8) |

- A new entry shows at once, with no motion.

## Tokens

The component style reads only `--ui-*` variables. The field has the tokens of the [Autocomplete](Autocomplete.md), and an entry has those of the [Button](Button.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.3` | `--ui-space-3` | 8 px | K-1, K-4 | The control to its Button, between 2 entries, and the field to the entries |
| `space.2` | `--ui-space-2` | 5 px | L-3 | The text of an entry to its icon |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The close icon |
| `height.control` | `--ui-height-control` | 34 px | K-1, L-3 | The height of the control, the Button and an entry |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `label`, `input`, `ul` and `button` (WCAG 1.3.1, 4.1.2). The status region (WCAG 4.1.3). The visible text of an entry is in its name (WCAG 2.5.3). The focus moves to the next entry (WCAG 2.4.3) |
| DS-2 | The pairs of the Field and of the chip Button (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | TagField and the prop names with "entry" are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | The control and each Button have the 2 px ring |
| DS-6 | Each control is 34 px high (WCAG 2.5.8) |
| DS-7 | The fade of the fill stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "Subjects"`, 3 entries, a help text | The field and the entries |
| `empty` | No `values` | Only the field |
| `suggestions` | 2 entries, 6 suggestions | The list, without the 2 entries |
| `invalid` | `message` and `invalidLabel` | The error |
| `required` | `required: true`, no `values` | The browser refuses the form until there is an entry |
| `disabled` | As `default`, `disabled: true` | No change is possible |
| `long` | 12 entries, 1 of 80 characters | The wrap at 320 px |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `keyboard` | As `default` | Enter, Backspace and Delete, and the place of the focus |
| `refused` | As `default` | `preventDefault()` keeps the list, and `setEntries` changes it later |
| `paste` | As `empty` | "Malmö, Lund, malmo" gives 2 entries |

## Acceptance

- Enter with the text " Lund " adds "Lund", empties the field and does not send the form. Enter with no text sends the form.
- The form sends each entry with the same `name`, also a text that the user typed and did not add.
- Backspace in an empty field removes nothing. A second Backspace removes the last entry.
- After the last entry goes away, the focus is in the field.
- A screen reader hears 1 text for each change.
- With no script, the field holds "Stockholm, Malmö" and the form sends it.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Where do the entries sit? | A: under the field, as chips of 34 px. B: inside the edge of the field, in front of the text. The component has A. B needs an entry of 21 px, and L-3 says that a part of 21 px is never pressable |
| Q-2 | Does a comma add an entry while the user types? | A: no, only Enter, the Button, a suggestion and a paste. B: yes. The component has A, because a text can hold a comma |
| Q-3 | L-5 gives a tag corners of 5 px, and a control 8 px | A: 8 px, because the entry is a Button. B: 5 px. The component has A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| TagField | component | A form field where the user adds several short texts |
| entry | anatomy | 1 text of a TagField. The vocabulary has the entry of a Menu. This adds a second use |
| entryList | behaviour | The logic that adds and removes the entries of a TagField |
