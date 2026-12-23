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
| Between buttons, icon to text | 8 px | 13 px | 1 step in. Accept and Reject of a part are the exception (A-5 of [agent-parts.md](agent-parts.md)) |
| Radius | 8 px | 13 px | 1 step in |
| Icon alone | 34 by 34 px | 55 by 55 px | The label is only for a screen reader (M-1) |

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
| Height | 21 px | The Small label of L-3: a line of 19 px, plus the 1 px border above and below |
| Padding P | 8 px | In CSS 7 px, plus the 1 px border |
| Mark | 5 × 5 px, square | The colour of the state |
| Mark to word | 5 px | 1 step in |
| Text | 13 px, centred | |
| Radius | 5 px | 1 step in |

An `AgentState` has the size and the mark of a badge, a wash and no border. Its padding is 7 px.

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
- The label of a field has the Label role in the text colour. A required field says so in its label.
- A field has no fill, because it has a visible border (L-4).
- An invalid field has the error edge, the error icon and the word "Invalid" in front of its message. The message sits above the help text, and the help text stays.
- A field has no change on hover. A disabled field and a disabled check box have the look of a disabled button (K-2). The help text of a disabled field keeps its colour.
- A field has the same height for a finger as for a mouse.
- A check box is 16 px. L-5 of [layout.md](layout.md) gives its corners. Its row is as high as a field, with 8 px from the box to the label. The full row is the target.
- A checked box is ink, not the seal. The check has the page colour.
- A check box has no invalid state and no state for "some of the group".
- A menu and a toast are cards with a 1 px line and the soft shadow of L-4.
- The list of a menu is as wide as its longest label, and 144 px (`space.9`) or more. An entry has no fill at rest, ink at 7% on hover and ink at 15% while pressed.
- An entry for an action that the user cannot undo has the look of each other entry and is last in the list. The page asks with a dialog or gives an Undo.
- A toast has the mark of a badge in the colour of the state done, because it only confirms. It stays until the user closes it or a new message comes.
- A toast is at the bottom of the viewport, at the start side, 21 px from each edge. It is as wide as the measure at most. Below 880 px, it has the full width less 21 px at each side.
- An empty state has an icon, a title, a short text and one button. C-3 gives its look.
- An empty state has a dashed line of 1 px in the line colour, corners of 13 px and no fill. Its parts are in one centred column. The icon is 20 px and muted.
- The padding of an empty state is 34 px above and below, and 21 px at the sides. The icon, the title and the text are 8 px apart. The button is 13 px below the text. The text uses the Small role and is 5 columns wide or less (L-2).

## Errors (K-5)

- An error shows the error icon and the word "Error" in front of the message.
- An `ErrorNote` is one row between 2 lines of 1 px in the line colour, with a padding of 13 px above and below. It has no fill.
- The icon of an `ErrorNote` is 20 px in the error colour, at the first line of the message. A detail is 3 px below the message, in the Small role and the muted colour.
- The button of an `ErrorNote` sits at the end side. In a container under 440 px, it goes 13 px below the text, and the detail stays.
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
| Between buttons | 8 px | The control rule |

## Table rows (K-7)

| Part | Value | Note |
|---|---|---|
| Comfortable row | 55 px | The default. 54 px plus the 1 px line |
| Compact row | 34 px | For logs and dense data. 33 px plus the 1 px line |
| Between columns | 13 px or 21 px | P of the row size |
| Header | A label of 13 px, 8 px above a line in the line colour | Not an ink line. In print, the line colour is ink (C-8) |
| Text | 16 px, line height 26 px, centred in the row | Tabular figures for numbers and times |
| Corners | Square | |
| First cell | Weight 500 in a compact row, weight 400 in a comfortable row | It is the header of its row |

- The caption is the name of the table. If a title directly above says the same, the caption is for screen readers only.
- A cell with a number or a time sits at the end side. In a DataTable, a cell of the kind number is muted, and a cell of the kind code uses the Code role in the muted colour.
- A cell with the state of an agent shows an `AgentState`.

## Dialog (K-8)

| Part | Value | Note |
|---|---|---|
| Padding P | 34 px | |
| Title to text | 13 px | 2 steps in |
| Text to actions | 21 px | 1 step in |
| Between buttons | 8 px | The control rule |
| Radius | 21 px | 1 step in |
| Fill | `color.surface` | As a card |
| Title | The role H3 of T-2, with the element `h2` | The dialog is its own part of the page |
| Width | 5 columns of the grid of L-2, from the width of the viewport, and 420 px (`width.dialog`) or more | Below 880 px, the full width less 21 px at each side |
| Shadow | 13 px down, 34 px blur, 16% black | `shadow.dialog` of L-4. No line |
| Behind it | The scrim | C-10 of [colour.md](colour.md) |

- A dialog has one seal button for its main action and a quiet button to cancel (C-3).
- From 880 px to about 1240 px, 5 columns are narrower than 420 px, and 279 px at 880 px is too narrow for a question with 2 buttons. Open: the owner confirms the least width (Q-6 of `specs/Dialog.md`).
- A dialog is in the centre of the viewport, also on a phone. The library has no sheet at the bottom edge.
- When the user cannot undo the action, the first focus is on the button that cancels. The look does not change.

## Charts (K-9)

- Bars and lines of context are grey ink: 45% of the text colour. The grey has 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page, 4.12:1 on the dark surface and 3.11:1 on the print paper. Each ratio is 3:1 or more.
- The one value that matters uses the seal, with its number as a label.
- A chart with more than one series gives each series its colour of C-7, in the order of C-7.
- The axis line uses the control colour. The guides use the line colour.
- A line chart is an ink line of 1 px with 1 px guides, and one dot of 8 px in the seal colour on the current value. It shows one line.
- A line chart has no axis line, because its scale does not start at 0. It has 4 guides or less, at round values.
- The first and the last time of a line chart are 5 px below its plot, in the Small role and the muted colour.
- The visible title of a line chart uses the Label role in the muted colour, 13 px above the plot. It names the unit.
- A chart has a width to height ratio of 1.618 to 1. Chart bars are square.
- The bars of a BarChart share its width, with a gap of 8 px (`space.3`) between them. A label has no padding at its sides.
- A BarChart marks one value. Only the marked bar has a number, directly above it. A target and its Legend are an option.
- Exception to the ratio: the labels of a BarChart are HTML text that wraps under its bars. Each line of a label adds one line height of its type role to the height.
- The target is a dashed line of 1 px in the text colour. The dash and the gap are open.
- The label and the number of a chart use the Small role. The label uses the muted colour, and the number uses the text colour.

## Pictures (K-10)

- A picture looks made by people: natural light, grain and small faults. It is not a glossy stock picture.
- A picture keeps its own tones in both modes.
- A 1 px frame in the line colour, corners of 13 px and a muted caption go with it.
- The caption sits 13 px (`space.4`) below the picture.

## Link (K-11)

- A link has the text colour and an underline in the seal colour.
- The underline is a mark, so the seal rule of [colour.md](colour.md) (C-3) holds.
- The underline is 1 px (L-4), 3 px (`space.1`) below the text.
- On hover, the underline changes to the strong edge of L-4 in the 150 ms fade of M-3.
- A Link has one look. It has no quiet look.
- Exception: a link of the `PartNav` has the Label role in the muted colour and no underline, because its list shows that it is a link. On hover, it has the text colour.
- Exception: a link of the `AppNav` has no underline and no line at its start. Its look is the navigation row of S-1 in [screens.md](screens.md).
- The Link to the current page has a 1 px line in the strong edge at its start, 8 px (`space.3`) from the text (L-4 of [layout.md](layout.md)).
- A link that leaves the site shows the icon `open` (M-2) after its text: 16 px, 8 px from the text, in the text colour.
- The target height is the line height of the type role of the text, and never under 24 px.
- The focus ring of a Link has corners of 5 px (L-5 of [layout.md](layout.md)).

## ProgressBar (K-12)

- The label shows above the bar and gives the context. A text under the bar can add more, in the Label role (T-2) and the muted colour.
- The look `dotted` has 2 rows of square dots. A dot is 2 px, and the next dot starts 4 px after it. The bar is 8 px high (`space.3`).
- The empty dots have the track colour (C-1). The filled part is solid in the text colour, and its dots have the page colour.
- The filled part changes with the value at once, with no transition. On a page that scrolls, it grows with the scroll. The text under the bar can then name the part in view.

## Quotes and callouts (K-13)

- A quote has a 1 px line at its start, 13 px (`space.4`) from the line to the text.
- A callout has the same line, and an icon and its word above its text. The icon is 16 px, 8 px (`space.3`) from the word.
- A callout has no colour of its own, so its word and its icon carry the meaning.
- Open: the grey of the line (Q-2) and the type style of the word (Q-3) in `specs/Callout.md`. Until the owner answers, the line has the control colour of L-4 and the word is H4.
- The icons are those of M-2: info, check, warning, error and help.
