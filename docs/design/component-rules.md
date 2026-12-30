---
description: "The rules that each component follows: padding, borders, corners, button states, motion, reduced motion and the scrollbar."
tags: [design, components, motion]
timestamp: 2026-12-23T10:30:00Z
---

# Component rules

Bottom line: each component has one padding, and its gaps and its radius follow from it. Borders are 1 px and sit inside the size. Corners are continuous, like iOS. Motion is short and quiet: a hover fades in 150 ms, new content rises 10 px as it fades in, and a page changes with no motion.

These rules hold for all components. [components.md](components.md) gives the rules of one component, such as the button or the card.

## The padding rule of components (L-3)

Each component has one padding P, a Fibonacci number. Each step inward is one Fibonacci step smaller. So the space gets smaller toward the content, and parts that belong together sit closer than parts that do not.

| Component | Height (px) | Padding P (px) | 1 step in (px) | 2 steps in (px) | Radius (px) | Text (px) |
|---|---|---|---|---|---|---|
| Small label, for display only | 21 | 8 | 5 | | 5 | 13 |
| Control: button, field, select | 34 | 13 | 8 | 5 | 8 | 16 |
| Large control: touch button, list row | 55 | 21 | 13 | 8 | 13 | 16 |
| Card, popover | content | 21 | 13 | 8 | 13 | |
| Dialog | content | 34 | 21 | 13 | 21 | |
| Message of the user in a chat | 36 for one line | 13 | 8 | 5 | 13 | 16 |
| Menu: the list | content | 5 | | | 13 | |
| Menu: an entry | 34 | 8 | 8 | | 8 | 16 |
| Toast | content | 8, and 21 at the start side | 13 | 8 | 13 | 16 |

- 1 step in is the gap between the parts of a component, for example an icon to its text or a text to the actions.
- 2 steps in is the gap inside one part, for example a label to a title or a field to its help text.
- A message of the user has P at its sides, and 2 steps in above and below its text. The space between 2 paragraphs is 1 step in.
- A control is P × 2.618 (φ²) high. So a padding of 13 px gives 34 px, and 21 px gives 55 px.
- `height.small` is for display only. It is never pressable. A pressable part uses `height.control` or larger, so it meets the target size of 24 px of WCAG 2.2. The button in a password field is the exception: it is 24 by 24 px, because it sits inside a control of 34 px (K-4).
- A menu is the exception to the padding of a popover, because 21 px around rows of 34 px makes the list too large. The list sits 8 px (`space.3`) from its button.
- A button with an icon alone is square: 34 by 34 px, or 55 by 55 px as a large control.
- The gap between fields is the gap of the container: 13 px in a card, 21 px in a dialog.
- A component has no outer margin. The parent layout sets the gap around it.
- A code block has a padding of 13 px, the padding P of a control.

## Borders (L-4)

- Every border is 1 px. The focus ring is a 2 px outline with an offset of 2 px, so it does not move the layout.
- A side slot of a frame touches the edge of the viewport. Its focus ring is inside its edge, from 2 px to 4 px in, so the viewport cannot cut it. An entry of a menu has the same ring inside its edge, so the ring does not touch the next entry. While the ring shows, a pressed entry has the hover fill, because the ring has less than 3:1 on the pressed fill in dark mode. A ring inside an ink fill has the page colour, because the ring has 2.67:1 on that fill in the classic dark mode.
- The border is inside the size. A button of 34 px is 34 px with its border. In CSS the padding is P − 1 px, so the space from the edge to the text is P. A menu and a toast are the exception: their line is around the padding P.
- Every control has a border. A filled control has a transparent border, so a filled control and an outline control have the same size and the same text position. An entry of a menu has no border, because the list has the line.
- A component has a fill or a visible border, not both. A card has a fill and no border. A menu, a toast, a dialog and a swatch are the exceptions. A menu and a toast have a fill, a 1 px line and the soft shadow (K-4 of [components.md](components.md)). A dialog has a fill and its own shadow, with no line (K-8). The swatch of a colour value has a fill and an edge too (A-6 of [agent-parts.md](agent-parts.md)). So has the drop area of a file field while a file is over it (K-4). In print, a card has the line edge (C-8 of [colour.md](colour.md)).
- Only a menu, a toast and a dialog have a shadow. The light of the agent aura is not a shadow of the part (A-4 of [agent-parts.md](agent-parts.md)). The table below gives the values. They are the same in each mode.
- The line of a table row is inside the row height. K-7 of [components.md](components.md) gives the row heights.

| Shadow | Down (px) | Blur (px) | Colour | Use |
|---|---|---|---|---|
| `shadow.soft` | 8 | 21 | 12% black | Menu, toast |
| `shadow.dialog` | 13 | 34 | 16% black | Dialog |

| Edge | Light | Dark | Contrast on the page, light / dark | Use |
|---|---|---|---|---|
| Line | `#D5D4D0` | `#333333` | 1.35 / 1.42 | Dividers, table rows, the line under a table header, the edge of a code block. Decoration only |
| Control | `#868583` | `#6D6D6D` | 3.35 / 3.46 | Fields, outline buttons, check boxes. 3.09 / 3.19 on the surface |
| Strong | `#0D0D0D` | `#F5F5F5` | 17.66 / 16.44 | The selected item |
| Focus | `#BD4D00` | `#D96629` | 4.52 / 5.02 | The focus ring |

The edge of a control must have a contrast of 3:1 or more, from the Web Content Accessibility Guidelines (WCAG) 2.2, criterion 1.4.11. The control colour passes in light mode and in dark mode. In print, the line, the control edge and the strong edge are ink `#0D0D0D`: 19.44:1 on the paper (C-8 of [colour.md](colour.md)).

## Corners (L-5)

| Radius (px) | Use |
|---|---|
| 3 | Check box |
| 5 | Badge, tag, the focus ring of a Link |
| 8 | Button, field, select, code block |
| 13 | Large control, card, popover, picture, message of the user |
| 21 | Dialog |

- The radius is 1 Fibonacci step below the padding P. A message of the user is the exception: its radius is P. For a control, the radius is its height ÷ 4.236 (φ³).
- A continuous corner starts its curve earlier and ends it more softly than a circle. In CSS, `corner-shape: squircle` gives this curve. A browser without that property shows a round corner of the same radius.
- Nested corners follow the iOS rule: the inner radius is the outer radius minus the padding. In this system the padding is always larger than the outer radius, so an inner part keeps its own radius. A menu and a toast are the exception: their padding is smaller than their radius of 13 px. An entry has 8 px, which is 13 px less the padding of 5 px. The button in a password field is an exception too: it has the smallest corner, 5 px (K-4). A message of the user holds only text, so it has no inner part.
- These stay square: tables and their rows, dividers, chart bars, the page, the side column, the seal mark and the swatch of a colour value (A-6 of [agent-parts.md](agent-parts.md)).

## Button states (K-2)

| State | Seal button | Quiet button |
|---|---|---|
| Hover | 106% brightness | Ink at 11% |
| Pressed | 94% brightness | Ink at 15% |
| Focus | A 2 px ring in the seal colour, 2 px outside the edge | The same |
| Disabled | 40% opacity, no pointer | The same |
| Sending | The label changes to the words of the app, such as "Saving the order". The fill stays, also on hover | The same |

Each change of state fades in 150 ms. A button never shrinks when you press it.

A button that sends is always as wide as the longer one of its 2 labels. So its size does not change, and the parts next to it do not move.

## Motion (M-3)

| Motion | Rule | Token |
|---|---|---|
| Hover | The fill of a row or a button fades in and out | 150 ms, `cubic-bezier(.4, 0, .2, 1)` |
| New content | A new message, a dialog or a toast rises 10 px as it fades in. A dialog and a toast go at once | 200 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Menus and popovers | The menu grows from 92% and 6 px lower, with a small overshoot. It closes at once | 450 ms, `cubic-bezier(.34, 1.3, .64, 1)` |
| Working text | A light band moves once across the words of each new step. No spinner | 2 s, linear |
| A bar with no known end | The broken line of K-12 moves once to the end side. Open: Q-22 of `specs/ProgressBar.md` | 2 s, linear |
| Agent aura | See [agent-parts.md](agent-parts.md) | 2 pulses that stop after 5 s, 450 ms fade |
| Scroll to a target | A link to a part of the same page scrolls the view smoothly | `scroll-behavior: smooth` |
| Page change | The new page replaces the old one at once, and it starts at its place at once | No transition |

- New content rises `distance.enter`. A menu grows from `scale.menu` and starts `distance.menu` lower.

## Reduced motion (M-5)

When the system asks for less motion, these rules apply:

- Transitions and animations stop.
- Smooth scroll becomes an instant jump.
- Working text stays still in ink, and the state word still shows "working". The working text of the composer stays muted (A-4 of [agent-parts.md](agent-parts.md)).
- The agent aura stands still (A-4 of [agent-parts.md](agent-parts.md)).
- The tokens set each duration to 0 s, the working band and the aura too, in one `prefers-reduced-motion` block.

## Scrollbar (M-4)

- A thin thumb in the line colour, on a clear track: `scrollbar-width: thin`.
- With a pointer that can hover, it turns to the subtle ink while you point at the scroll area: light `#D5D4D0` to `#868583`, dark `#333333` to `#6D6D6D`.
- The space for it stays reserved: `scrollbar-gutter: stable`.
