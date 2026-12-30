# Design rules

Bottom line: this file is a copy of each rule of `docs/design/`, made by `node scripts/design-refs.mjs`. Do not edit it. Change the rule in its home, then run `make design refs`.

Each rule has an ID. "auto" means that `scripts/design-check.mjs` finds a break of the rule. "manual" means that a person or an agent checks it with [checklist.md](checklist.md).

| ID | Rule | Home | Check |
|---|---|---|---|
| P-1 | Ink on paper | [README.md](../../../../docs/design/principles/README.md) | manual |
| P-2 | One seal | [README.md](../../../../docs/design/principles/README.md) | manual |
| P-3 | Quiet by default | [README.md](../../../../docs/design/principles/README.md) | manual |
| P-4 | Golden ratio | [README.md](../../../../docs/design/principles/README.md) | manual |
| P-5 | Two modes | [README.md](../../../../docs/design/principles/README.md) | manual |
| P-6 | Agents in words | [README.md](../../../../docs/design/principles/README.md) | manual |
| P-7 | Plain errors | [README.md](../../../../docs/design/principles/README.md) | manual |
| T-1 | Fonts | [type.md](../../../../docs/design/type.md) | auto: font family |
| T-2 | Roles | [type.md](../../../../docs/design/type.md) | auto: font size, weight and line height |
| T-3 | Page title or H1 | [type.md](../../../../docs/design/type.md) | manual |
| L-1 | Spacing | [layout.md](../../../../docs/design/layout.md) | auto: spacing steps of padding, margin and gap |
| L-2 | Grid | [layout.md](../../../../docs/design/layout.md) | manual |
| L-3 | The padding rule of components | [component-rules.md](../../../../docs/design/component-rules.md) | manual |
| L-4 | Borders | [component-rules.md](../../../../docs/design/component-rules.md) | auto: border width, focus ring width and offset, a removed outline |
| L-5 | Corners | [component-rules.md](../../../../docs/design/component-rules.md) | auto: corner radius steps, no pill radius |
| C-1 | Light mode | [colour.md](../../../../docs/design/colour.md) | auto: colours of the light palette |
| C-2 | Dark mode | [colour.md](../../../../docs/design/colour.md) | auto: colours of the dark palette |
| C-3 | The seal | [colour.md](../../../../docs/design/colour.md) | manual |
| C-4 | Agent states | [colour.md](../../../../docs/design/colour.md) | manual |
| C-5 | Contrast | [colour.md](../../../../docs/design/colour.md) | manual |
| C-6 | Rules from the contrast check | [colour.md](../../../../docs/design/colour.md) | manual |
| C-7 | Chart series | [colour.md](../../../../docs/design/colour.md) | manual |
| C-8 | Print mode | [colour.md](../../../../docs/design/colour.md) | manual |
| C-9 | Classic theme | [colour.md](../../../../docs/design/colour.md) | manual |
| C-10 | Scrim | [colour.md](../../../../docs/design/colour.md) | manual |
| C-11 | Code colours | [colour.md](../../../../docs/design/colour.md) | manual |
| K-1 | Buttons | [components.md](../../../../docs/design/components.md) | manual |
| K-2 | Button states | [component-rules.md](../../../../docs/design/component-rules.md) | auto: no shrink when pressed |
| K-3 | Badge | [components.md](../../../../docs/design/components.md) | manual |
| K-4 | Fields and controls | [components.md](../../../../docs/design/components.md) | manual |
| K-5 | Errors | [components.md](../../../../docs/design/components.md) | manual |
| K-6 | Card | [components.md](../../../../docs/design/components.md) | manual |
| K-7 | Table rows | [components.md](../../../../docs/design/components.md) | manual |
| K-8 | Dialog | [components.md](../../../../docs/design/components.md) | manual |
| K-9 | Charts | [charts.md](../../../../docs/design/charts.md) | manual |
| K-10 | Pictures | [images.md](../../../../docs/design/images.md) | manual |
| K-11 | Link | [components.md](../../../../docs/design/components.md) | manual |
| K-12 | ProgressBar | [reading-progress.md](../../../../docs/design/reading-progress.md) | manual |
| K-13 | Quotes and callouts | [components.md](../../../../docs/design/components.md) | manual |
| A-1 | Components | [agent-parts.md](../../../../docs/design/agent-parts.md) | manual |
| A-2 | Agent states | [agent-parts.md](../../../../docs/design/agent-parts.md) | manual |
| A-3 | AI text | [agent-parts.md](../../../../docs/design/agent-parts.md) | manual |
| A-4 | Agent aura | [agent-parts.md](../../../../docs/design/agent-parts.md) | manual |
| A-5 | The look of each part | [agent-parts.md](../../../../docs/design/agent-parts.md) | manual |
| A-6 | The swatch of a colour value | [agent-parts.md](../../../../docs/design/agent-parts.md) | manual |
| M-1 | Icons | [icons.md](../../../../docs/design/icons.md) | manual |
| M-2 | The 78 icon names | [icons.md](../../../../docs/design/icons.md) | manual |
| M-3 | Motion | [component-rules.md](../../../../docs/design/component-rules.md) | auto: motion times and curves |
| M-4 | Scrollbar | [component-rules.md](../../../../docs/design/component-rules.md) | manual |
| M-5 | Reduced motion | [component-rules.md](../../../../docs/design/component-rules.md) | auto: a reduced-motion rule next to each motion |
| S-1 | The app screen | [layout.md](../../../../docs/design/layout.md) | manual |
| S-2 | The mesh | [layout.md](../../../../docs/design/layout.md) | manual |
| S-3 | What the screen does not have | [layout.md](../../../../docs/design/layout.md) | auto: no glass |
| S-4 | Modes | [colour.md](../../../../docs/design/colour.md) | manual |
| S-5 | The screen on a phone | [layout.md](../../../../docs/design/layout.md) | manual |
| S-6 | The width of a side column | [layout.md](../../../../docs/design/layout.md) | manual |

## P-1: Ink on paper

Warm greys made of ink diluted in paper. Most of the page stays empty, so the content leads

## P-2: One seal

English Red is the one colour. One seal button for each page, plus one in an open dialog (C-3), and the seal marks the one value that matters

## P-3: Quiet by default

Every other button is quiet: ink at 7%, no visible border. A part has a fill or a border, never both

## P-4: Golden ratio

Spacing, the grid, the type sizes and the padding of each component use Fibonacci steps

## P-5: Two modes

Light and dark are equal. The app follows the system setting. Print is a third mode: ink on white paper (C-8)

## P-6: Agents in words

An agent shows its state in words. Its light shows only while it works

## P-7: Plain errors

An error shows the error icon and the word, never a coloured row

## T-1: Fonts

| Role | Font | Weights | Note |
|---|---|---|---|
| All text: headings, body, labels, tables, buttons | Geist | 100 to 900, variable | Tabular figures for tables and figures |
| Code only: file names, commands, diffs | Fragment Mono | 400 | It joins `=>` and `!=` into symbols in code |

Code in a sentence, a heading or a cell is not set in Fragment Mono. It has the font, the size and the weight of its text, in italics, with the colour of an option (C-11 of [colour.md](../../../../docs/design/colour.md)). Fragment Mono is for a code block, a diff and a cell of the kind code.

Both fonts use the Open Font License 1.1 (`OFL-1.1`). The library has no serif. Labels use Geist, not a monospace.

- The classic theme (C-9) uses the same fonts, roles and weights.

## T-2: Roles

| Role | Size (px) | Line height (px) | Weight | Letter spacing | Use |
|---|---|---|---|---|---|
| Display | 110 | 110 | 300 | -0.04em | The title of an app screen. See "Page title or H1" |
| Title | 42 | 42 | 300 | -0.04em | The title of an app screen on a phone (S-5) |
| H1 | 68 | 78 | 500 | -0.02em | The title of a document, a guide or a settings page |
| H2 | 42 | 48 | 500 | -0.02em | |
| H3 | 26 | 30 | 500 | -0.015em | |
| H4 | 16 | 26 | 500 | 0 | Also H5 and H6. The title of a card |
| Figure | 42 | 42 | 300 | -0.02em | Tabular figures |
| Lead | 26 | 42 | 300 | 0 | The muted colour. Larger and lighter than the body |
| Body | 16 | 26 | 400 | 0 | A line takes the full width of its content (L-2) |
| Small | 13 | 21 | 400 | 0 | Short status text, such as the word of a state or a badge, with no change of case. The small text of a card, such as its facts. A caption, in the muted colour |
| Label | 13 | 21 | 500 | 0.08em | Uppercase |
| Button | 16 | 26 | 450 | 0 | The label of each button |
| Code | 13 | 26 | 400 | 0 | Fragment Mono |

- From 16 px up, the steps are golden. Each size is about 1.618 times the size before it.
- 13 px is the one step that is not golden: 16 ÷ 13 = 1.23.
- No size sits between 2 steps.
- The line height of text of 16 px or less is the size × 1.618. A heading uses about 1.15 × the size. 5 roles are exceptions: Code has 26 px, so code lines up with body text. Display has 110 px, Title has 42 px and Figure has 42 px, the same as their sizes. Lead has 42 px, its size × 1.618 like body text.
- The library has 4 heading levels. H5 and H6 use the H4 style.
- All headings use one weight and one case. No heading uses capitals.
- Strong text has weight 500 in each component.
- H4 has the size of the body. Its weight sets it apart.
- All text uses greyscale smoothing: `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`. Then light text on a dark fill does not look bold.
- Geist is a variable font, so the weight 450 needs no extra file.

## T-3: Page title or H1

- An app screen has one Display title, over the mesh of [layout.md](../../../../docs/design/layout.md). The lead under it is 26 px in weight 300.
- On a phone, the title of an app screen takes the Title role.
- A document, a guide or a settings page has no mesh. Its title is H1, and its headings go down from there.
- The landing area of a document site is the exception (S-2 of [layout.md](../../../../docs/design/layout.md)). It has the Display title and the lead of an app screen. The parts under it start at H2.

## L-1: Spacing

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

- On a page, a label sits 8 px above its heading, and a heading sits 21 px above its text. S-1 and S-5 give the space under the page title of an app screen. In a card or a dialog, K-6 and K-8 of [components.md](../../../../docs/design/components.md) give the space.
- In a Markdown text, the space above a heading is 89 px for the levels 1 and 2, 55 px for level 3 and 34 px for a smaller heading.

## L-2: Grid

- The grid has 13 columns, a gutter of 21 px and a page margin of 55 px.
- A side column of a screen does not use the 13 columns. S-6 gives its width, and the content takes the rest. No gutter is between them, because the side colour divides them.
- The chat and the change use 2 equal columns.
- A side text and its content can use 5 and 8 columns, because 8 ÷ 5 = 1.6. The chat does not use this split.
- A line of body text takes the full width of its content, as a table does. A page can limit it to 672 px, about 65 characters: it sets `--ui-width-text` to `var(--ui-width-measure)` on that content. A line over 80 characters is harder to read, so the limit is the better choice for a page that is only long text.
- A lead, the text of a dialog and a toast keep the limit of 672 px (`width.measure`). An empty state has 5 of 8 parts of it.
- A chart has a width to height ratio of 1.618 to 1.

## L-3: The padding rule of components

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

## L-4: Borders

- Every border is 1 px. The focus ring is a 2 px outline with an offset of 2 px, so it does not move the layout.
- A side slot of a frame touches the edge of the viewport. Its focus ring is inside its edge, from 2 px to 4 px in, so the viewport cannot cut it. An entry of a menu has the same ring inside its edge, so the ring does not touch the next entry. While the ring shows, a pressed entry has the hover fill, because the ring has less than 3:1 on the pressed fill in dark mode. A ring inside an ink fill has the page colour, because the ring has 2.67:1 on that fill in the classic dark mode.
- The border is inside the size. A button of 34 px is 34 px with its border. In CSS the padding is P − 1 px, so the space from the edge to the text is P. A menu and a toast are the exception: their line is around the padding P.
- Every control has a border. A filled control has a transparent border, so a filled control and an outline control have the same size and the same text position. An entry of a menu has no border, because the list has the line.
- A component has a fill or a visible border, not both. A card has a fill and no border. A menu, a toast, a dialog and a swatch are the exceptions. A menu and a toast have a fill, a 1 px line and the soft shadow (K-4 of [components.md](../../../../docs/design/components.md)). A dialog has a fill and its own shadow, with no line (K-8). The swatch of a colour value has a fill and an edge too (A-6 of [agent-parts.md](../../../../docs/design/agent-parts.md)). So has the drop area of a file field while a file is over it (K-4). In print, a card has the line edge (C-8 of [colour.md](../../../../docs/design/colour.md)).
- Only a menu, a toast and a dialog have a shadow. The light of the agent aura is not a shadow of the part (A-4 of [agent-parts.md](../../../../docs/design/agent-parts.md)). The table below gives the values. They are the same in each mode.
- The line of a table row is inside the row height. K-7 of [components.md](../../../../docs/design/components.md) gives the row heights.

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

The edge of a control must have a contrast of 3:1 or more, from the Web Content Accessibility Guidelines (WCAG) 2.2, criterion 1.4.11. The control colour passes in light mode and in dark mode. In print, the line, the control edge and the strong edge are ink `#0D0D0D`: 19.44:1 on the paper (C-8 of [colour.md](../../../../docs/design/colour.md)).

## L-5: Corners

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
- These stay square: tables and their rows, dividers, chart bars, the page, the side column, the seal mark and the swatch of a colour value (A-6 of [agent-parts.md](../../../../docs/design/agent-parts.md)).

## C-1: Light mode

| Role | Value | Use |
|---|---|---|
| text | `#0D0D0D` | Text and headings |
| muted | `#5C5C5A` | Secondary text, labels, the lead |
| subtle | `#868583` | The control edge, icons. Not for text |
| line | `#D5D4D0` | Dividers. Decoration only |
| track | `#B6B6B3` | The empty dots of a ProgressBar (K-12) and the check pattern of a swatch (A-6). Decoration only |
| surface | `#ECEBE7` | Cards and panels: one step darker than the page |
| page | `#F5F4F0` | Rice paper |
| side | `#ECEBE7` | Side columns. The same value as the surface |
| mesh spot | `#D3C5B8` | The darkest spot of the mesh: the contrast reference for text on the mesh. Not a fill |
| seal | `#BD4D00` | The one accent. Not for text |
| on seal | `#FFFFFF` | Text on a seal button |

Each grey is ink mixed into paper: muted is 66% ink, subtle 48%, track 27%, line 14% and surface 4%.

## C-2: Dark mode

| Role | Value | Use |
|---|---|---|
| side | `#111111` | Side columns |
| mesh spot | `#443228` | The brightest spot of the mesh: the contrast reference for text on the mesh. Not a fill |
| page | `#171717` | The page |
| surface | `#1F1F1F` | Cards and panels |
| line | `#333333` | Dividers. Decoration only |
| track | `#535353` | The empty dots of a ProgressBar (K-12) and the check pattern of a swatch (A-6). Decoration only |
| subtle | `#6D6D6D` | The control edge, icons. Not for text |
| muted | `#8F8F8F` | Secondary text, labels, the lead |
| text | `#F5F5F5` | Text and headings |
| seal | `#D96629` | The one accent. Not for text |
| on seal | `#0D0D0D` | Text on a seal button |

## C-3: The seal

- The seal is a fill, the focus ring or one mark. The agent aura also has it at its start side (A-4 of [agent-parts.md](../../../../docs/design/agent-parts.md)). The library has no seal text.
- The underline of a Link is a seal mark (K-11).
- One seal button for each page, for its most important action. An open dialog can have one more seal button. An empty state uses a quiet button when the page has a seal button. The seal also marks the one value that matters in a chart.
- The seal has one hue in both modes: 45° in the Oklch colour space, which measures hue as the eye sees it. Light mode and print use a deeper step, so a white label passes.
- The error colour `#AB544D` has a hue of 26°. The seal is 19° away from it, so the seal does not look like an error.

## C-4: Agent states

Each state has a colour, a wash and a word. The wash is 20% of the colour on the light page, or 24% on the dark page. The text on a wash is ink in light mode and `#F5F5F5` in dark mode. A small square in the full colour is a second cue, and the word always names the state. In print, the square is ink and the wash is the paper (C-8).

| State | Colour | Light wash | Text on it | Dark wash | Text on it |
|---|---|---|---|---|---|
| working | Olympic Blue `#5A82B3` | `#D6DDE4` | 14.18:1 | `#27313C` | 12.11:1 |
| waiting for input | Dark Citrine `#8B835B` | `#E0DDD2` | 14.29:1 | `#333127` | 11.97:1 |
| error | Ochre Red `#AB544D` | `#E6D4CF` | 13.59:1 | `#3B2624` | 12.94:1 |
| done | Chromium Green `#719470` | `#DBE1D6` | 14.58:1 | `#2D352C` | 11.62:1 |

A state colour is not the seal. In light mode, the error colour and the seal have almost the same lightness, 1.03:1. In dark mode they have 1.43:1. So an error always shows its icon and its word.

## C-5: Contrast

Code computed each ratio with the formula of the Web Content Accessibility Guidelines (WCAG) 2.2. B1 is the fill of the quiet button: ink at 7% on its background. The spot of the mesh is the worst case: the 2 strongest fields of the mesh at full strength, before the fade.

| Pair | Colours | Ratio | Need |
|---|---|---|---|
| Light: text on page | `#0D0D0D` on `#F5F4F0` | 17.66:1 | text 4.5:1 |
| Light: text on surface | `#0D0D0D` on `#ECEBE7` | 16.29:1 | text 4.5:1 |
| Light: text on side | `#0D0D0D` on `#ECEBE7` | 16.29:1 | text 4.5:1 |
| Light: muted on page | `#5C5C5A` on `#F5F4F0` | 6.09:1 | text 4.5:1 |
| Light: muted on surface | `#5C5C5A` on `#ECEBE7` | 5.62:1 | text 4.5:1 |
| Light: muted on side | `#5C5C5A` on `#ECEBE7` | 5.62:1 | text 4.5:1 |
| Light: subtle on page | `#868583` on `#F5F4F0` | 3.35:1 | control 3:1 |
| Light: subtle on side | `#868583` on `#ECEBE7` | 3.09:1 | control 3:1 |
| Light: white on seal | `#FFFFFF` on `#BD4D00` | 4.97:1 | text 4.5:1 |
| Light: seal on page | `#BD4D00` on `#F5F4F0` | 4.52:1 | non-text 3:1 |
| Light: seal on surface | `#BD4D00` on `#ECEBE7` | 4.17:1 | non-text 3:1 |
| Light: seal on side | `#BD4D00` on `#ECEBE7` | 4.17:1 | non-text 3:1 |
| Light: text on B1 on the page | `#0D0D0D` on `#E5E4E0` | 15.28:1 | text 4.5:1 |
| Light: text on B1 on the surface | `#0D0D0D` on `#DCDBD8` | 14.04:1 | text 4.5:1 |
| Light: muted icon on B1 on the surface | `#5C5C5A` on `#DCDBD8` | 4.84:1 | non-text 3:1 |
| Light: title on the darkest spot of the mesh | `#0D0D0D` on `#D3C5B8` | 11.52:1 | text 4.5:1 |
| Light: lead on the darkest spot of the mesh | `#5C5C5A` on `#D3C5B8` | 3.97:1 | large text 3:1 |
| Dark: text on page | `#F5F5F5` on `#171717` | 16.44:1 | text 4.5:1 |
| Dark: text on surface | `#F5F5F5` on `#1F1F1F` | 15.12:1 | text 4.5:1 |
| Dark: text on side | `#F5F5F5` on `#111111` | 17.32:1 | text 4.5:1 |
| Dark: muted on page | `#8F8F8F` on `#171717` | 5.54:1 | text 4.5:1 |
| Dark: muted on surface | `#8F8F8F` on `#1F1F1F` | 5.10:1 | text 4.5:1 |
| Dark: muted on side | `#8F8F8F` on `#111111` | 5.84:1 | text 4.5:1 |
| Dark: subtle on page | `#6D6D6D` on `#171717` | 3.46:1 | control 3:1 |
| Dark: subtle on surface | `#6D6D6D` on `#1F1F1F` | 3.19:1 | control 3:1 |
| Dark: subtle on side | `#6D6D6D` on `#111111` | 3.65:1 | control 3:1 |
| Dark: ink on seal | `#0D0D0D` on `#D96629` | 5.44:1 | text 4.5:1 |
| Dark: seal on page | `#D96629` on `#171717` | 5.02:1 | non-text 3:1 |
| Dark: seal on surface | `#D96629` on `#1F1F1F` | 4.62:1 | non-text 3:1 |
| Dark: seal on side | `#D96629` on `#111111` | 5.29:1 | non-text 3:1 |
| Dark: text on B1 on the page | `#F5F5F5` on `#272727` | 13.70:1 | text 4.5:1 |
| Dark: text on B1 on the surface | `#F5F5F5` on `#2E2E2E` | 12.46:1 | text 4.5:1 |
| Dark: muted icon on B1 on the surface | `#8F8F8F` on `#2E2E2E` | 4.20:1 | non-text 3:1 |
| Dark: title on the brightest spot of the mesh | `#F5F5F5` on `#443228` | 11.12:1 | text 4.5:1 |
| Dark: lead on the brightest spot of the mesh | `#8F8F8F` on `#443228` | 3.75:1 | large text 3:1 |
| Light: chart context grey (45% ink) on page | `#8D8C8A` on `#F5F4F0` | 3.05:1 | non-text 3:1 |
| Light: chart context grey (45% ink) on surface | `#888785` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Dark: chart context grey (45% text colour) on page | `#7B7B7B` on `#171717` | 4.24:1 | non-text 3:1 |
| Dark: chart context grey (45% text colour) on surface | `#7F7F7F` on `#1F1F1F` | 4.12:1 | non-text 3:1 |
| Light: muted edge of a swatch on the error wash | `#5C5C5A` on `#E6D4CF` | 4.69:1 | non-text 3:1 |
| Light: muted edge of a swatch on the done wash | `#5C5C5A` on `#DBE1D6` | 5.03:1 | non-text 3:1 |
| Dark: muted edge of a swatch on the error wash | `#8F8F8F` on `#3B2624` | 4.36:1 | non-text 3:1 |
| Dark: muted edge of a swatch on the done wash | `#8F8F8F` on `#2D352C` | 3.92:1 | non-text 3:1 |
| Light: text on track (filled part of a ProgressBar) | `#0D0D0D` on `#B6B6B3` | 9.56:1 | non-text 3:1 |
| Dark: text on track (filled part of a ProgressBar) | `#F5F5F5` on `#535353` | 7.06:1 | non-text 3:1 |
| Light: series 1 (indigo) on page | `#332288` on `#F5F4F0` | 11.06:1 | non-text 3:1 |
| Light: series 1 (indigo) on surface | `#332288` on `#ECEBE7` | 10.20:1 | non-text 3:1 |
| Light: series 2 (cyan) on page | `#4C8FAF` on `#F5F4F0` | 3.26:1 | non-text 3:1 |
| Light: series 2 (cyan) on surface | `#4C8FAF` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 3 (teal) on page | `#2C9686` on `#F5F4F0` | 3.28:1 | non-text 3:1 |
| Light: series 3 (teal) on surface | `#2C9686` on `#ECEBE7` | 3.03:1 | non-text 3:1 |
| Light: series 4 (green) on page | `#117733` on `#F5F4F0` | 5.14:1 | non-text 3:1 |
| Light: series 4 (green) on surface | `#117733` on `#ECEBE7` | 4.74:1 | non-text 3:1 |
| Light: series 5 (sand) on page | `#988730` on `#F5F4F0` | 3.27:1 | non-text 3:1 |
| Light: series 5 (sand) on surface | `#988730` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 6 (rose) on page | `#CC6677` on `#F5F4F0` | 3.33:1 | non-text 3:1 |
| Light: series 6 (rose) on surface | `#CC6677` on `#ECEBE7` | 3.07:1 | non-text 3:1 |
| Dark: series 1 (indigo) on page | `#615CC5` on `#171717` | 3.28:1 | non-text 3:1 |
| Dark: series 1 (indigo) on surface | `#615CC5` on `#1F1F1F` | 3.02:1 | non-text 3:1 |
| Dark: series 2 (cyan) on page | `#88CCEE` on `#171717` | 10.17:1 | non-text 3:1 |
| Dark: series 2 (cyan) on surface | `#88CCEE` on `#1F1F1F` | 9.35:1 | non-text 3:1 |
| Dark: series 3 (teal) on page | `#44AA99` on `#171717` | 6.36:1 | non-text 3:1 |
| Dark: series 3 (teal) on surface | `#44AA99` on `#1F1F1F` | 5.85:1 | non-text 3:1 |
| Dark: series 4 (green) on page | `#167A36` on `#171717` | 3.30:1 | non-text 3:1 |
| Dark: series 4 (green) on surface | `#167A36` on `#1F1F1F` | 3.04:1 | non-text 3:1 |
| Dark: series 5 (sand) on page | `#DDCC77` on `#171717` | 11.08:1 | non-text 3:1 |
| Dark: series 5 (sand) on surface | `#DDCC77` on `#1F1F1F` | 10.19:1 | non-text 3:1 |
| Dark: series 6 (rose) on page | `#CC6677` on `#171717` | 4.90:1 | non-text 3:1 |
| Dark: series 6 (rose) on surface | `#CC6677` on `#1F1F1F` | 4.50:1 | non-text 3:1 |
| Light: series 1 (indigo) on side | `#332288` on `#ECEBE7` | 10.20:1 | non-text 3:1 |
| Light: series 2 (cyan) on side | `#4C8FAF` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 3 (teal) on side | `#2C9686` on `#ECEBE7` | 3.03:1 | non-text 3:1 |
| Light: series 4 (green) on side | `#117733` on `#ECEBE7` | 4.74:1 | non-text 3:1 |
| Light: series 5 (sand) on side | `#988730` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 6 (rose) on side | `#CC6677` on `#ECEBE7` | 3.07:1 | non-text 3:1 |
| Dark: series 1 (indigo) on side | `#615CC5` on `#111111` | 3.46:1 | non-text 3:1 |
| Dark: series 2 (cyan) on side | `#88CCEE` on `#111111` | 10.72:1 | non-text 3:1 |
| Dark: series 3 (teal) on side | `#44AA99` on `#111111` | 6.70:1 | non-text 3:1 |
| Dark: series 4 (green) on side | `#167A36` on `#111111` | 3.48:1 | non-text 3:1 |
| Dark: series 5 (sand) on side | `#DDCC77` on `#111111` | 11.67:1 | non-text 3:1 |
| Dark: series 6 (rose) on side | `#CC6677` on `#111111` | 5.16:1 | non-text 3:1 |
| Light: aura edge (the working end) on page | `#5A82B3` on `#F5F4F0` | 3.61:1 | non-text 3:1 |
| Light: aura edge (the working end) on surface | `#5A82B3` on `#ECEBE7` | 3.33:1 | non-text 3:1 |
| Light: aura edge (the working end) on side | `#5A82B3` on `#ECEBE7` | 3.33:1 | non-text 3:1 |
| Dark: aura edge (the working end) on page | `#5A82B3` on `#171717` | 4.51:1 | non-text 3:1 |
| Dark: aura edge (the working end) on surface | `#5A82B3` on `#1F1F1F` | 4.14:1 | non-text 3:1 |
| Dark: aura edge (the working end) on side | `#5A82B3` on `#111111` | 4.75:1 | non-text 3:1 |
| Print: text on paper | `#0D0D0D` on `#FFFFFF` | 19.44:1 | text 4.5:1 |
| Print: muted on paper | `#5C5C5A` on `#FFFFFF` | 6.70:1 | text 4.5:1 |
| Print: white on seal | `#FFFFFF` on `#BD4D00` | 4.97:1 | text 4.5:1 |
| Print: seal on paper | `#BD4D00` on `#FFFFFF` | 4.97:1 | non-text 3:1 |
| Print: ink edge on paper | `#0D0D0D` on `#FFFFFF` | 19.44:1 | control 3:1 |
| Print: text on B1 on paper | `#0D0D0D` on `#EEEEEE` | 16.75:1 | text 4.5:1 |
| Print: muted icon on B1 on paper | `#5C5C5A` on `#EEEEEE` | 5.78:1 | non-text 3:1 |
| Print: chart context grey (45% ink) on paper | `#929292` on `#FFFFFF` | 3.11:1 | non-text 3:1 |
| Print: text on track (filled part of a ProgressBar) | `#0D0D0D` on `#929292` | 6.25:1 | non-text 3:1 |

The line colour has 1.35:1 on the light page and 1.42:1 on the dark page. In print it is ink, 19.44:1 on the paper. It is decoration only, so it has no contrast need.

The track colour has 1.85:1 on the light page, 2.33:1 on the dark page and 3.11:1 on the paper. It is decoration only: the filled part and the text next to the bar give the value, so it has no contrast need.

## C-6: Rules from the contrast check

- On the mesh, small text uses the text colour, not the muted colour. The muted lead passes only as large text: 24 px or more.
- The subtle grey is for the control edge and icons, not for text.
- The fill of B1 is ink at 7% on its background, so it works on the page and on a card.
- The edge of the agent aura (A-4 of [agent-parts.md](../../../../docs/design/agent-parts.md)) goes from the seal to the working colour. Each point of it has 3:1 or more. Its weakest point is in the next table. The words of the state carry the state.

| Weakest point of the aura edge | On page | On surface | On side |
|---|---|---|---|
| Default, light | 3.61:1 | 3.33:1 | 3.33:1 |
| Default, dark | 4.28:1 | 3.94:1 | 4.51:1 |
| Classic, light | 5.35:1 | 5.58:1 | 5.58:1 |
| Classic, dark | 5.98:1 | 5.72:1 | 5.26:1 |

- The light around the aura edge is decoration. It has no contrast need.
- The mesh spot is the contrast reference for text on the mesh. No component uses it as a fill.
- The mesh spot has the seal field over the ink field. The browser draws them in the other order, as the design guide does. Then the lead has 3.92:1 in light mode, 3.65:1 in dark mode, and 4.39:1 and 3.01:1 in classic. Each one passes.
- The state mark of a Badge is decoration. It has no contrast need on its ground. The word of the Badge carries the state and meets the text contrast.
- Text on the quiet fill always has the text colour, not the muted colour. C-4 gives the text on a wash.
- In dark mode, muted text has 3.92:1 to 4.36:1 on a wash and 4.20:1 on the quiet fill of the surface. Each is under 4.5:1.
- An icon on the quiet fill is muted, not subtle (K-1, M-1). The subtle grey on the quiet fill has less than 3:1.

## C-7: Chart series

A chart gives each series one of 6 colours, in the order of this table. Each colour has a light value and a dark value of the same hue. Each value has 3:1 or more on the page, the surface and the side of its mode (C-5).

| Series | Name | Light | Dark |
|---|---|---|---|
| 1 | indigo | `#332288` | `#615CC5` |
| 2 | cyan | `#4C8FAF` | `#88CCEE` |
| 3 | teal | `#2C9686` | `#44AA99` |
| 4 | green | `#117733` | `#167A36` |
| 5 | sand | `#988730` | `#DDCC77` |
| 6 | rose | `#CC6677` | `#CC6677` |

- A series colour is a mark, not text. The label of its key in the Legend names the series. C-11 gives the colours of code, which are text.
- A series colour is not the seal and not an agent state colour (C-3, C-4). A series can be near the hue of a state colour: sand and waiting for input, rose and error, green and done. The Legend label names the series, so the colour shows no state.
- The values come from set D of board R-8. [The colour references](../../../../docs/references/colour.md) give the source values and the method.

## C-8: Print mode

Print is ink on white paper. The seal is the one colour that stays. Print has no washes, no mesh and no agent aura.

| Role | Value | Use |
|---|---|---|
| text | `#0D0D0D` | Text and headings |
| muted | `#5C5C5A` | Secondary text, labels, the lead |
| subtle | `#0D0D0D` | The control edge, icons. Not for text |
| line | `#0D0D0D` | Dividers. Decoration only |
| track | `#929292` | The empty dots of a ProgressBar (K-12) and the check pattern of a swatch (A-6). Decoration only |
| surface | `#FFFFFF` | Cards and panels: the paper |
| page | `#FFFFFF` | The paper |
| side | `#FFFFFF` | Side columns: the paper |
| mesh spot | `#FFFFFF` | The paper: print has no mesh |
| seal | `#BD4D00` | The one accent. Not for text |
| on seal | `#FFFFFF` | Text on a seal button |
| state mark | `#0D0D0D` | The square mark of each agent state |
| wash | `#FFFFFF` | The ground of each agent state: the paper, because print has no washes |

- The paper is the ground of each print pair of C-5: the page, the surface, the side, the mesh spot and each wash.
- The word of each agent state carries the state. The ink mark is a second cue (C-4).
- A card takes a 1 px edge in the line colour, so it shows on the paper (K-6).
- Icons print in ink: the subtle role.
- A selected item shows its state through the ink fill and the text, not through its edge.
- Each chart series keeps its light value of C-7 in print. On the paper: indigo 12.17:1, cyan 3.59:1, teal 3.61:1, green 5.66:1, sand 3.59:1 and rose 3.66:1. Each is 3:1 or more. Charts are an exception to ink and the seal.
- The swatch of a colour value keeps its colour in print, because the colour is its content (A-6 of [agent-parts.md](../../../../docs/design/agent-parts.md)). It is the second and last exception.

## C-9: Classic theme

Classic is the second theme of the library. It changes the colour roles of this table and the fields of the mesh only. Its fonts are those of T-1. Each other role keeps its value of the default theme: the chart context and the 4 washes. In print, classic uses C-8.

| Role | Light | Dark |
|---|---|---|
| page | `#FAFAF9` | `#121212` |
| surface | `#FFFFFF` | `#171717` |
| side | `#FFFFFF` | `#1F1F1F` |
| line | `#E5E5E5` | `#262626` |
| track | `#BDBDBC` | `#4D4D4D` |
| text | `#171717` | `#EDEDED` |
| muted | `#5F5F5F` | `#8A8A8A` |
| subtle | `#5F5F5F` | `#8A8A8A` |
| seal | `#A84D2B` | `#D97757` |
| on seal | `#FFFFFF` | `#171717` |
| mesh spot | `#DFD5D0` | `#483C38` |
| working | `#2459D6` | `#7AA7FF` |
| waiting for input | `#8A6400` | `#D9B45A` |
| error | `#C23A32` | `#E5675F` |
| done | `#187444` | `#5FBF87` |
| series 1 | `#2459D6` | `#7AA7FF` |
| series 2 | `#6B4FB3` | `#B39DDB` |
| series 3 | `#0F7F7A` | `#6CC5C0` |
| series 4 | `#8A6A2A` | `#C9A66B` |
| series 5 | `#A3416F` | `#D68FB0` |
| series 6 | `#5B6570` | `#9AA3AD` |

- The subtle role uses the muted grey, so each edge has 3:1 or more.
- In classic, the seal field of the mesh (S-2) has 12% in both modes. With 16% in the dark mode, the muted lead has less than 3:1 on the mesh spot. With 12%, it has 3.07:1.
- The ink fields of the mesh are `#0D0D0D` in the light mode and `#EDEDED` in the dark mode.
- The chart context keeps its default value: 45% of the classic text has 2.91:1 on the light page, under the 3:1 of a mark.
- The contrast test checks each pair of C-5 on the classic values, in each mode.
- A component token follows its source role (K-1, L-4). So in classic the focus ring and the strong edge follow the classic seal and text, and the quiet fills follow the classic text.
- Classic is an exception to C-3: its seal has a hue of about 40°, and the seal and the error are about 13° apart.
- Classic is an exception to one line of C-7: series 1 has the colour of the working state, and series 4 is near the hue of waiting for input. The label of the Legend names each series.
- A classic card is a fill with no edge, as in the default theme (K-6).
- An app loads the default theme, then `classic.css` outside any cascade layer: [design-system.md](../../../../docs/design-system.md) tells how.

## C-10: Scrim

The scrim is the flat layer between the page and an open dialog. It is black at a share of its full strength. It has no blur (S-3).

| Mode | Share of black | Colour |
|---|---|---|
| Light | 34% | `#000000` |
| Dark | 55% | `#000000` |
| Print | 34% | `#000000`. No dialog prints |

- Both themes use the same shares.
- The scrim has no contrast need, because it holds no text and no control.
- Open: the owner chooses the 2 shares on a review board (Q-4 of `specs/Dialog.md`). Until then, the library uses the values of this table.

## C-11: Code colours

A part of a code block can have a colour. Each colour is text, so each one has 4.5:1 or more on the page, the surface and the side of its mode.

| Part | Token | Light | Dark | Print |
|---|---|---|---|---|
| option | `color.code.option` | `#332288` | `#88CCEE` | `#0D0D0D` |
| name | `color.code.name` | `#332288` | `#DDCC77` | `#0D0D0D` |
| string | `color.code.string` | `#117733` | `#44AA99` | `#0D0D0D` |
| comment | `color.code.comment` | `#5C5C5A` | `#8F8F8F` | `#5C5C5A` |

Code computed each ratio with the formula of C-5.

| Part | Light: page | Light: surface and side | Dark: page | Dark: surface | Dark: side | Print: paper |
|---|---|---|---|---|---|---|
| option | 11.06:1 | 10.20:1 | 10.17:1 | 9.35:1 | 10.72:1 | 19.44:1 |
| name | 11.06:1 | 10.20:1 | 11.08:1 | 10.19:1 | 11.67:1 | 19.44:1 |
| string | 5.14:1 | 4.74:1 | 6.36:1 | 5.85:1 | 6.70:1 | 19.44:1 |
| comment | 6.09:1 | 5.62:1 | 5.54:1 | 5.10:1 | 5.84:1 | 6.70:1 |

- Code in a sentence has the colour of an option, for each word of it (T-1 of [type.md](../../../../docs/design/type.md)). Its italics are the second sign.
- In a code block, a command and each other word have the text colour. Code never has the seal, because C-3 permits no seal text.
- The colour is a help, not a sign. The code has the same meaning in 1 colour, so an option and a name can have the same colour in light mode.
- Print is ink (C-8), so only a comment has another colour on paper.
- In forced colours, all code has the text colour of the system.
- The owner confirmed the values on 2026-12-28. They are the values of the site that asked for the colours, but print is ink here (Q-10 of `specs/CopyButton.md`).

## K-1: Buttons

There are 2 kinds of button. Both kinds have the same height and the same text position, because each has a 1 px border.

| Kind | Fill | Border | Use |
|---|---|---|---|
| Seal | The seal | Transparent | The most important action of the page. C-3 gives how many |
| Quiet | Ink at 7% of its background: the quiet fill | Transparent | Every other action. A muted icon |

- A separate prop turns on the seal look. The variants `plain` and `chip` stay as they are.
- A toggle is a button with 2 states. A toggle that turns something on and off has `aria-pressed`. A toggle that opens and closes a part has `aria-expanded`. No button has the 2 attributes.
- A toggle that is on or open has an ink fill, as the checked box of K-4. Its label and its icon have the page colour. A toggle that is off or closed has the quiet fill. The closed Button of a StatusBar and the closed WorkSummary have no fill, because they are a line of text until the user points at them.
- Exception: the `ModeSwitch` has an icon alone, and the icon shows its state. It has the quiet fill in both modes, and its icon has the text colour. S-4 of [colour.md](../../../../docs/design/colour.md) gives the icons.
- The ink fill does not change on hover or while the user holds the button. It stays in print. In forced colours, it has the system colours of a selected text.
- The toggles with `aria-pressed` are a chip, a `plain` Button with a pressed state, the ModeSwitch and the button that shows a password (K-4).
- The toggles with `aria-expanded` are the buttons of a side column, a Menu, a Popover, a MultiSelect, an AppNav and a WorkSummary, and the Buttons of a StatusBar. The label of a Disclosure is a toggle too. It is a native `summary`, so the browser tells if it is open, and it has no `aria-expanded`. A field with a list, such as the Autocomplete, is not a button.

| Part | Control | Large control | Note |
|---|---|---|---|
| Height | 34 px | 55 px | P × φ² |
| Padding P | 13 px | 21 px | In CSS 12 px and 20 px, plus the 1 px border |
| Text | 16 px, weight 450, centred | 16 px, weight 450, centred | Greyscale smoothing |
| Between buttons, icon to text | 8 px | 13 px | 1 step in. Accept and Reject of a part are the exception (A-5 of [agent-parts.md](../../../../docs/design/agent-parts.md)) |
| Radius | 8 px | 13 px | 1 step in |
| Icon alone | 34 by 34 px | 55 by 55 px | The label is only for a screen reader (M-1) |

## K-2: Button states

| State | Seal button | Quiet button |
|---|---|---|
| Hover | 106% brightness | Ink at 11% |
| Pressed | 94% brightness | Ink at 15% |
| Focus | A 2 px ring in the seal colour, 2 px outside the edge | The same |
| Disabled | 40% opacity, no pointer | The same |
| Sending | The label changes to the words of the app, such as "Saving the order". The fill stays, also on hover | The same |

Each change of state fades in 150 ms. A button never shrinks when you press it.

A button that sends is always as wide as the longer one of its 2 labels. So its size does not change, and the parts next to it do not move.

## K-3: Badge

| Part | Value | Note |
|---|---|---|
| Height | 21 px | The Small label of L-3: a line of 19 px, plus the 1 px border above and below |
| Padding P | 8 px | In CSS 7 px, plus the 1 px border |
| Mark | 5 × 5 px, square | The colour of the state |
| Mark to word | 5 px | 1 step in |
| Text | 13 px, centred | |
| Radius | 5 px | 1 step in |

An `AgentState` has the size and the mark of a badge, a wash and no border. Its padding is 7 px.

The text of a badge is ink. Only the square mark takes a state colour of [colour.md](../../../../docs/design/colour.md) (C-4). In print, the mark is ink (C-8).

| Tone | Mark |
|---|---|
| pass | The colour of the state done |
| fail | The colour of the state error |
| warn | The colour of the state waiting for input |
| neutral | No mark. The text is muted ink |
| working | Only in a StatusBar, for work that goes on. The colour of the state working. It does not move. Open: Q-4 of `specs/StatusBar.md` |

## K-4: Fields and controls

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
- A check box is 16 px. L-5 of [component-rules.md](../../../../docs/design/component-rules.md) gives its corners. Its row is as high as a field, with 8 px from the box to the label. The full row is the target.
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

## K-5: Errors

- An error shows the error icon and the word "Error" in front of the message.
- An `ErrorNote` is one row between 2 lines of 1 px in the line colour, with a padding of 13 px above and below. It has no fill.
- The icon of an `ErrorNote` is 20 px in the error colour, at the first line of the message. A detail is 3 px below the message, in the Small role and the muted colour.
- The button of an `ErrorNote` sits at the end side. In a container under 440 px, it goes 13 px below the text, and the detail stays.
- A row with an error has no wash.
- The message says what happened and what the user can do next.
- A form with errors has a summary at its top. It is a Callout (K-13) with the error icon and a text such as "Error: 2 fields need a change". Under it is 1 link for each error, with the name of the field and its full message. The links are 3 px apart, and a line is 672 px wide or less (L-2). With 0 errors, the summary is not there.

## K-6: Card

| Part | Value | Note |
|---|---|---|
| Padding P | 21 px | A fill, no border. In print, the 1 px line edge (C-8) |
| Between blocks | 13 px | 1 step in |
| Label, title, text | 8 px | 2 steps in |
| Radius | 13 px | 1 step in |
| Between cards | 21 px | The column gutter |
| Between buttons | 8 px | The control rule |

## K-7: Table rows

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

## K-8: Dialog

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
| Behind it | The scrim | C-10 of [colour.md](../../../../docs/design/colour.md) |

- A dialog has one seal button for its main action and a quiet button to cancel (C-3).
- A dialog that asks nothing has one quiet button with the icon `dismiss` at its top end, 34 px from each edge, and no seal button. The button stays in view while the content scrolls. Open: the owner confirms its place (Q-8 of `specs/Dialog.md`).
- From 880 px to about 1240 px, 5 columns are narrower than 420 px, and 279 px at 880 px is too narrow for a question with 2 buttons. Open: the owner confirms the least width (Q-6 of `specs/Dialog.md`).
- Exception: the window of a `Figure` that shows its drawing large. It is as large as the viewport less 13 px at each side, with a padding of 13 px.
- A dialog is in the centre of the viewport, also on a phone. The library has no sheet at the bottom edge.
- When the user cannot undo the action, the first focus is on the button that cancels. The look does not change.

## K-9: Charts

- Bars and lines of context are grey ink: 45% of the text colour. The grey has 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page, 4.12:1 on the dark surface and 3.11:1 on the print paper. Each ratio is 3:1 or more.
- The one value that matters uses the seal, with its number as a label.
- A chart with more than one series gives each series its colour of C-7, in the order of C-7.
- The axis line uses the control colour. The guides use the line colour.
- A line chart is an ink line of 1 px with 1 px guides, and one dot of 8 px in the seal colour on the current value. It shows one line.
- A line chart has no axis line, because its scale does not start at 0. It has 4 guides or less, at round values.
- The first and the last time of a line chart are 5 px below its plot, in the Small role and the muted colour.
- The visible title of a line chart uses the Label role in the muted colour, 13 px above the plot. It names the unit.
- A list of bars can end with a total row: weight 500 and no bar. In a container under 440 px, its rows can be 34 px high, with the Small role and a bar of 5 px (`space.2`). Open: Q-5 and Q-6 of `specs/BarList.md`.
- A chart has a width to height ratio of 1.618 to 1. Chart bars are square.
- The bars of a BarChart share its width, with a gap of 8 px (`space.3`) between them. A label has no padding at its sides.
- A BarChart marks one value. Each bar has its number directly above it. The number of the marked bar has weight 500 and the text colour, and each other number has the muted colour. With more than 12 bars, only the marked bar has its number. The key of the target in the Legend ends with the value of the target. A target and its Legend are an option.
- Exception to the ratio: the labels of a BarChart are HTML text that wraps under its bars. Each line of a label adds one line height of its type role to the height.
- The target is a dashed line of 1 px in the text colour. The dash and the gap are open.
- The label and the number of a chart use the Small role. The label uses the muted colour, and the number uses the text colour. A number of a BarChart that is not the marked one uses the muted colour.

## K-10: Pictures

- A picture looks made by people: natural light, grain and small faults. It is not a glossy stock picture.
- A picture keeps its own tones in both modes.
- A 1 px frame in the line colour, corners of 13 px and a muted caption go with it.
- The caption sits 13 px (`space.4`) below the picture.

## K-11: Link

- A link has the text colour and an underline in the seal colour.
- The underline is a mark, so the seal rule of [colour.md](../../../../docs/design/colour.md) (C-3) holds.
- The underline is 1 px (L-4), 3 px (`space.1`) below the text.
- On hover, the underline changes to the strong edge of L-4 in the 150 ms fade of M-3.
- A Link has one look. It has no quiet look.
- Exception: a link of the `PartNav` has the Label role in the muted colour and no underline, because its list shows that it is a link. On hover, it has the text colour. The link of the current part and its number have the text colour, and the links of the other parts stay muted. The current link has no line at its start, so its text does not move. With forced colours it has an underline, because the 2 text colours are then the same.
- Exception: the sign `#` after a heading, which goes to that heading, has the muted colour and no underline. It shows on hover and with the keyboard focus, and always on a device with no hover.
- Exception: a link of the `AppNav` has no underline and no line at its start. Its look is the navigation row of S-1 in [layout.md](../../../../docs/design/layout.md).
- Exception: a link of the `Breadcrumbs` has the Label role in the muted colour and no underline, as in a `PartNav`. On hover, it has the text colour. With forced colours, each link has an underline, because the 2 text colours are then the same.
- In a side column of 880 px screens and wider, a link of a `PartNav` or a `Toc` stays on 1 line. A longer one ends with "…", and a pointer shows its full text.
- Outside a `PartNav` and an `AppNav`, the Link to the current page or section has a 1 px line in the strong edge at its start, 8 px (`space.3`) from the text (L-4 of [component-rules.md](../../../../docs/design/component-rules.md)).
- A link that leaves the site shows the icon `open` (M-2) after its text: 16 px, 8 px from the text, in the text colour.
- The target height is the line height of the type role of the text, and never under 24 px.
- The focus ring of a Link has corners of 5 px (L-5 of [component-rules.md](../../../../docs/design/component-rules.md)).

## K-12: ProgressBar

- The label shows above the bar and gives the context. A text under the bar can add more, in the Label role (T-2) and the muted colour.
- The look `dotted` has 2 rows of square dots. A dot is 2 px, and the next dot starts 4 px after it. The bar is 8 px high (`space.3`).
- The empty dots have the track colour (C-1). The filled part is solid in the text colour, and its dots have the page colour.
- A bar with no known end is a broken line: 8 px of ink (`space.3`), then 16 px of the track. It moves 1 time in 2 s, as the working text of M-3, and then stands still. In the look `dotted`, the broken line has no track. Open: the owner confirms the look (Q-22 of `specs/ProgressBar.md`).
- A button that stops the work is a quiet button, 8 px after the value text. Open: Q-23 of `specs/ProgressBar.md`.
- The filled part changes with the value at once, with no transition. On a page that scrolls, it grows with the scroll. The text under the bar can then name the part in view.

## K-13: Quotes and callouts

- A quote has a 1 px line at its start, 13 px (`space.4`) from the line to the text.
- A callout has the same line, and an icon and its word above its text. The icon is 16 px, 8 px (`space.3`) from the word.
- A callout has no colour of its own, so its word and its icon carry the meaning.
- Open: the grey of the line (Q-2) and the type style of the word (Q-3) in `specs/Callout.md`. Until the owner answers, the line has the control colour of L-4 and the word is H4.
- The icons are those of M-2: info, check, warning, error and help.

## A-1: Components

`docs/standard/vocabulary.csv` lists the 10 names in the group `component`. A-4 has one more part, the `AgentAura`. The specification stream gives each component its spec.

| Component | What it does |
|---|---|
| `AgentLabel` | Shows the name of the agent, the word "Agent" and the bot icon. Each message, log and change of the agent has it |
| `AgentLine` | Shows the word for the role, the state and the time in one quiet line at the top of a card, such as a `ChangePreview` (A-5) |
| `AgentState` | Shows one of the 4 states in words. It sets the state to working when the task arrives, before the agent starts the work |
| `ChangePreview` | Shows the planned change as a diff, with Apply and Discard. Nothing changes before Apply |
| `ProgressLog` | A closed log under the message, apart from the conversation. Each step is one row of 34 px, plus a line of 1 px. A row opens to show its `ToolCallCard` |
| `WorkSummary` | One closed line of counts: files read, files changed, commands and the run time. The line opens the `ProgressLog` |
| `InlineDiff` | Shows the removed and the added lines in their place. Quiet Accept and Reject buttons for each part, and one seal button to accept all. A quiet Undo puts an accepted or a rejected part back, with no dialog first |
| `ReviewPanel` | One review for each task. After the user accepts a change, no dialog asks again. A commit closes the open review |
| `TaskCard` | Shows the task, its `AgentState`, its age, the name of its agent as an option, its branch and the size of its diff, with a quiet button to open the `ReviewPanel` |
| `ProvenanceBadge` | Marks each text that an agent wrote: the sparkle icon, "Written by" and the agent name |

## A-2: Agent states

- The 4 states are working, waiting for input, error and done. The vocabulary of the library defines the 4 words.
- The state is always a word. A wash and a small square in the colour of the state are a second cue. [colour.md](../../../../docs/design/colour.md) gives the colours. In print, the square is ink and there is no wash (C-8).
- A spinner alone is not a state. While an agent works, a light band moves once across the words of each new step: see the motion of [component-rules.md](../../../../docs/design/component-rules.md).
- An error shows its icon and the word "Error". A row with an error has no wash.

## A-3: AI text

- Text that an agent wrote is muted ink, under a `ProvenanceBadge`.
- A `ProvenanceBadge` has a 1 px edge in the line colour, no fill and corners of 5 px. It is 23 px high, with 7 px from its edge to the content. The icon sits 5 px from the text, and all its text is muted.
- Only the words of the user have a ground: the card ground, at the end side of the chat. So the user can see at a glance which words are the user's own.
- A message of the user takes 80% of the chat column or less. L-3 of [component-rules.md](../../../../docs/design/component-rules.md) gives its padding and its corners.
- 2 messages of the same writer are 8 px apart. When the writer changes, the space is 21 px.

## A-4: Agent aura

The aura shows around the control that an agent works on. A control starts an action or takes a value: a button, a field, a list to choose from, a checkbox. The aura never goes around a part that shows data, such as a card, a table, a chart or a text. It starts when the agent starts and stops when the agent stops. The component `AgentAura` puts it around the control. The composer has it with no other part.

| Part | Rule |
|---|---|
| Place | Around the control. It has no space to a control with an edge (a fill, or a border on 4 sides), and 8 px to a control with no edge, such as a checkbox. In a field, the aura goes around the input only, not around the label and the help text. The help text is then 8 px under the input, not 5 px |
| No script | The aura keeps 8 px to each control but a button and a field, because only the script can read the edge |
| Colours | The seal at the start side and the working colour of the agent states (C-4 of [colour.md](../../../../docs/design/colour.md)) at the end side |
| Edge | A line of 2 px outside the control, at its full strength. It follows the corners of the control: its corner is the corner of the control and the space between them. A seal button has a gap of 2 px to the line. In the composer, the line takes the place of the edge of the composer |
| Pulse | A soft light in the 2 colours, outside the control only, with a blur of 21 px. It sits 8 px to the side of its colour and 2 px lower. The seal has 52% of its strength and the working colour has 78% |
| Motion | The light goes from 72% to 100% and back 2 times. The motion stops after 5 s. The edge does not move |
| Steady look | The edge and the light at 72% stay while the agent works |
| Start and stop | It fades in and out in 450 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Words | The words of the state are next to the control or in it, such as the help text of a field. A screen reader gets them from the `AgentAura` |
| Composer | The line "agent-2 is writing a reply" sits above the composer. It is muted, and the light band of the working text has the text colour. The line keeps its space when no agent works, so the composer does not move |
| Focus | The focus ring always shows. It is outside the aura, 3 px from its line. So the user can tell the focus from the aura |
| Reduced motion | The aura starts at once with its steady look. The light, the fade and the light band do not move |

The line has 3:1 or more at its weakest point (C-6 of [colour.md](../../../../docs/design/colour.md)), but the aura never carries the state alone. The words carry it. The aura does not show in print (C-8 of [colour.md](../../../../docs/design/colour.md)) or in forced colours.

## A-5: The look of each part

- The seal is for the one most important button, such as Apply in `ChangePreview` or "Accept all" in `InlineDiff`. It is not a state colour.
- A page shows one `InlineDiff` at a time, so the page keeps one seal button (C-3 of [colour.md](../../../../docs/design/colour.md)).
- A second button, such as Reject in `InlineDiff`, is a quiet button of [components.md](../../../../docs/design/components.md).
- Each button of the composer is a quiet button with an icon alone, also Send. Stop shows next to Send while an agent works, when the page can stop the agent. It never takes the place of Send.
- The composer has the height and the corners of a large control (L-3 of [component-rules.md](../../../../docs/design/component-rules.md)) and no fill, as a field. From its edge to the text there are 13 px, and 8 px to a button. Its parts are 8 px apart.
- The composer can have more buttons of the page, such as a microphone. They are after the text, before Stop and Send, 8 px apart. A button with an agent aura shows its full light. Open: the owner confirms the place (Q-9 of `specs/Composer.md`).
- At its text limit, the composer has 1 line under it that says so, 8 px from its edge, in the Small role and the muted colour. Open: the owner confirms the look (Q-10 of `specs/Composer.md`).
- The composer grows to 5 lines, then its text scrolls. Its buttons stay at the lower edge.
- `AgentLabel` uses the bot icon at 16 px, next to text of 16 px.
- `AgentLine` is one line in the Label role and the muted colour, at the top of a card of an agent. It has the bot icon at 16 px, the word for the role, the word of the state and the time, with a middle dot between 2 parts. It has no wash and no mark, so the seal button of the card stays the one strong mark. The error icon takes the place of the bot icon in an error.
- The `AgentLine` of a `ChangePreview` says that the agent waits for input until the user decides. Then it says done.
- `ProgressLog` has no fill and no border around it, so it stays quiet next to the conversation. Each row has a 1 px line in the line colour under it.
- A row of `ProgressLog` has the icon of its state, its title, its command and its time. In a row that is working or done, the word of the state is for a screen reader only. A row that waits for input or has an error shows its word next to the icon (A-2). The time sits at the end side. A long title ends with "…", and the open row shows the full title.
- `WorkSummary` is one muted line, and the whole line is the control. While its log is open, the line has the ink fill of K-1 in [components.md](../../../../docs/design/components.md). It starts with a chevron and the time. A middle dot divides the counts.
- A diff shows a removed line on the error wash and an added line on the done wash. A removed line has a line through its code. Each keeps its sign with no line through it, so the colour is not the only cue. A line with no change is muted.
- In `InlineDiff`, the file name is muted. The quiet buttons of a part sit in the line of its file name, above the diff. They are 5 px (`space.2`) apart. Under a 1 px line, the count of the reviewed parts sits at the start side and "Accept all" at the end side.
- Accept, Reject, "Accept all", Apply and the button of the `TaskCard` have a 16 px icon before the label.
- A `TaskCard` shows its state and its age in the first row, then its title, then its facts: the name of the agent, the branch and the size of its diff. Each fact has an icon and a line of its own.
- The name of the agent is optional. It has the bot icon at 16 px and the form of the other facts, in Geist. A long name wraps. With no name, the line is not there.
- `WorkSummary`, `ProgressLog`, `InlineDiff` and `TaskCard` use Fragment Mono for file names, branches, commands and code. All other text uses Geist.
- `ChangePreview`, `ReviewPanel` and `TaskCard` are cards: a padding of 21 px, a radius of 13 px, a fill and no border.

## A-6: The swatch of a colour value

A line of a diff that holds a colour value shows the colour next to the value. So the user compares 2 colours, not only 2 codes. This holds for a removed, an added and a same line.

| Part | Rule |
|---|---|
| Shape | A square of 13 px (`space.4`) with square corners (L-5 of [component-rules.md](../../../../docs/design/component-rules.md)) |
| Place | Before the value, 5 px (`space.2`) from it. A line break never comes between the 2 |
| Edge | 1 px in `color.muted`, inside the size. The swatch has a fill and an edge, an exception to L-4. So white on white and black on black stay visible: 3.67:1 or more on each ground of a line |
| Alpha | A colour with alpha lies over a check pattern of `color.page` and `color.track` |
| Line height | The swatch does not change it |
| Forced colours and print | The swatch keeps its colour. In forced colours, its edge has the text colour of the system |

- Open: the place and the shape of the swatch, Q-8 in [ChangePreview](../../../../specs/ChangePreview.md#questions-to-the-owner). Until the owner answers, it is a square before the value.
- The code stays as text. The swatch is a second cue: a screen reader does not read it, and copied text does not change.
- The values are hex with 3, 4, 6 or 8 digits, `rgb()`, `hsl()` and `oklch()`, also with alpha.
- No swatch is better than a wrong one. [ChangePreview](../../../../specs/ChangePreview.md#colour-values) tells which text is a colour value.
- The text of a line comes from an agent, so it is not trusted. The page draws only a value that the parser read and wrote again.

## M-1: Icons

| Part | Rule |
|---|---|
| Set | Fluent System Icons, regular. Package `@fluentui/svg-icons`, licence `MIT` |
| Drawing | Each line is a filled shape with round ends. Each size has its own drawing, so a thin line stays sharp |
| Colour | The colour of its text. A quiet button uses a muted icon. The `ModeSwitch` is an exception (K-1 of [components.md](../../../../docs/design/components.md)) |
| Label | An icon alone needs a text label for a screen reader |

| Size (px) | Use |
|---|---|
| 16 | In a control of 34 px, next to text of 16 px, with a gap of 8 px |
| 20 | Alone, in a large control of 55 px, or in a row of icons |

- Exception: an icon in a row of the `AppNav` is 20 px, also in a row of 34 px. The icons form a column that the eye scans.

## M-2: The 78 icon names

The name is the name in the package, at 20 px in the regular style. In the row of the search icon, the package uses the row name as the icon name. The project vocabulary does not allow that word as a code name, so the table does not repeat it.

The set has no 16 px drawing of share, terminal and panel bottom. At 16 px, share uses `share_16_regular`, terminal uses `window_dev_tools_16_regular` and panel bottom uses `layout_row_two_16_regular`. At 20 px, they use `share_ios_20_regular`, `window_console_20_regular` and `panel_bottom_20_regular`.

| Group | Icon: package name |
|---|---|
| Navigation and app | sidebar left: `panel_left` · back: `chevron_left` · forward: `chevron_right` · chat search: `chat_bubbles_question` · code: `code` · share: `share_ios` · list: `text_bullet_list_ltr` · palette: `color` · bot: `bot` · capabilities: `shapes` · message: `chat` · artifacts: `document_copy` · scheduled job: `clock_alarm` · search: the row name · pin: `pin` · filter: `filter` · home: `home` · add: `add` · cloud download: `cloud_arrow_down` · more: `more_horizontal` · plug: `plug_connected` · open menu: `chevron_down` · microphone: `mic` · send: `arrow_up` · settings: `settings` · layout: `board` · chats: `chat_multiple` · switch: `arrow_swap` · sidebar right: `panel_right` · panel bottom: `panel_bottom` · guide: `book_open` |
| States and feedback | check: `checkmark` · some chosen: `subtract` · close: `dismiss` · warning: `warning` · error: `error_circle` · info: `info` · help: `question_circle` · loading: `spinner_ios` · notification: `alert` |
| Actions | edit: `edit` · delete: `delete` · copy: `copy` · download: `arrow_download` · open outside: `open` · refresh: `arrow_clockwise` · run: `play` · stop: `stop` · undo: `arrow_undo` · link: `link` · show: `eye` · hide: `eye_off` · attach: `attach` · sort: `arrow_sort` · adjust: `options` · light mode: `weather_sunny` · dark mode: `weather_moon` |
| Objects and agents | terminal: `window_console` · file: `document` · folder: `folder` · user: `person` · lock: `lock_closed` · fingerprint: `fingerprint` · calendar: `calendar` · time: `clock` · branch: `branch` · database: `database` · chart: `data_bar_vertical` · sparkle: `sparkle` · tool: `wrench` · menu: `navigation` · globe: `globe` · text: `text_align_left` · parts of a total: `data_pie` · category: `tag` · structure: `organization` · tasks: `checkbox_checked` · history: `history` |

## M-3: Motion

| Motion | Rule | Token |
|---|---|---|
| Hover | The fill of a row or a button fades in and out | 150 ms, `cubic-bezier(.4, 0, .2, 1)` |
| New content | A new message, a dialog or a toast rises 10 px as it fades in. A dialog and a toast go at once | 200 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Menus and popovers | The menu grows from 92% and 6 px lower, with a small overshoot. It closes at once | 450 ms, `cubic-bezier(.34, 1.3, .64, 1)` |
| Working text | A light band moves once across the words of each new step. No spinner | 2 s, linear |
| A bar with no known end | The broken line of K-12 moves once to the end side. Open: Q-22 of `specs/ProgressBar.md` | 2 s, linear |
| Agent aura | See [agent-parts.md](../../../../docs/design/agent-parts.md) | 2 pulses that stop after 5 s, 450 ms fade |
| Scroll to a target | A link to a part of the same page scrolls the view smoothly | `scroll-behavior: smooth` |
| Page change | The new page replaces the old one at once, and it starts at its place at once | No transition |

- New content rises `distance.enter`. A menu grows from `scale.menu` and starts `distance.menu` lower.

## M-4: Scrollbar

- A thin thumb in the line colour, on a clear track: `scrollbar-width: thin`.
- With a pointer that can hover, it turns to the subtle ink while you point at the scroll area: light `#D5D4D0` to `#868583`, dark `#333333` to `#6D6D6D`.
- The space for it stays reserved: `scrollbar-gutter: stable`.

## M-5: Reduced motion

When the system asks for less motion, these rules apply:

- Transitions and animations stop.
- Smooth scroll becomes an instant jump.
- Working text stays still in ink, and the state word still shows "working". The working text of the composer stays muted (A-4 of [agent-parts.md](../../../../docs/design/agent-parts.md)).
- The agent aura stands still (A-4 of [agent-parts.md](../../../../docs/design/agent-parts.md)).
- The tokens set each duration to 0 s, the working band and the aura too, in one `prefers-reduced-motion` block.

## S-1: The app screen

| Part | Rule |
|---|---|
| Columns | The side column has the width of S-6, and the content takes the rest, with no gutter (L-2). The side column uses the side colour (C-1, C-2 of [colour.md](../../../../docs/design/colour.md)) over the full height of the page. A second side column is an option |
| Padding | The side column has 34 px above and below, and 13 px at its sides. The content has 34 px above, 55 px at its sides and 89 px below. Under a page title, it has 0 above, and 34 px on a phone |
| Navigation row | 34 px high, corners of 8 px and 3 px between rows. The padding is 8 px at the sides, not the 13 px of a control (L-3 of [component-rules.md](../../../../docs/design/component-rules.md)), and 3 px above and below. The icon (M-1 of [icons.md](../../../../docs/design/icons.md)) sits 8 px from the label. The text is muted. A long label wraps. A count sits at the end of the row in the Small role and the muted colour. Open: Q-17 of `specs/AppNav.md`. On hover, the row has the quiet fill and the text colour. The focus ring is inside the row, as the ring of a menu entry (L-4) |
| Current page in the navigation | The page colour as the fill, the text colour and weight 500 |
| App name | The Label role in the text colour, 24 px above the first row: 21 px and the 3 px between rows |
| Top bar | An option from 880 px: the side column laid flat, over the full width and on the side colour. It is 55 px high, with 55 px at its sides and 34 px between the app name, the navigation rows and the tools of the app. The rows are in 1 line with 3 px between them. The rows that do not fit are in the list of a quiet button, 13 px after the last row. The list has the card of a menu (K-4 of [components.md](../../../../docs/design/components.md)) and opens at once, as the list of the phone. The row of the current page always stays in the bar, and it ends with "…" when it is too long. With no such button, the rows scroll to the side. The bar stays at the top of the screen, and the side columns start under it |
| Bottom of the screen | Options of a `Frame`. A panel over the content column has 5 of 13 parts of the height of the screen, a line at its top and its own scroll. A `StatusBar` is under it, 35 px high over the full width. The side columns end above the bar. On a screen lower than 480 px, they are at the end of the page. Open: Q-31 of `specs/Frame.md` |
| Page title | The Display role of [type.md](../../../../docs/design/type.md): Geist 300 at 110 px, once on the screen |
| Space of the page title | 89 px above and below, 55 px at the sides and 13 px from the title to the lead. The actions of the page sit under it |
| Behind the title | An ink mesh with grain (S-2). It reaches the edges of the content and fades into the page, with no hard boundary |
| Lead | Geist 300 at 26 px in the muted colour, 672 px wide or less |
| `StatTiles` | One line of figures in Geist 300 at 42 px, between 2 lines in the line colour. The figures have no seal mark. The figures stay in one row while each tile keeps its least width of 144 px (`space.9`). On a narrower screen, they take 2 even columns |
| Rows | 55 px. 34 px for compact rows, such as a row of `ProgressLog` |
| Chat and change | 2 equal columns. The chat steers, and the change shows the work: a document, a diff or a result |
| Composer | Under the chat. The agent aura of [agent-parts.md](../../../../docs/design/agent-parts.md) shows around it while an agent works |

## S-2: The mesh

- The mesh is behind the page title of an app screen, and behind the landing area of a document site. Each other document, guide or settings page has no mesh.
- A landing area is the first area of a document site, before part 1. A site has 1 or none. Only there, the mesh can be tall: it goes on behind the content under the title. It is as high as the window.
- Print has no mesh (C-8 of [colour.md](../../../../docs/design/colour.md)).
- The mesh holds only the page title and the lead. So no seal sits on the mesh.
- A tall mesh also has content on it. That content has no seal button. A text under 24 px has the text colour, or it is in a card with its own fill. A link is in such a card, because its line is the seal.
- The mesh is 3 radial fields on the side colour. Each one is an ellipse that follows the box of the mesh. In print and in forced colours it does not show.

| Field | Colour | Strength | Centre | Clear at |
|---|---|---|---|---|
| Ink | The text colour | 10% | 18% and 30% | 55% |
| Soft ink | The text colour | 5% | 82% and 18% | 50% |
| Seal | The seal | 12% in light mode, 16% in dark mode | 72% and 42% | 50% |

- C-9 of [colour.md](../../../../docs/design/colour.md) gives the fields of the classic theme.
- The mesh is full down to 45% of its height. From there it fades to nothing at its end.
- The grain is grey noise over the fields: 50% strength in the blend mode overlay. On the top bar step (S-5), the mesh has no grain.
- With the grain, the title and the lead meet C-5 on each pixel behind them. A test measures it on the drawn page.
- On the mesh, small text uses the text colour, not the muted colour. [colour.md](../../../../docs/design/colour.md) gives the contrast.

## S-3: What the screen does not have

- No glass: no panel blurs the content behind it. The top bar of a phone is the one exception.
- The glass of the top bar has the side colour at 60%, a blur of 8 px (`space.3`) and a saturation of 160%. A line in the line colour is under it.
- Each text and icon on the glass has the text colour, not the muted colour. Then it has 4.5:1 or more on each content behind it: 5.85:1 on black in light mode and 4.53:1 on white in dark mode. Muted text has 1.53:1 at worst. The classic theme in dark mode is an exception of the owner: its text has 3.72:1 on white.
- The bar has its full colour, with no blur, while a part of it has the keyboard focus or an open list. It also has it with `prefers-reduced-transparency`, in forced colours and in a browser with no blur.
- No bento tiles: no grid of tiles in mixed sizes.
- No coloured rows: a row with an error shows its icon and its word.

## S-4: Modes

- Light and dark are equal. Each screen works in both modes.
- The app follows the system setting. The user can change it.
- The attribute `data-mode` on the root element sets the mode: `light`, `dark` or `print`. Without it, the app follows the system setting.
- Dark is the default mode. If the root has no `data-mode` and the system gives no setting, the dark values apply.
- Light and dark set the CSS property `color-scheme` to their own mode, so the parts that the browser draws follow the mode. Print sets `color-scheme` to `light`.
- When the page prints, the print values of C-8 apply, whatever `data-mode` says.
- A picture keeps its own tones in both modes.
- The `ModeSwitch` is a toggle with an icon alone. The icon shows the mode that a press gives: a sun in the dark mode, and a moon that opens to the right in the light mode. K-1 of [components.md](../../../../docs/design/components.md) has its look.
- The `ModeSwitch` has one label for a screen reader, such as "Dark mode". It is pressed in the dark mode.
- The one-letter shortcut of `ModeSwitch` works only while `ModeSwitch` has focus (WCAG 2.1.4).

## S-5: The screen on a phone

A screen changes to these rules at the top bar step: a `Frame` width of less than 880 px.

| Part | Rule at 390 px |
|---|---|
| Navigation | A top bar of 55 px, on the side colour. It has a button with an icon alone, the name of the page 13 px after it, and the optional tools at the end, 8 px apart. The name has the Label role and the text colour, and it ends with "…" when it is too long. A screen with the top bar of S-1 has this bar too. Its left column is then a second bar under it, which scrolls away with the page |
| Open navigation | The button opens the list under the bar, over the page, with rows of 55 px and 13 px at its sides and below. The padding, the gap and the corners of a row stay 8 px. The list scrolls by itself. It closes on Escape, on a press of a link, on a press outside and when the focus leaves the `AppNav` |
| Navigation at the bottom | An option: a bar of 55 px on the side colour, with a line at its top. It holds 5 pages or fewer, each with its icon above its name in the Small role. The current page has the text colour and the page colour as its fill. It is solid, with no glass. The `StatusBar` is at the end of the page. Open: Q-19 of `specs/AppNav.md` |
| Page title | The Title role: 42 px in weight 300. 34 px above and below, 21 px at the sides and 8 px from the title to the lead |
| Document title | The H1 of a document takes the size and the line height of H2: 42 px on 48 px |
| Lead | 16 px on 26 px in weight 400 |
| `StatTiles` | 2 even columns. Each tile has 13 px above and below, and 5 px from the name to the figure |
| Chat and change | The chat sits above the change |
| Rows | 55 px |

## S-6: The width of a side column

A side column has a width that does not grow with the screen, so a larger screen gives more space to the content. A `Frame` and a `DocLayout` use this rule.

- A side column is from 178 px to 377 px wide. The least width is `space.9` and `space.6`, 144 + 34. The largest width adds `space.9` and `space.7`, 144 + 55.
- The left column starts at 50% of that range, and the right column at 65%. The tokens `side.left` and `side.right` hold these numbers. A column that the user can change reads `side.now.left` or `side.now.right`, which start at the same numbers. So the left column starts at 277 px and the right column at 307 px. Then most items of a list fit on 1 line (K-11 of [components.md](../../../../docs/design/components.md)).
- A screen can let the user change these widths and collapse a column. This is an option of the app, `sideControls`, because it saves the choice in the browser of the user.

| Part of the option | Rule |
|---|---|
| Edge | A strip of 24 px over the full height of the screen, less the top bar of S-1, next to the side column. It shows a grip of 3 px by 34 px in the muted colour. On hover and with the focus, the grip has the text colour. The focus ring shows for the keyboard only, not after a press or a drag |
| Change of the width | The user drags the edge, uses the arrow keys, Home and End, or presses the edge with no drag. A press goes to the next of 3 widths: the least, the middle and the largest |
| Collapse | A button with an icon alone at the outer corner of each column (`panel_left` and `panel_right` of M-2 in [icons.md](../../../../docs/design/icons.md)). It is 8 px from the top or from the top bar of S-1, and 13 px from the side. It stays at its place when the column goes, above each part of the content. It has the ink fill of K-1 in [components.md](../../../../docs/design/components.md) while the column shows. The column has 55 px above its content, not 34 px, while its button shows |
| Saved choice | The width and the collapsed state of each column stay for the next visit. They are there before the first paint |
| No controls | The top bar step (S-5), print and a page with no script. The right column has no controls while it is under the content. With `rightOverlay` of the Frame, the right toggle shows at each width, also on the top bar step |
| Rail | An option for the left column, `leftRail`. A collapsed column stays 60 px wide, 34 px and 13 px at each side. It shows only the icons of the navigation. A count is a square mark of 5 px, and the current page has a line of 3 px at its start edge. Open: Q-29 of `specs/Frame.md` |
| Over the content | An option for the right column, `rightOverlay`. Under 1266 px, its button opens it over the content, with the side colour and a line of 1 px. It has no shadow and no scrim. Escape and a press outside close it. Open: Q-30 of `specs/Frame.md` |

- A change of the width and a collapse have no motion (M-3 of [component-rules.md](../../../../docs/design/component-rules.md)).
