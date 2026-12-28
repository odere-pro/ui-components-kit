---
description: "The spec of the Popover: a button that opens a small panel with any content, while the page behind it stays in use."
tags: [spec, component]
timestamp: 2026-12-23T10:31:00Z
---

# Popover

Bottom line: a Popover is a quiet button that opens a small panel next to it. The panel holds any content, for example a short form or details. The page behind it stays in use.

## Purpose

- The Popover holds content that the user needs for a moment, next to the control that it belongs to.
- Do not use it for a list of actions. The [Menu](Menu.md) does that. Do not use it for a question that the user must answer. The [Dialog](Dialog.md) does that. Do not use it for a short hint. The [Tooltip](Tooltip.md) does that.
- The trigger is a quiet [Button](Button.md) with `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`.
- The panel has `role="dialog"` with no `aria-modal`, because the page stays in use. It has `aria-labelledby` with the id of the trigger, so its name is the label of the trigger.
- The behaviour `popoverPanel` of the core package owns the open state. The trigger has the `hidden` attribute until the behaviour binds.
- The panel opens under the trigger, at its start side. If no space is below, it opens above. It stays 8 px or more inside the viewport. A panel that is too high scrolls inside itself.
- The panel follows the trigger when the page scrolls. It also finds its place again when its content gets another size, for example when a [Field](Field.md) shows an error.
- The panel closes when the user presses the trigger again, presses Escape, or presses outside it. It also closes when the focus goes to another part of the page.
- After the trigger or Escape closes the panel, the focus is on the trigger (Web Content Accessibility Guidelines (WCAG) 2.4.3). After a press outside, the focus goes where the user pressed.
- A page closes the panel from its own code with `popoverPanel.closePopover(root)`, for example after the user applies a form. The focus then goes back to the trigger.
- A page that opens a Dialog from the panel closes the panel first. So the Dialog gives the focus back to the trigger.
- The panel can hold a Menu. Escape then closes the Menu first, and the next Escape closes the panel. The panel never holds a second Popover.
- The panel is a native popover, so it is on top of each other part of the page, and no parent cuts it.
- The Popover writes no `style` attribute and no inline event handler. The behaviour sets the place of the panel with a property of the element.
- In print, the Popover does not show.
- The Popover holds no fixed text. Each text comes from a prop or the slot.

Keyboard:

| Control | What the user presses | What happens |
|---|---|---|
| The trigger | Enter or Space | The panel opens. The focus moves to the first form field, or to the panel if it has no form field. If the panel is open, it closes |
| The panel | Tab or Shift+Tab | The focus moves through the controls of the panel in their order. Before the first control is the trigger. After the last control, the panel closes and the focus moves on to the page |
| The panel with no control in it | Tab from the trigger | The focus moves to the panel, so the arrow keys can scroll a long text |
| The trigger or the panel | Escape | The panel closes, and the focus goes back to the trigger |

- Screen reader: it reads the label of the trigger, that it opens a dialog, and if the panel is open. When the panel opens, it reads the role and the name of the panel.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the trigger and the panel |
| trigger | A quiet [Button](Button.md) | The parts of that spec | Opens the panel |
| panel | `div` with `role="dialog"`, `popover="manual"` and `tabindex="-1"` | `panel` | The card with the content of the default slot. With no control in the slot, the open panel has `tabindex="0"` (WCAG 2.1.1) |

- The Popover has the slot `icon` for the icon of the trigger, as the Button.
- The blocks of the slot are 13 px apart.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The label of the trigger and the name of the panel |
| `iconAlone` | `boolean` | `false` | The trigger shows only the icon of the slot, 34 by 34 px. A screen reader reads the label |

- The Popover sends no event. The controls in the slot send their own events.
- Core refuses an empty `label`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | Only the trigger shows, as a quiet button (K-1) |
| open | The user opened the panel | The panel grows from 92% and 6 px lower (M-3). The card has a 1 px line and a soft shadow, as a menu (K-4). The trigger has the ink fill (K-1, Q-3) |
| focus-visible | The panel has the keyboard focus, because it has no form field | The 2 px ring in `color.focus` (L-4) |
| print | The page prints | No Popover (C-8) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | K-4, C-1, C-2 | The fill of the panel |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px | K-4, L-4 | The line around the panel (Q-1) |
| `shadow.soft` | `--ui-shadow-soft` | 8 px down, 21 px blur, 12% black | K-4, L-4 | The shadow under the panel (Q-1) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The text of the panel |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px out | L-4 | The focus ring of the panel |
| `radius.large` | `--ui-radius-large` | 13 px | L-3, L-5 | The corners of the panel |
| `space.5` | `--ui-space-5` | 21 px | L-3 | The padding P of the panel, with its line inside |
| `space.4` | `--ui-space-4` | 13 px | L-3 | Between 2 blocks of the slot |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The trigger to the panel, and the least space to the edge of the viewport |
| `width.dialog` | `--ui-width-dialog` | 420 px | Q-2 | The largest width of the panel |
| `font.sans`, `type.body.*` | `--ui-font-sans`, `--ui-type-body-*` | 16 px on 26 px | T-1, T-2 | The text of the panel |
| `duration.menu`, `easing.menu`, `distance.menu`, `scale.menu` | `--ui-duration-menu`, `--ui-easing-menu`, `--ui-distance-menu`, `--ui-scale-menu` | 450 ms, 6 px, 92% | M-3 | The panel opens. It closes at once |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The dialog pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA), with no modal: `aria-haspopup`, `aria-expanded`, `aria-controls` and `role="dialog"` with a name (WCAG 4.1.2). Each action works with the keyboard, and the focus is never locked in (WCAG 2.1.1, 2.1.2). The panel closes when the focus leaves it, so it never covers the focused control (WCAG 2.4.11) |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Popover, trigger, panel, open and closed are terms of the vocabulary |
| DS-5 | The trigger has the ring of the Button. The panel and each control in the slot have their own 2 px ring |
| DS-6 | The trigger is 34 px high (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The panel opens with the motion of a menu. Reduced motion sets the durations to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Name the run" }`, with a short form in the slot | A form with 1 field and 1 button. The first focus is on the field |
| `iconAlone` | `{ label: "Details of the run", iconAlone: true }`, with an icon in the slot `icon` and a text in the default slot | A trigger with an icon alone. The first focus is on the panel |
| `long` | `{ label: "Show how the agent counts the orders of each store" }`, with a long text in the slot | A long label and a panel that scrolls inside itself |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `keyboard` | As `default` | Tab through the controls in their order, Escape, and the focus back on the trigger. The trigger has the ink fill only while the panel is open (Q-3) |
| `atTheEnd` | As `default`, at the end side of the last line of the viewport | A panel above its trigger, 8 px inside the viewport |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | L-3 gives a popover its padding and its corners. L-4 lets only a menu, a toast and a dialog have a shadow, and names no line for a popover | A: the line and the soft shadow of a menu, and L-4 and K-4 name the popover. B: only the shadow. The component has A |
| Q-2 | No rule gives the width of a popover | A: as wide as its content, and 420 px (`width.dialog`) at most. B: a fixed width for each popover. The component has A |
| Q-3 | The trigger had the same look with the panel open and closed | A: the ink fill of K-1 while the panel is open. B: the quiet fill. Answered A, 2026-12-27: "all toggle buttons must have toggle state", with the option "Ink fill when on" |
