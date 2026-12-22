---
description: "The draft spec of the EmptyState: an icon, a title, a short text and one button in the place of a list or a table with no data."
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
- The behaviour `empty-state` sends `start` when the user activates the button. The button has the `hidden` attribute until the behaviour binds.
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
- Core refuses an empty text and a `level` outside 2 to 6.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The view has no data | The icon, the title, the text and one button (K-4) |
| print | The page prints | The same with no button. The edge is ink (C-8) |

- The states of the button are in its spec (K-2).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The icon and the text |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px in the line colour | L-4 | The dashed edge (Q-1) |
| `radius.large` | `--ui-radius-large` | 13 px | L-3, L-5 | The corners, as a card |
| `space.6`, `space.5` | `--ui-space-6`, `--ui-space-5` | 34 px and 21 px | L-1 | The padding above and below, and at the sides (Q-2) |
| `space.3` | `--ui-space-3` | 8 px | L-3 | Between the icon, the title and the text |
| `space.4` | `--ui-space-4` | 13 px | L-3 | The text to the button (Q-2) |
| `size.icon.alone` | `--ui-size-icon-alone` | 20 px | M-1 | The icon |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.h4.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the text |
| No path: Q-3 | None | The width of the text | L-2 | The text |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native heading, a `p` and a native `button`. `level` keeps the order of the headings (WCAG 1.3.1). `aria-describedby` gives the button its context (WCAG 2.4.6). The icon has `aria-hidden="true"` |
| DS-2 | The title on the page: 17.66 and 16.44 to 1. The muted text on the page: 6.09 and 5.54 to 1, and on the surface 5.62 and 5.10 to 1 (C-5). The dashed edge is decoration |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The term empty state is in K-4. The names of the props are proposals. See [Proposed terms](#proposed-terms) |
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
| Q-1 | No rule gives the edge of an empty state. The guide draws a dashed edge of 1 px in the line colour and no fill | A: the dashed edge of the guide. K-4 then gives it. B: no edge and no fill. C: the fill of a card. Recommended: A, because it shows the place of the missing view and L-4 holds |
| Q-2 | No rule gives the padding. The guide has 34 px above and below, 21 px at the sides, and 16 px from the text to the button | A: 34 px, 21 px and 13 px, all steps of L-1. B: the padding of a card, 21 px on each side. Recommended: A |
| Q-3 | No rule gives the width of the text. The guide has 260 px | A: 5 columns or less of the grid (L-2). B: 260 px, with a new token. Recommended: A |
| Q-4 | The guide centres the parts. Every other part of the library starts at the start side | A: centred, as in the guide. B: at the start side. Recommended: A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| EmptyState | component | The block in the place of a view that has no data, with one button for the next step |
| level | anatomy | The prop that sets the level of the heading of a component, from 2 to 6 |
| buttonLabel | anatomy | The label of the one button of an EmptyState or an ErrorNote |
| empty-state | behaviour | The logic of the button of an EmptyState |
