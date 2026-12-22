---
description: "The components of the library: the specs of buttons, badges, fields, cards, table rows and dialogs, the button states, the controls, errors, charts and pictures."
tags: [design, components]
timestamp: 2026-12-21T12:21:30Z
---

# Components

Bottom line: each component follows the padding rule of [layout.md](layout.md). One seal button for each page does the most important action, and an open dialog has one more (C-3). Every other button is quiet. An error shows its icon and its word.

## Buttons (K-1)

There are 2 kinds of button. Both kinds have the same height and the same text position, because each has a 1 px border.

| Kind | Fill | Border | Use |
|---|---|---|---|
| Seal | The seal | Transparent | The most important action of the page. C-3 gives how many |
| Quiet | Ink at 7% of its background: the quiet fill | Transparent | Every other action. A muted icon |

- A separate prop turns on the seal look. The variants `plain` and `chip` stay as they are.
- A chip or a `plain` Button that is turned on has an ink fill, as the checked box of K-4. Its label has the page colour.

| Part | Control | Large control | Note |
|---|---|---|---|
| Height | 34 px | 55 px | P × φ² |
| Padding P | 13 px | 21 px | In CSS 12 px and 20 px, plus the 1 px border |
| Text | 16 px, weight 450, centred | 16 px, weight 450, centred | Greyscale smoothing |
| Between buttons, icon to text | 8 px | 13 px | 1 step in |
| Radius | 8 px | 13 px | 1 step in |

## Button states (K-2)

| State | Seal button | Quiet button |
|---|---|---|
| Hover | 106% brightness | Ink at 11% |
| Pressed | 94% brightness | Ink at 15% |
| Focus | A 2 px ring in the seal colour, 2 px outside the edge | The same |
| Disabled | 40% opacity, no pointer | The same |

Each change of state fades in 150 ms. A button never shrinks when you press it.

## Badge (K-3)

| Part | Value | Note |
|---|---|---|
| Height | 23 px | The Small line of 21 px (T-2), plus the 1 px border above and below |
| Padding P | 8 px | In CSS 7 px, plus the 1 px border |
| Mark | 5 × 5 px, square | The colour of the state |
| Mark to word | 5 px | 1 step in |
| Text | 13 px, centred | |
| Radius | 5 px | 1 step in |

The text of a badge is ink. Only the square mark takes a state colour of [colour.md](colour.md) (C-4). In print, the mark is ink (C-8).

| Tone | Mark |
|---|---|
| pass | The colour of the state done |
| fail | The colour of the state error |
| warn | The colour of the state waiting for input |
| neutral | No mark. The text is muted ink |

## Fields and controls (K-4)

| Part | Value | Note |
|---|---|---|
| Label to field | 8 px | 1 step in |
| Height | 34 px | As a button |
| Padding P | 13 px | In CSS 12 px, plus the 1 px border |
| Border | 1 px, the control colour | 3.35:1 |
| Field to help text | 5 px | 2 steps in |
| Between fields | 13 px in a card, 21 px in a dialog | The gap of the container |
| Radius | 8 px | |

- Fields, selects and check boxes use the control edge.
- An invalid field has the error edge, the error icon and the word "Invalid" in front of its help text.
- A checked box is ink, not the seal.
- A menu and a toast are cards with a 1 px line and a soft shadow.
- An empty state has an icon, a title, a short text and one button. C-3 gives its look.

## Errors (K-5)

- An error shows the error icon and the word "Error" in front of the message.
- A row with an error has no wash.
- The message says what happened and what the user can do next.

## Card (K-6)

| Part | Value | Note |
|---|---|---|
| Padding P | 21 px | A fill, no border. In print, the 1 px line edge (C-8) |
| Between blocks | 13 px | 1 step in |
| Label, title, text | 8 px | 2 steps in |
| Radius | 13 px | 1 step in |
| Between cards | 21 px | The column gutter |

## Table rows (K-7)

| Part | Value | Note |
|---|---|---|
| Comfortable row | 55 px | The default. 54 px plus the 1 px line |
| Compact row | 34 px | For logs and dense data. 33 px plus the 1 px line |
| Between columns | 13 px or 21 px | P of the row size |
| Header | A label of 13 px, 8 px above a line in the line colour | Not an ink line. In print, the line colour is ink (C-8) |
| Text | 16 px, line height 26 px, centred in the row | Tabular figures for numbers and times |
| Corners | Square | |

## Dialog (K-8)

| Part | Value | Note |
|---|---|---|
| Padding P | 34 px | |
| Title to text | 13 px | 2 steps in |
| Text to actions | 21 px | 1 step in |
| Between buttons | 8 px | The control rule |
| Radius | 21 px | 1 step in |
| Width | 5 columns or less | The grid |

A dialog has one seal button for its main action and a quiet button to cancel (C-3).

## Charts (K-9)

- Bars and lines of context are grey ink: 45% of the text colour. The grey has 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page, 4.12:1 on the dark surface and 3.11:1 on the print paper. Each ratio is 3:1 or more.
- The one value that matters uses the seal, with its number as a label.
- A chart with more than one series gives each series its colour of C-7, in the order of C-7.
- The axis line uses the control colour. The guides use the line colour.
- A line chart is a thin ink line with 1 px guides, and one dot in the seal colour on the current value.
- A chart has a width to height ratio of 1.618 to 1. Chart bars are square.
- Exception to the ratio: the labels of a BarChart are HTML text that wraps under its bars. Each line of a label adds one line height of its type role to the height.
- The target is a dashed line of 1 px in the text colour. The dash and the gap are open.
- The label and the number of a chart use the Small role. The label uses the muted colour, and the number uses the text colour.

## Pictures (K-10)

- A picture looks made by people: natural light, grain and small faults. It is not a glossy stock picture.
- A picture keeps its own tones in both modes.
- A 1 px frame in the line colour, corners of 13 px and a muted caption go with it.

## Link (K-11)

- A link has the text colour and an underline in the seal colour.
- The underline is a mark, so the seal rule of [colour.md](colour.md) (C-3) holds.
- The underline is 1 px (L-4), 3 px (`space.1`) below the text.
- On hover, the underline changes to the strong edge of L-4 in the 150 ms fade of M-3.
- A Link has one look. It has no quiet look.
- The Link to the current page has a 1 px line in the strong edge at its start, 8 px (`space.3`) from the text (L-4 of [layout.md](layout.md)).
- A link that leaves the site shows the icon `open` (M-2) after its text: 16 px, 8 px from the text, in the text colour.
- The target height is the line height of the type role of the text, and never under 24 px.
- The focus ring of a Link has corners of 5 px (L-5 of [layout.md](layout.md)).

## ProgressBar (K-12)

- The label shows above the bar and gives the context. A text under the bar can add more, in the Label role (T-2) and the muted colour.
- The look `dotted` has 2 rows of square dots. A dot is 2 px, and the next dot starts 4 px after it. The bar is 8 px high (`space.3`).
- The empty dots have the track colour (C-1). The filled part is solid in the text colour, and its dots have the page colour.
- The filled part changes with the value at once, with no transition. On a page that scrolls, it grows with the scroll. The text under the bar can then name the part in view.
