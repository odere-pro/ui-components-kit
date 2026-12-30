---
description: "The rules of each component of the library: buttons, badges, fields, errors, cards, table rows, dialogs, links, quotes and callouts."
tags: [design, components]
timestamp: 2026-12-21T12:21:30Z
---

# Components

Bottom line: each component follows the padding rule of [component-rules.md](component-rules.md). One seal button for each page does the most important action, and an open dialog has one more (C-3). Every other button is quiet. An error shows its icon and its word.

A chart, a picture, an agent part and the ProgressBar each have a file of their own. [README.md](README.md) lists the files.

## Buttons (K-1)

There are 2 kinds of button. Both kinds have the same height and the same text position, because each has a 1 px border.

| Kind | Fill | Border | Use |
|---|---|---|---|
| Seal | The seal | Transparent | The most important action of the page. C-3 gives how many |
| Quiet | Ink at 7% of its background: the quiet fill | Transparent | Every other action. A muted icon |

- A separate prop turns on the seal look. The variants `plain` and `chip` stay as they are.
- A toggle is a button with 2 states. A toggle that turns something on and off has `aria-pressed`. A toggle that opens and closes a part has `aria-expanded`. No button has the 2 attributes.
- A toggle that is on or open has an ink fill, as the checked box of K-4. Its label and its icon have the page colour. A toggle that is off or closed has the quiet fill. The closed Button of a StatusBar and the closed WorkSummary have no fill, because they are a line of text until the user points at them.
- Exception: the `ModeSwitch` has an icon alone, and the icon shows its state. It has the quiet fill in both modes, and its icon has the text colour. S-4 of [colour.md](colour.md) gives the icons.
- The ink fill does not change on hover or while the user holds the button. It stays in print. In forced colours, it has the system colours of a selected text.
- The toggles with `aria-pressed` are a chip, a `plain` Button with a pressed state, the ModeSwitch and the button that shows a password (K-4).
- The toggles with `aria-expanded` are the buttons of a side column, a Menu, a Popover, a MultiSelect, an AppNav and a WorkSummary, and the Buttons of a StatusBar. The label of a Disclosure is a toggle too. It is a native `summary`, so the browser tells if it is open, and it has no `aria-expanded`. A field with a list, such as the Autocomplete, is not a button.

| Part | Control | Large control | Note |
|---|---|---|---|
| Height | 34 px | 55 px | P × φ² |
| Padding P | 13 px | 21 px | In CSS 12 px and 20 px, plus the 1 px border |
| Text | 16 px, weight 450, centred | 16 px, weight 450, centred | Greyscale smoothing |
| Between buttons, icon to text | 8 px | 13 px | 1 step in. Accept and Reject of a part are the exception (A-5 of [agent-parts.md](agent-parts.md)) |
| Radius | 8 px | 13 px | 1 step in |
| Icon alone | 34 by 34 px | 55 by 55 px | The label is only for a screen reader (M-1) |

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
| working | Only in a StatusBar, for work that goes on. The colour of the state working. It does not move. Open: Q-4 of `specs/StatusBar.md` |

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
- A file field can show a drop area around its control: a dashed edge of 1 px in the control colour, corners of 13 px, a padding of 13 px and the words in the Small role 8 px below the control. While a file is over it, the edge is solid in the text colour and the area has the quiet fill. Open: the owner confirms the look (Q-3 of `specs/FileField.md`).
- A check box is 16 px. L-5 of [component-rules.md](component-rules.md) gives its corners. Its row is as high as a field, with 8 px from the box to the label. The full row is the target.
- A checked box is ink, not the seal. The check has the page colour.
- A check box above a group shows "some chosen" when the user chose a part of the group. The box is ink, as a checked box, with a dash in the page colour in the place of the check. The dash is the icon `subtract` at 16 px (M-2).
- A check box can hide its label when the place says what it does, such as a row of a table. The box then stands alone in its row of 34 px, 5 px from each side. In a row of a table, it adds no height (K-7). A screen reader still reads the label.
- A password can have a button with the icon `eye` that shows its text. The button is 24 by 24 px, 5 px from the edges of the field, with corners of 5 px. While the text shows, it has the ink fill of a toggle that is on. Open: the owner confirms the look (Q-8 of `specs/Field.md`).
- A field and a select can hide their label in such a place too. The control then stands alone, 34 px high.
- A check box has no invalid state.
- A field that an agent filled has one quiet line under it: the sparkle icon at 16 px, 5 px, and words such as "Filled by agent-2", in the Small role and the muted colour. The line sits below the message and above the help text, 5 px from each. The help text and the message stay. The line goes away when the user changes the value.
- A menu and a toast are cards with a 1 px line and the soft shadow of L-4.
- The list of a menu is as wide as its longest label, and 144 px (`space.9`) or more. An entry has no fill at rest, ink at 7% on hover and ink at 15% while pressed.
- A menu can have a line above an entry: 1 px in `color.line`, from edge to edge of the list, with 5 px above and below. The entry that applies now has the weight 500 and the icon `checkmark` at its end. Open: the owner confirms the 2 looks (Q-9 and Q-10 of `specs/Menu.md`).
- The entries of 1 set of choices in a menu look as each other entry. The one that applies now has the check, also when the menu has 2 or more sets. Open: Q-10 of `specs/Menu.md`.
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
- A form with errors has a summary at its top. It is a Callout (K-13) with the error icon and a text such as "Error: 2 fields need a change". Under it is 1 link for each error, with the name of the field and its full message. The links are 3 px apart, and a line is 672 px wide or less (L-2). With 0 errors, the summary is not there.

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
| Total row | All cells in weight 500 and the text colour, as high as the other rows | The last row. It has no line of its own, so the table ends open under it |

- The caption is the name of the table. If a title directly above says the same, the caption is for screen readers only.
- A body cell with a text of 32 characters or less stays on 1 line. A longer cell wraps at the width of its column.
- A header cell stays on 1 line.
- A table can keep its header row at the top of the window. This is an option, and it works while the table is not wider than its container. The header row then has the colour of its ground.
- A long cell, over 32 characters, is 144 px (`space.9`) wide or more.
- A body row has the surface colour on hover. It helps the eye to stay on the line.
- A column that the user can sort has the icon `arrow_sort` at 16 px, 5 px from its name, in the muted colour. The sorted column has an arrow up or down, and its name and its arrow have the text colour.
- The current row has the surface colour and a 1 px line in the strong edge at its start, 8 px (`space.3`) from the text. A row that the user can choose has the line of a Link under its name.
- A table that loads keeps its rows in the muted colour. The words sit 8 px under the table, in the Small role. No spinner.
- A table can hide columns in a container under 440 px. The column that names the row and a column that sorts always show.
- A second list of columns hides in a container under 880 px. Open: Q-31 of `specs/Table.md`.
- A row that counts less has the muted text colour, and a cell says why. The 1 row that matters has a line of 1 px in the seal at its start and weight 500, and hidden words for a screen reader. Open: Q-32 and Q-33 of `specs/Table.md`.
- A cell can have a bar after its number: 89 px (`space.8`) wide and 8 px high, in the colours of K-9. Under 440 px it is under the number, so a compact row is then about 45 px high. Open: Q-34 of `specs/Table.md`.
- A table of facts can hide its header row for the eye. A screen reader still reads it. Open: Q-36 of `specs/Table.md`.
- As an option, the text of a column breaks inside a long word at 89 px or more, and the column names wrap. Open: Q-37 and Q-38 of `specs/Table.md`.
- Open: the owner confirms the looks of a sorted column, a current row, a table that loads and the width of 440 px (Q-26 to Q-29 of `specs/Table.md`).
- A row can open a note under it with a press. That row has a chevron in its first cell, the surface colour on hover and a focus ring inside its edge. It needs no button.
- The cells of a row align on their first line of text. A row with 1 line of text keeps it in the centre.
- A cell with a number or a time sits at the end side. In a DataTable, a cell of the kind number is muted, and a cell of the kind code uses the Code role in the muted colour. The total row has neither: all its cells have the text colour.
- A cell with the state of an agent shows an `AgentState`.
- A cell with a check box alone has no space above and below the box, so the row keeps its 55 px or its 34 px.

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
| Wide | 8 columns, and 672 px (`width.measure`) or more | For content that needs the space, such as a table. Below 880 px, as the width above. Open: Q-10 of `specs/Dialog.md` |
| Shadow | 13 px down, 34 px blur, 16% black | `shadow.dialog` of L-4. No line |
| Behind it | The scrim | C-10 of [colour.md](colour.md) |

- A dialog has one seal button for its main action and a quiet button to cancel (C-3).
- A dialog that asks nothing has one quiet button with the icon `dismiss` at its top end, 34 px from each edge, and no seal button. The button stays in view while the content scrolls. Open: the owner confirms its place (Q-8 of `specs/Dialog.md`).
- From 880 px to about 1240 px, 5 columns are narrower than 420 px, and 279 px at 880 px is too narrow for a question with 2 buttons. Open: the owner confirms the least width (Q-6 of `specs/Dialog.md`).
- Exception: the window of a `Figure` that shows its drawing large. It is as large as the viewport less 13 px at each side, with a padding of 13 px.
- A dialog is in the centre of the viewport, also on a phone. The library has no sheet at the bottom edge.
- When the user cannot undo the action, the first focus is on the button that cancels. The look does not change.

## Link (K-11)

- A link has the text colour and an underline in the seal colour.
- The underline is a mark, so the seal rule of [colour.md](colour.md) (C-3) holds.
- The underline is 1 px (L-4), 3 px (`space.1`) below the text.
- On hover, the underline changes to the strong edge of L-4 in the 150 ms fade of M-3.
- A Link has one look. It has no quiet look.
- Exception: a link of the `PartNav` has the Label role in the muted colour and no underline, because its list shows that it is a link. On hover, it has the text colour. The link of the current part and its number have the text colour, and the links of the other parts stay muted. The current link has no line at its start, so its text does not move. With forced colours it has an underline, because the 2 text colours are then the same.
- Exception: the sign `#` after a heading, which goes to that heading, has the muted colour and no underline. It shows on hover and with the keyboard focus, and always on a device with no hover.
- Exception: a link of the `AppNav` has no underline and no line at its start. Its look is the navigation row of S-1 in [layout.md](layout.md).
- Exception: a link of the `Breadcrumbs` has the Label role in the muted colour and no underline, as in a `PartNav`. On hover, it has the text colour. With forced colours, each link has an underline, because the 2 text colours are then the same.
- In a side column of 880 px screens and wider, a link of a `PartNav` or a `Toc` stays on 1 line. A longer one ends with "…", and a pointer shows its full text.
- Outside a `PartNav` and an `AppNav`, the Link to the current page or section has a 1 px line in the strong edge at its start, 8 px (`space.3`) from the text (L-4 of [component-rules.md](component-rules.md)).
- A link that leaves the site shows the icon `open` (M-2) after its text: 16 px, 8 px from the text, in the text colour.
- The target height is the line height of the type role of the text, and never under 24 px.
- The focus ring of a Link has corners of 5 px (L-5 of [component-rules.md](component-rules.md)).

## Quotes and callouts (K-13)

- A quote has a 1 px line at its start, 13 px (`space.4`) from the line to the text.
- A callout has the same line, and an icon and its word above its text. The icon is 16 px, 8 px (`space.3`) from the word.
- A callout has no colour of its own, so its word and its icon carry the meaning.
- Open: the grey of the line (Q-2) and the type style of the word (Q-3) in `specs/Callout.md`. Until the owner answers, the line has the control colour of L-4 and the word is H4.
- The icons are those of M-2: info, check, warning, error and help.
