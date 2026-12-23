---
description: "The spec of the ButtonGroup: a named group that puts Buttons that belong together in 1 row that wraps."
tags: [spec, component]
timestamp: 2026-12-23T16:00:00Z
---

# ButtonGroup

Bottom line: a ButtonGroup puts [Buttons](Button.md) that belong together in 1 row, with the gap of the button rules. It gives the row a name for a screen reader.

## Purpose

- Use 1: a set of actions for the same item, such as "Send the report", "Save a draft" and "Cancel".
- Use 2: a set of Buttons with `pressed`, such as the columns that a table shows. Each Button is on or off alone, and it acts at once.
- It is not a radio group. For 1 choice in a form, use an [OptionGroup](OptionGroup.md). For more than 1 choice in a form, use a [CheckboxGroup](CheckboxGroup.md). For the filter of a [DataTable](DataTable.md), use a [FilterBar](FilterBar.md).
- The root is a `div` with `role="group"` and `aria-label`. No native element gives a named group outside a form (Web Content Accessibility Guidelines (WCAG) 1.3.1).
- The page fills the slot with Buttons and owns what they do. The group holds no logic and no script.
- One Button of a set of actions can have the seal. C-3 gives how many for a page.
- Keyboard: each Button is its own tab stop. Tab moves in the order of the page, and Enter and Space press the Button. The arrow keys do nothing, because the group is not a toolbar.
- Screen reader: it reads the name of the group at its first Button, then the label. For a Button with `pressed`, it also reads the state.
- The group writes no `style` attribute and no inline event handler. The name comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` with `role="group"` | `root` | The row, with the name of the group |
| slot | The default slot | None | The Buttons. A [Menu](Menu.md) or a [CopyButton](CopyButton.md) can be one of them |

- The Buttons wrap to the next row when they do not fit. The gap between 2 rows is the gap between 2 Buttons (Q-1).
- A Button with a long label wraps inside its box, and the other Buttons keep their height at its centre (Q-2).
- The row starts at the start side. A Dialog and a Toast put their buttons at the end side with their own style.
- The group has no outer margin. The parent layout sets the space around it (L-3).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the group, for a screen reader. Name what the Buttons share: "Actions of the report" |

- An attribute that is not a prop goes to the root. A page with a visible title for the group can give `aria-labelledby` with the `id` of that title. It wins over `aria-label`. See [Attributes of the root](README.md#attributes-of-the-root).
- The group sends no event of its own. The page listens to `click`.
- Core refuses an empty `label`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | A row of Buttons. Each Button has its own states (K-2) |

- In print, the group shows its Buttons as they are, because the [Button](Button.md) prints. The slot `actions` of a [Card](Card.md) hides them.
- In forced colours, a Button with `pressed` has the system colours of a selected text ([Button](Button.md)).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.3` | `--ui-space-3` | 8 px | K-1, L-3 | Between 2 Buttons, and between 2 rows |
| `space.4` | `--ui-space-4` | 13 px | K-1, L-3 | The same, when the group holds a large Button |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | `role="group"` with a name (WCAG 1.3.1, 4.1.2). Each Button is a native `button`. The order of the page is the order of the focus (WCAG 2.4.3) |
| DS-2 | The group has no colour. The Button gives its pairs |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | ButtonGroup, Button, label, slot and pressed are terms of the vocabulary |
| DS-5 | The focus ring of a Button needs 4 px, and the gap is 8 px. So 2 Buttons never cover a ring (L-4) |
| DS-6 | Each Button is 34 px high or more (L-3, WCAG 2.5.8) |
| DS-7 | The group has no motion |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Actions of the report" }` | 3 actions, one with the seal |
| `pressed` | `{ label: "Columns of the table" }` | 3 Buttons with `pressed`, 2 of them on |

- The stories fill the slot. `Large` shows the gap of 13 px, and `Narrow` shows 2 rows at 320 px.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-1 gives the gap between buttons. No rule gives the gap between 2 rows of buttons | A: the same gap, 8 px or 13 px, as the slot `actions` of a Card. B: 1 step smaller. Open: the build uses option A |
| Q-2 | No rule gives the height of a short Button next to a Button that wraps | A: each keeps its own height, at the centre, as in a Card. B: all have the height of the highest one, as in a Dialog. Open: the build uses option A |
