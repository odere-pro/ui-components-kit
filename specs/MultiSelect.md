---
description: "The spec of the MultiSelect: a button with a short summary of the choice that opens a panel of native check boxes."
tags: [spec, component]
timestamp: 2026-12-23T15:00:35Z
---

# MultiSelect

Bottom line: a MultiSelect is one form field with 0 or more choices in a small space. A button in the look of the [Select](Select.md) shows a short summary, and it opens a panel with one native check box for each option.

## Purpose

- The user picks more than one option, and the page has no space for the full list. If the space is there, use a [CheckboxGroup](CheckboxGroup.md).
- The label, the edge, the help text, the message and the states are those of the [Field](Field.md).
- Each option is a [Checkbox](Checkbox.md). The form sends each checked box natively, with the same `name`.
- The summary shows `noneLabel` for no choice, the label of the option for 1 choice, and `countLabel` with the number for 2 or more (Q-1). It changes when a box changes and when the form goes back to its first state.
- The behaviour `multiSelectPanel` of the core package owns the panel. It has the rules of the [Popover](Popover.md): the panel follows the button, stays 8 px or more inside the viewport and scrolls inside itself. It closes on Escape, on a press outside and when the focus leaves.
- The panel is as wide as its control or wider.
- Before the script runs, the button opens the panel natively with `popovertarget`.
- In a browser with no script, the button does not show, and the check boxes are on the page in the card. So the user can still use each one, and the summary is never old.
- With `required`, the browser refuses the form while no box is checked. The panel then opens and the first box has the focus. The text is `requiredMessage`. With no `requiredMessage`, it is the text of the browser. With no script, only the server can check it.
- A page can check the form with `checkValidity()`. The browser then moves no focus, so the panel does not stay open.
- The name of the button is the label and the summary, such as "Stores 2 stores". The panel is a `group` with the name of the label.
- `aria-describedby` on the button and on the panel names the message and the help text, the message first (Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- The roles of the button and the panel take no `aria-invalid`, and no 1 box is wrong. So the word and the message say that the MultiSelect is invalid, as in a [CheckboxGroup](CheckboxGroup.md).
- The MultiSelect writes no `style` attribute and no inline event handler. The behaviour sets the place of the panel with a property of the element.
- The MultiSelect holds no fixed text. Each text comes from a prop.

Keyboard:

| Control | What the user presses | What happens |
|---|---|---|
| The button | Enter or Space | The panel opens. The focus moves to the first check box. If the panel is open, it closes |
| A check box | Space | The box goes on or off, and the summary changes |
| The panel | Tab or Shift+Tab | The focus moves through the check boxes. After the last one, the panel closes and the focus moves on to the page |
| The button or the panel | Escape | The panel closes, the choice stays, and the focus goes back to the button |

- Screen reader: it reads the label, the summary, that the button opens a part, and if the part is open. In the panel, it reads the group, then each box with its state.
- `filledLabel` shows who filled the value, between the message and the help text. The line goes away when the user changes the value. The [Field](Field.md) tells how it works in each library.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label` |
| box | `div` | `box` | Holds the control, the chevron and the panel |
| control | `button` | `control` | Opens the panel |
| summary | `span` | `summary` | The short text of the choice, in the control |
| chevron | An icon with `aria-hidden="true"` | `chevron` | Shows that the control opens: `chevron_down` at 16 px (M-2) |
| panel | `div` with `role="group"` and `popover` | `panel` | The card with one [Checkbox](Checkbox.md) for each option |
| message | `p` | `message` | The error icon, the word and the message of the invalid state. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The message sits above the help text, so it is the first text after the control (K-4).
- The MultiSelect has no slot.
- A long summary wraps, and the control grows with it. A long option wraps in the panel.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `options` | Array of `{ value, label }`, required | None | The options, in their order |
| `options[].value` | `string`, required | None | The value of the check box in the form |
| `options[].label` | `string`, required | None | The label of the check box |
| `values` | Array of `string` | No value | The values of the boxes that are checked first |
| `noneLabel` | `string`, required | None | The summary for no choice, such as "No store" |
| `countLabel` | `string`, required | None | The summary for 2 or more choices, with `{count}` for the number, such as "{count} stores" |
| `help` | `string` | No value | The help text under the control |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". With no `message`, it gives a script the place for one |
| `required` | `boolean` | No value | The user must check 1 box or more |
| `requiredMessage` | `string` | No value | The text that the browser shows when the user checks no box |
| `disabled` | `boolean` | No value | The native `disabled` attribute on the button and on each check box. The form then sends no value |

- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- The MultiSelect sends no event of its own. The page listens to the native `change` event of the boxes.
- Core refuses an empty `label`, `name` or `noneLabel`, a `countLabel` with no `{count}`, a list with no option, an option with no label, 2 options with the same value, and a value in `values` that is no option.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | The control with its summary: a 1 px edge in the control colour (K-4, L-4) |
| open | The user opened the panel | The panel grows from 92% and 6 px lower (M-3). The card has a 1 px line and the soft shadow, as a menu (K-4, L-4). The control has the ink fill, and its summary and its chevron have `color.page` (K-1, Q-7) |
| hover | The pointer is over the control | No change, also on the ink fill (K-4, K-1) |
| focus-visible | The control has the keyboard focus | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| invalid | `message` has a text | The error edge, the error icon and the word in front of the message (K-4, K-5). The open control keeps the error edge around the ink fill (Q-7). With no script, the card has the error edge |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control, as the [Field](Field.md) (K-2, K-4). The help text keeps its colour |
| print | The page prints | The edge is ink (C-8). An open panel does not print |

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
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control. The row of a check box has the same height |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P of the control and of the panel (Q-2), less the 1 px edge |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control, the summary to the chevron, the control to the panel, and the least space to the edge of the viewport |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the text under it |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners of the control |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon and the chevron. The icon carries its own size: no token yet (SQ-6) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label, the value, the text under the control |
| `color.surface`, `color.line` | `--ui-color-surface`, `--ui-color-line` | The card ground and the line | K-4, C-1 | The card of the panel |
| `radius.large`, `shadow.soft` | `--ui-radius-large`, `--ui-shadow-soft` | 13 px, and the soft shadow of L-4 | L-4, L-5 | The card of the panel |
| `duration.menu`, `easing.menu`, `distance.menu`, `scale.menu` | `--ui-duration-menu`, `--ui-easing-menu`, `--ui-distance-menu`, `--ui-scale-menu` | 450 ms, 6 px, 92% | M-3 | The panel opens. It closes at once |
| `width.dialog` | `--ui-width-dialog` | 420 px | Q-3 | The largest width of the panel, if the control is not wider |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The disclosure pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA) around a group of native check boxes: `aria-expanded`, `aria-controls` and `role="group"` with a name (WCAG 1.3.1, 4.1.2). The focus is never locked in (WCAG 2.1.2). The panel closes when the focus leaves it, so it never covers the focused control (WCAG 2.4.11) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 3.22 to 1 or more. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). The text in the panel has 15.12 to 1 or more on the surface |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | MultiSelect, options, values, panel, `noneLabel` and `countLabel` are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control and on each check box (L-4) |
| DS-6 | The control and each row of the panel are 34 px high or more (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The panel opens with the motion of a menu. Reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Stores", name: "store", options: [{ value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores", values: ["north", "east"] }` | 2 choices, and the number in the summary |
| `empty` | `{ label: "Stores", name: "store", options: [{ value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores" }` | No choice, and `noneLabel` in the summary |
| `one` | `{ label: "Stores", name: "store", options: [{ value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores", values: ["south"], help: "The report counts the orders of these stores." }` | 1 choice, and its label in the summary |
| `invalid` | `{ label: "Stores (required)", name: "store", options: [{ value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores", required: true, requiredMessage: "Choose 1 store or more.", invalidLabel: "Invalid.", message: "Choose 1 store or more.", help: "The report counts the orders of these stores." }` | The error edge, the icon and the word, with the help text under the message |
| `required` | `{ label: "Stores (required)", name: "store", options: [{ value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores", required: true, requiredMessage: "Choose 1 store or more." }` | The browser refuses the form, and the panel opens |
| `disabled` | `{ label: "Stores", name: "store", options: [{ value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores", values: ["north", "east"], disabled: true }` | A MultiSelect that the user cannot use now |
| `filled` | The options of `default`, `values: ["north", "east"]`, `filledLabel: "Filled by agent-2"`, a help text | The line of the agent above the help text |
| `long` | `{ label: "The stores that get the weekly report of the open orders", name: "store", options: [{ value: "all", label: "Each store of the north, the south and the east of the country" }, { value: "north", label: "North" }, { value: "south", label: "South" }, { value: "east", label: "East" }, { value: "west", label: "West" }], noneLabel: "No store", countLabel: "{count} stores", values: ["all"] }` | A long label, a summary that is cut, and an option that wraps |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `keyboard` | As `empty` | Enter, Space, Tab and Escape, and the summary after each change |
| `atTheEnd` | As `default`, near the end of the viewport | A panel above its control |
| `invalidOpen` | As `invalid`, with the panel open | The error edge around the ink fill |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the text of the summary | A: the label for 1 choice, and the number for 2 or more. B: always the number. C: the labels with commas, cut at the end. The component has A |
| Q-2 | L-3 gives a popover a padding of 21 px, and a menu 5 px, because rows of 34 px make a list too large | A: 13 px, so each check box starts at the text of the control. B: 21 px. The component has A |
| Q-3 | No rule gives the width of the panel | A: as wide as the control or its content, and 420 px (`width.dialog`) at most for the content. B: always as wide as the control. The component has A |
| Q-4 | No rule gives the look with no script | A: the check boxes are on the page in the card, and the button does not show. B: the button opens the panel natively, and its summary stays old after a change. The component has A |
| Q-5 | L-4 permits a shadow only on a menu, a toast and a dialog, and names no line for a panel | The same question as Q-1 of the [Popover](Popover.md). The component has the line and the soft shadow of a menu |
| Q-6 | The paper shows the summary, such as "2 stores", and not the names | A: only the summary, as on the screen. B: the label of each checked box. The component has A |
| Q-7 | The control is a field with an edge and no fill (K-4). It is also a button with `aria-expanded`, and it had the same look open and closed | A: the ink fill of K-1 while the panel is open. B: no fill, as each other field. Answered A, 2026-12-27: "all toggle buttons must have toggle state", with the option "Ink fill when on". The [Select](Select.md) is a native control, so it does not change |
