---
description: "The forms of the library: where to find each rule of a field, a check box, an error and the buttons of a form, and what no rule gives yet."
tags: [design, forms]
timestamp: 2026-12-23T10:30:00Z
---

# Forms

Bottom line: a form uses the Field, the TextArea, the FileField, the Slider, the Select, the MultiSelect, the Autocomplete, the TagField, the Checkbox, the ErrorSummary and the buttons of the library, and it has no look of its own. This file has no rule. It points to the home of each rule that a form needs.

## The rules that a form needs

| Part of the form | What the rule gives | Rule |
|---|---|---|
| Field, TextArea, FileField, Select, MultiSelect, Autocomplete and TagField | The label, the edge, the help text, the invalid state, the disabled state, a required field and the space between fields | K-4 of [components.md](components.md) |
| Slider | The label, the help text, the disabled state and the control colour | K-4 of [components.md](components.md) |
| Checkbox | The box, its label or a hidden label, its row, the checked state and "some chosen" | K-4 of [components.md](components.md), L-5 of [component-rules.md](component-rules.md) |
| Error | The icon, the word and the message | K-5 of [components.md](components.md), P-7 of [the principles](principles/README.md) |
| Summary of the errors of a form | The Callout at the top, its text and its links | K-5 of [components.md](components.md) |
| Line of a field that an agent filled | The icon, the words, the place, and when the line goes away | K-4 of [components.md](components.md) |
| Main button and other buttons | Which button has the seal, and the look of the others | C-3 of [colour.md](colour.md), K-1 of [components.md](components.md) |
| Form in a dialog | The padding, the space above the buttons and the first focus | K-8 of [components.md](components.md) |
| Height, padding and focus ring | The size of each control and its ring | L-3 and L-4 of [component-rules.md](component-rules.md) |
| Text of a label, a help text and an error | How to write it | [content.md](principles/content.md) |
| Open list and open panel | The card, its line, its shadow and an entry of a list, as a menu | K-4 of [components.md](components.md), L-3 and L-4 of [component-rules.md](component-rules.md) |

The specs of the [Field](../../specs/Field.md), the [TextArea](../../specs/TextArea.md), the [FileField](../../specs/FileField.md), the [Slider](../../specs/Slider.md), the [Select](../../specs/Select.md), the [MultiSelect](../../specs/MultiSelect.md), the [Autocomplete](../../specs/Autocomplete.md), the [TagField](../../specs/TagField.md), the [Checkbox](../../specs/Checkbox.md) and the [ErrorSummary](../../specs/ErrorSummary.md) give the props and the behaviour.

## Which control for which value

| The value | Control |
|---|---|
| A short text, an email, an address, a phone number or a password | Field, with the `type` that fits |
| A number, a day or a time | Field of the type `number`, `date`, `time` or `datetime-local` |
| A value on a scale, when the exact number is not important | Slider |
| A text to search for | Field with `type="search"`. To search the pages of an app, use the [SearchDialog](../../specs/SearchDialog.md) |
| A text of more than 1 line | TextArea |
| A message to an agent | [Composer](../../specs/Composer.md) |
| 1 or more files | FileField |
| 1 of a few | [OptionGroup](../../specs/OptionGroup.md). For a group that the page draws itself, use the [Option](../../specs/Option.md) |
| 1 of many | Select |
| Several of a few | [CheckboxGroup](../../specs/CheckboxGroup.md) |
| Several of many | MultiSelect |
| Several short texts, also new ones | [TagField](../../specs/TagField.md) |
| On or off | [Checkbox](../../specs/Checkbox.md) |
| Type and find | Autocomplete |
| Act at once, with no form | [ButtonGroup](../../specs/ButtonGroup.md) |

The guide shows these controls on its page 10.

## What the library does not have

These values have no control of their own. A part that exists does the work.

| Value or part | Use this | Why |
|---|---|---|
| A switch | [Checkbox](../../specs/Checkbox.md), or a Button with `pressed` to act at once | Each is on or off. 2 looks for 1 meaning make the user guess |
| A month or a week | 2 [Selects](../../specs/Select.md) for the month and the year, or a Field of the type `date` for the first day | Safari on a computer and Firefox have no picker for the types `month` and `week`. The user then sees an empty text field with no help |
| A colour | Field of the type `text`, with the form of the value in `help` | A colour has a written form, such as `#C84C0C`, that the user can copy and compare |

## What no rule gives yet

Do not choose a value for these. Each one is a question for the owner.

- The width of a form on a page, and the space between its fields outside a card and a dialog.
- The space from the last field to the buttons outside a dialog, and the side and the order of the buttons.
- The line and the shadow of an open panel, such as the panel of a [MultiSelect](../../specs/MultiSelect.md). L-4 permits a shadow only on a menu, a toast and a dialog. The [Popover](../../specs/Popover.md) has the same question.
- A group of fields with a title. A group of options has its own component: the [OptionGroup](../../specs/OptionGroup.md) for 1 choice and the [CheckboxGroup](../../specs/CheckboxGroup.md) for more than 1. Their specs hold the open questions about their look.
- The look of a form after it is sent. While it sends, its button shows the state (K-2 of [component-rules.md](component-rules.md)).
- A field while an agent changes a value that the user wrote.
