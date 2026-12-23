---
description: "The spec of the EmptyState: an icon, a title, a short text and one button in the place of a list or a table with no data."
tags: [spec, component]
timestamp: 2026-12-22T12:42:00Z
---

# EmptyState

Bottom line: an EmptyState takes the place of a list, a table or a chart that has no data. It has an icon, a title, a short text and one button for the next step.

## Purpose

- The EmptyState tells the user why the view has no data and what to do next (K-4).
- Do not use it for a failure. An [ErrorNote](ErrorNote.md) shows a failure. Do not use it while the data loads.
- The one button starts the next step, for example the first run of an agent.
- The button is quiet when the page has a seal button (C-3). When the page has no other seal button, the page sets `seal`.
- The EmptyState is a `div` with a heading. The prop `level` sets the level of the heading, so the headings of the page keep their order.
- The icon is decoration. It has `aria-hidden="true"`.
- The behaviour `emptyStart` sends `start` when the user activates the button. The button has the `hidden` attribute until the behaviour binds.
- The EmptyState sets no live region. If a filter makes a list empty, the page sets its own `role="status"` (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- The EmptyState writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the button only.
- Screen reader: it reads the heading, the text and the button. The button has `aria-describedby` with the id of the heading.
- In print, the button does not show. The title and the text show.
- The EmptyState holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | The block with the dashed edge |
| icon | An icon with `aria-hidden="true"` | `icon` | The icon of the missing thing, from the slot `icon`, at 20 px |
| title | `h2` to `h6` | `title` | What is missing, from the prop `title` |
| text | `p` | `text` | What the user can do, from the prop `text` |
| button | A [Button](Button.md) | The parts of that spec | The next step |

- The parts are in one column, in this order, and centred.
- A long title and a long text wrap.
- The slot `icon` takes the form of the icon slot of the [Button](Button.md).
- The slot `buttonIcon` gives the icon slot of the button, at 16 px (K-1, M-1). It is optional.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | What is missing, such as "No runs yet" |
| `text` | `string`, required | None | One short sentence with the reason or the next step |
| `buttonLabel` | `string`, required | None | The label of the button. It names the action |
| `seal` | `boolean` | `false` | Turns on the seal look of the button (K-1). Use it only when the page has no other seal button |
| `level` | A number from 2 to 6 | `3` | The level of the heading |

| Event | Payload | When |
|---|---|---|
| `start` | None | The user activates the button |

- The event is a Document Object Model (DOM) `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses an empty `title`, `text` or `buttonLabel` and a `level` outside 2 to 6.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The view has no data | The icon, the title, the text and one button (K-4) |
| print | The page prints | The same with no button. The dashed edge takes the line colour of print (C-8) |

- The states of the button are in its spec (K-2).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The icon and the text |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px in the line colour | K-4, L-4 | The dashed edge (Q-1) |
| `radius.large` | `--ui-radius-large` | 13 px | L-3, L-5 | The corners, as a card |
| `space.6`, `space.5` | `--ui-space-6`, `--ui-space-5` | 34 px and 21 px | K-4, L-1 | The padding above and below, and at the sides (Q-2). The style takes the 1 px of the edge off (L-4) |
| `space.3` | `--ui-space-3` | 8 px | L-3 | Between the icon, the title and the text |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The text to the button (Q-2) |
| `size.icon.alone` | `--ui-size-icon-alone` | 20 px | K-4, M-1 | The icon. No token yet (SQ-6): the icon carries its own size |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.h4.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the text |
| `width.measure` | `--ui-width-measure` | 5 of 8 parts of the measure, 420 px | K-4, L-2 | The largest width of the text (Q-3) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native heading, a `p` and a native `button`. `level` keeps the order of the headings (WCAG 1.3.1). `aria-describedby` gives the button its context (WCAG 2.4.6). The icon has `aria-hidden="true"` |
| DS-2 | The title on the page: 17.66 and 16.44 to 1. The muted text on the page: 6.09 and 5.54 to 1, and on the surface 5.62 and 5.10 to 1 (C-5). The dashed edge is decoration |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms EmptyState, level and buttonLabel |
| DS-5 | The button has its own 2 px ring in `color.focus` (L-4, K-2) |
| DS-6 | The button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The EmptyState has no transition. The fade of the button stops under reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ title: "No runs yet", text: "Start a run to see its steps here.", buttonLabel: "Start a run" }` | The quiet button |
| `seal` | `{ title: "No runs yet", text: "Start a run to see its steps here.", buttonLabel: "Start a run", seal: true }` | A page with no other seal button |
| `long` | `{ title: "No open orders match the 3 filters of this list", text: "Clear one of the filters, or choose a longer period, to see the orders of each store again.", buttonLabel: "Clear the filters" }` | A long title and text |

- The stories add the icon slot to each fixture.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gives the edge of an empty state. The guide draws a dashed edge of 1 px in the line colour and no fill | Owner answer, 2026-12-22, "Accept recommended": option A. K-4 has the rule |
| Q-2 | Closed. No rule gives the padding. The guide has 34 px above and below, 21 px at the sides, and 16 px from the text to the button | Owner answer, 2026-12-22, "Accept recommended": option A. K-4 has the 3 values |
| Q-3 | Closed. No rule gives the width of the text. The guide has 260 px | Owner answer, 2026-12-22, "Accept recommended": option A. The text is 420 px wide or less, which is 5 columns of the grid. K-4 has the rule |
| Q-4 | Closed. The guide centres the parts. Every other part of the library starts at the start side | Owner answer, 2026-12-22, "Accept recommended": option A. K-4 has the rule |
