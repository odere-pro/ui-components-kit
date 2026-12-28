---
description: "The spec of the OptionGroup: a native fieldset with a legend and a list of Options, for 1 choice in a form."
tags: [spec, component]
timestamp: 2026-12-23T16:00:00Z
---

# OptionGroup

Bottom line: an OptionGroup asks 1 question and shows each answer as an [Option](Option.md). The user picks 1. It has a visible title, a help text and an invalid state, as the [Field](Field.md) has.

## Purpose

- The user picks 1 option of a short list and sees all options at the same time.
- Use a native list when there are many options or little space. Use a [CheckboxGroup](CheckboxGroup.md) for more than 1 choice. Use a [ButtonGroup](ButtonGroup.md) for Buttons that act at once.
- The root is a native `fieldset`, and its `legend` is the name of the group (Web Content Accessibility Guidelines (WCAG) 1.3.1).
- The `fieldset` has `role="radiogroup"`. The native role `group` cannot tell a screen reader that a choice is required or invalid, and `radiogroup` can. The `legend` stays the name.
- With `required`, each Option has the native `required`. 1 checked Option is then enough for the browser. The page writes in the `label` that a choice is required (K-4).
- `aria-describedby` on the root names the message and the help text, the message first. With a `message`, the root has `aria-invalid="true"` (WCAG 3.3.1).
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- The group works in a native `form` with no script. The form sends `name` with the value of the checked Option, and nothing when none is checked.
- With no `value`, no Option is checked. Do so when a first choice would push the user. The user cannot go back to no choice, so give an option such as "None" when that is an answer.
- The group sets no live region. After a failed send, the page moves the focus to the first Option of the first invalid group.
- Keyboard: Tab moves into the group, to the checked Option or the first one. The arrow keys move the choice. Tab leaves the group. The browser gives these keys.
- Screen reader: it reads the legend, the message and the help text at the first Option, then the label, the state and the place in the group.
- The group writes no `style` attribute and no inline event handler. It holds no fixed text.
- `filledLabel` shows who filled the value, between the message and the help text. The line goes away when the user changes the value. The [Field](Field.md) tells how it works in each library.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `fieldset` with `role="radiogroup"` | `root` | Holds the group |
| label | `legend` | `label` | The visible name of the group, from the prop `label` |
| row | [Option](Option.md) | None | 1 for each entry of `options`, in their order |
| message | `p` | `message` | The error icon, the word and the message. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The message sits above the help text, as in the [Field](Field.md) (K-4).
- The group has no slot. It fills the width of its container, and the container sets the space around it (L-3).
- A long legend, label, message and help text wrap.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the group |
| `name` | `string`, required | None | The native `name` of each Option |
| `options` | Array of `{ value, label, disabled? }`, required | None | The choices, in their order |
| `options[].value` | `string`, required | None | What the form sends for the option. It can be empty |
| `options[].label` | `string`, required | None | The visible text of the option |
| `options[].disabled` | `boolean` | No value | The user cannot pick this option now |
| `value` | `string` | No value | The value of the Option that is checked at first |
| `help` | `string` | No value | The help text under the options |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `message` | `string` | No value | What is wrong and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". Give it with each `message` (K-4). With no `message`, it gives a script the place for one |
| `required` | `boolean` | No value | The user must pick 1 option before the browser sends the form |
| `disabled` | `boolean` | No value | The native `disabled` of the `fieldset`. No option takes the focus, and the form sends none |

- An attribute that is not a prop goes to the root `fieldset`. See [Attributes of the root](README.md#attributes-of-the-root).
- The group sends no event of its own. The page listens to the native `change` event on the root.
- An empty optional prop is the same as no prop. See [Optional props](README.md#optional-props). A `value` that is no option checks none. So no optional prop alone breaks the group.
- Core refuses an empty `label`, an empty `name`, a list with no option, an option with no label and 2 options with the same value.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The user can pick | The rows of the Option (K-4) |
| focus-visible | A control has the keyboard focus | The ring of the Option (L-4) |
| invalid | `message` has a text | The error icon and the word in front of the message (K-4, K-5). The boxes do not change (Q-2) |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the legend and the rows, no pointer (K-2, K-4). The help text keeps its colour, because the user can still read it |
| print | The page prints | The controls keep their marks (C-8) |

- An option with `disabled` has the disabled look alone.

## Tokens

The component style reads only `--ui-*` variables. `styles/shared/choice-group.css` holds the rules of the OptionGroup and the CheckboxGroup. The label, the help text and the message have the style of the Field, from `styles/shared/form-text.css`. The rows have the style of the [Option](Option.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The legend, the word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text, the line of the agent |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | C-4, K-5 | The error icon |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The icon to the word, and the message to the help text |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-small-*` | The roles of T-2 | T-2, K-4 | The legend, and the text under the options |

- The rows have no space between them, because each row is 34 px high (L-3).
- The padding of the first and the last row gives the space of K-4: 9 px from the legend to the first box, and 4 px from the last label to the text under it (Q-1).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `fieldset`, `legend` and radio buttons (WCAG 1.3.1, 4.1.2). `role="radiogroup"` is an allowed role of a `fieldset`, and it only adds `aria-required` and `aria-invalid`. `aria-describedby` names the text under the group (WCAG 3.3.1, 3.3.2). A change of the choice never changes the page (WCAG 3.2.2) |
| DS-2 | The legend and the message are ink on the page: 17.66 and 16.44 to 1. The help text has 5.10 to 1 or more on the page and the surface (C-5). The Option gives the pairs of its control |
| DS-3 | The style uses only the variables of the section "Tokens" and of the Option |
| DS-4 | OptionGroup, Option, options, help, message and `invalidLabel` are terms of the vocabulary. The text writes "legend" for the native element |
| DS-5 | The ring of each Option (L-4). The group cuts none |
| DS-6 | Each row is 34 px high, and the full row is the target (L-3, WCAG 2.5.8) |
| DS-7 | The group has no motion |

## Fixtures

The options are "Each day" (`day`), "Each week" (`week`) and "Each month" (`month`).

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "Send the report"`, `value: "week"`, `help: "The report comes at 08:00."` | A choice with a help text |
| `noChoice` | `label: "Send the summary"` | No checked Option |
| `invalid` | `label: "Send the orders (required)"`, `required: true`, `message: "No option is chosen. Choose how often the orders come."`, a help text | The icon and the word, above the help text |
| `required` | `label: "Send the invoice (required)"`, `required: true` | The label says that a choice is required |
| `disabled` | `label: "Send the backup"`, `value: "day"`, `disabled: true`, a help text | A group that the user cannot use now |
| `disabledOption` | `label: "Send the forecast"`, `value: "month"`, "Each day" with `disabled: true` | 1 option that the user cannot pick |
| `filled` | `label: "Send the plan"`, `value: "day"`, `filledLabel: "Filled by agent-2"`, a help text | The line of the agent under the options |
| `long` | A long `label`, option, `message` and `help` | Each text wraps at 320 px |

- Each fixture has its own `name`, so that 2 of them on a page stay 2 groups.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-4 gives 8 px from a label to its field and 5 px from a field to its help text. A row has a padding of its own, and no rule says if the space of K-4 comes on top | A: no more space, so the user sees 9 px and 4 px. B: 8 px and 5 px on top of the row, so the user sees 17 px and 9 px. Open: the build uses option A, the closest to what K-4 shows |
| Q-2 | K-4 says that a check box has no invalid state. No rule gives the look of an invalid group | A: only the icon, the word and the message under the group. B: also the error edge on each box. Open: the build uses option A, as K-4 says |
| Q-3 | No rule says if a group can put its options side by side | A: 1 option on each row. B: a prop that puts short options in 1 row that wraps. Open: the build uses option A |
