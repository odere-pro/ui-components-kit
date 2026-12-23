---
description: "The spec of the Tooltip: a short text hint for one control, on hover and on keyboard focus."
tags: [spec, component]
timestamp: 2026-12-23T10:31:00Z
---

# Tooltip

Bottom line: a Tooltip gives a short hint for one control. It shows while the pointer is over the control or while the control has the keyboard focus.

## Purpose

- The Tooltip adds a short text to a control, for example what an icon button does or a keyboard shortcut.
- A Tooltip is never the only place of an important text. A finger cannot hover, so a user of a touch screen can miss it. Put an important text on the page, for example in the help text of a [Field](Field.md).
- The hint holds only text, never a control. For a control or longer content, use a [Popover](Popover.md).
- The default slot holds one control, for example a [Button](Button.md) or a [Link](Link.md). Do not put a [Menu](Menu.md) or a Popover in it, because their list and panel open at the same place.
- The hint does not repeat the label of the control, because a screen reader reads the 2 texts.
- The behaviour `tooltipHint` of the core package adds the id of the hint to `aria-describedby` of the control. An id that the page gave stays. With no script, no hint shows, and the control works.
- The hint is a native popover, so it is on top of each other part of the page, and no parent cuts it.
- The hint opens under the control, at its start side. If no space is below, it opens above. It stays 8 px or more inside the viewport.
- The Tooltip follows the 3 conditions of the Web Content Accessibility Guidelines (WCAG) 2.2, criterion 1.4.13:
  1. Escape closes the hint, and the pointer and the focus stay where they are. A [Dialog](Dialog.md) or a Popover around the control stays open.
  2. The pointer can move from the control onto the hint, and the hint stays. The gap of 8 px between them belongs to the hint.
  3. The hint has no time limit. It stays until the pointer and the keyboard focus leave, or until the user presses Escape.
- One hint shows at a time. A new hint closes the one before it.
- After Escape, the hint shows again on the next hover or the next focus.
- A touch does not open the hint. A click with the mouse gives no keyboard focus, so it does not keep the hint open.
- In print, the hint does not show. The control follows its own rule.
- The Tooltip writes no `style` attribute and no inline event handler. The behaviour sets the place of the hint with a property of the element.
- The Tooltip holds no fixed text. The text comes from a prop.

Keyboard:

| Control | What the user presses | What happens |
|---|---|---|
| The control | Tab | The control gets the focus, and the hint shows |
| The control | Tab again | The focus moves on, and the hint closes |
| Any place | Escape | The hint closes. The focus stays |

- Screen reader: it reads the name and the role of the control, and then the hint as its description.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `span` | `root` | Holds the control and the hint. It is as large as the control |
| control | The element in the default slot | The parts of its spec | The first link, button or form field of the slot |
| hint | `span` with `role="tooltip"` and `popover="manual"` | `text` | The hint, from the prop `text` |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `text` | `string`, required | None | The hint, in 1 short sentence |

- The Tooltip sends no event.
- Core refuses an empty `text`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | Only the control shows, with its own look (K-1 for a Button) |
| open | The pointer is over the control or over the hint, or the control has the keyboard focus | The hint shows at once with no motion (Q-1, Q-2) |
| print | The page prints | No hint (C-8) |

- The focus ring and each other state are those of the control.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | Q-1, C-1, C-2 | The fill of the hint |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px | Q-1, L-4 | The line around the hint |
| `shadow.soft` | `--ui-shadow-soft` | 8 px down, 21 px blur, 12% black | Q-1, L-4 | The shadow under the hint |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The text |
| `radius.small` | `--ui-radius-small` | 5 px | L-3, L-5 | The corners, as a small label |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The padding P at the sides, the control to the hint, and the least space to the edge of the viewport |
| `space.2` | `--ui-space-2` | 5 px | L-3 | The padding above and below, 1 step in |
| `space.9` | `--ui-space-9` | 144 px | Q-1 | The largest width of the hint is 2 times this step: 288 px |
| `font.sans`, `type.small.*` | `--ui-font-sans`, `--ui-type-small-*` | 13 px on 21 px | T-1, T-2, L-3 | The text |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The tooltip pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA): `role="tooltip"` and `aria-describedby` on the control. The hint shows on hover and on focus, and it meets WCAG 1.4.13 |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Tooltip, control, open and closed are terms of the vocabulary |
| DS-5 | The hint never has the focus. The control has its own focus ring, and the hint starts 8 px from the control, so it does not cover the ring |
| DS-6 | The hint is not a target. The control keeps its own size |
| DS-7 | The hint has no motion |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ text: "Copies the link of this run" }`, with a Button in the slot | A hint in 1 line |
| `long` | `{ text: "Starts the run again with the same files and the same limit of time. The log of the first run stays." }`, with a Button in the slot | A hint that wraps |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `keyboard` | As `default` | The hint on keyboard focus, and Escape |
| `atTheEnd` | As `long`, at the end side of the last line of the viewport | A hint above its control, 8 px inside the viewport |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of a tooltip | A: the size of a small label (L-3) on the ground, the line and the shadow of a menu, 288 px wide at most. B: an ink ground with text in the page colour. The component has A |
| Q-2 | No rule gives the time and the motion of a tooltip | A: it shows at once, with no motion. B: it waits a short time on hover, so a pointer that passes a row of buttons opens none. The component has A |
