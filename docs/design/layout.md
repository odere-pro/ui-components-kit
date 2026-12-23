---
description: "The layout system of the library: Fibonacci spacing, the 13-column grid, the padding rule of components, borders and corners."
tags: [design, layout]
timestamp: 2026-12-21T10:16:34Z
---

# Layout

Bottom line: the golden ratio sets the layout. Spacing uses Fibonacci steps, the grid has 13 columns, and each component has one padding from which its gaps and its radius follow. Borders are 1 px and sit inside the size. Corners are continuous, like iOS.

## Spacing (L-1)

Each step is a Fibonacci number, so each step is about 1.618 times the step before it.

| Token | Value (px) | Use |
|---|---|---|
| `space.1` | 3 | Hairline gaps, rarely used |
| `space.2` | 5 | The gap and the radius of a badge, a field to its help text |
| `space.3` | 8 | The padding of a badge, the gap and the radius of a control, a label to its field |
| `space.4` | 13 | The padding of a control, the gap inside a card, a large radius |
| `space.5` | 21 | The padding of a card, the gap of a dialog, the column gutter |
| `space.6` | 34 | The padding of a dialog, the height of a control |
| `space.7` | 55 | Between groups, the page margin, the height of a large control |
| `space.8` | 89 | Between sections, above and below the page title |
| `space.9` | 144 | The least width of a tile of `StatTiles` |

- On a page, a label sits 8 px above its heading, and a heading sits 21 px above its text. S-1 and S-5 of [screens.md](screens.md) give the space under the page title of an app screen. In a card or a dialog, K-6 and K-8 of [components.md](components.md) give the space.
- In a Markdown text, the space above a heading is 89 px for the levels 1 and 2, 55 px for level 3 and 34 px for a smaller heading.

## Grid (L-2)

- The grid has 13 columns, a gutter of 21 px and a page margin of 55 px.
- An app screen uses 3 parts for the navigation and 10 parts for the content. No gutter is between them, because the side colour divides them.
- The chat and the change use 2 equal columns.
- A side text and its content can use 5 and 8 columns, because 8 ÷ 5 = 1.6. The chat does not use this split.
- A line of body text has 672 px or less, about 65 characters.
- A chart has a width to height ratio of 1.618 to 1.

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
- `height.small` is for display only. It is never pressable. A pressable part uses `height.control` or larger, so it meets the target size of 24 px of WCAG 2.2.
- A menu is the exception to the padding of a popover, because 21 px around rows of 34 px makes the list too large. The list sits 8 px (`space.3`) from its button.
- A button with an icon alone is square: 34 by 34 px, or 55 by 55 px as a large control.
- The gap between fields is the gap of the container: 13 px in a card, 21 px in a dialog.
- A component has no outer margin. The parent layout sets the gap around it.
- A code block has a padding of 13 px, the padding P of a control.

## Borders (L-4)

- Every border is 1 px. The focus ring is a 2 px outline with an offset of 2 px, so it does not move the layout.
- A side slot of a frame touches the edge of the viewport. Its focus ring is inside its edge, from 2 px to 4 px in, so the viewport cannot cut it. An entry of a menu has the same ring inside its edge, so the ring does not touch the next entry. While the ring shows, a pressed entry has the hover fill, because the ring has less than 3:1 on the pressed fill in dark mode.
- The border is inside the size. A button of 34 px is 34 px with its border. In CSS the padding is P − 1 px, so the space from the edge to the text is P. A menu and a toast are the exception: their line is around the padding P.
- Every control has a border. A filled control has a transparent border, so a filled control and an outline control have the same size and the same text position. An entry of a menu has no border, because the list has the line.
- A component has a fill or a visible border, not both. A card has a fill and no border. A menu, a toast, a dialog and a swatch are the exceptions. A menu and a toast have a fill, a 1 px line and the soft shadow (K-4 of [components.md](components.md)). A dialog has a fill and its own shadow, with no line (K-8). The swatch of a colour value has a fill and an edge too (A-6 of [agent-parts.md](agent-parts.md)). In print, a card has the line edge (C-8 of [colour.md](colour.md)).
- Only a menu, a toast and a dialog have a shadow. The table below gives the values. They are the same in each mode.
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
- Nested corners follow the iOS rule: the inner radius is the outer radius minus the padding. In this system the padding is always larger than the outer radius, so an inner part keeps its own radius. A menu and a toast are the exception: their padding is smaller than their radius of 13 px. An entry has 8 px, which is 13 px less the padding of 5 px. A message of the user holds only text, so it has no inner part.
- These stay square: tables and their rows, dividers, chart bars, the page, the side column, the seal mark and the swatch of a colour value (A-6 of [agent-parts.md](agent-parts.md)).
