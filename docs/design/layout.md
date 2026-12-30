---
description: "The layout of the library: Fibonacci spacing, the 13-column grid, the app screen with its page title over the ink mesh, and the screen on a phone."
tags: [design, layout, screens]
timestamp: 2026-12-21T10:16:34Z
---

# Layout

Bottom line: the golden ratio sets the layout of a page. Spacing uses Fibonacci steps, and the grid has 13 columns. The side columns of a screen have their own width, and the content takes the rest. One page title in Geist 300 sits over a soft ink mesh, and the chat and the change sit in 2 equal columns.

This file holds the space between blocks, the grid and the screens. The padding, the borders and the corners of a component are in [component-rules.md](component-rules.md).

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

- On a page, a label sits 8 px above its heading, and a heading sits 21 px above its text. S-1 and S-5 give the space under the page title of an app screen. In a card or a dialog, K-6 and K-8 of [components.md](components.md) give the space.
- In a Markdown text, the space above a heading is 89 px for the levels 1 and 2, 55 px for level 3 and 34 px for a smaller heading.

## Grid (L-2)

- The grid has 13 columns, a gutter of 21 px and a page margin of 55 px.
- A side column of a screen does not use the 13 columns. S-6 gives its width, and the content takes the rest. No gutter is between them, because the side colour divides them.
- The chat and the change use 2 equal columns.
- A side text and its content can use 5 and 8 columns, because 8 ÷ 5 = 1.6. The chat does not use this split.
- A line of body text takes the full width of its content, as a table does. A page can limit it to 672 px, about 65 characters: it sets `--ui-width-text` to `var(--ui-width-measure)` on that content. A line over 80 characters is harder to read, so the limit is the better choice for a page that is only long text.
- A lead, the text of a dialog and a toast keep the limit of 672 px (`width.measure`). An empty state has 5 of 8 parts of it.
- A chart has a width to height ratio of 1.618 to 1.

## The app screen (S-1)

| Part | Rule |
|---|---|
| Columns | The side column has the width of S-6, and the content takes the rest, with no gutter (L-2). The side column uses the side colour (C-1, C-2 of [colour.md](colour.md)) over the full height of the page. A second side column is an option |
| Padding | The side column has 34 px above and below, and 13 px at its sides. The content has 34 px above, 55 px at its sides and 89 px below. Under a page title, it has 0 above, and 34 px on a phone |
| Navigation row | 34 px high, corners of 8 px and 3 px between rows. The padding is 8 px at the sides, not the 13 px of a control (L-3 of [component-rules.md](component-rules.md)), and 3 px above and below. The icon (M-1 of [icons.md](icons.md)) sits 8 px from the label. The text is muted. A long label wraps. A count sits at the end of the row in the Small role and the muted colour. Open: Q-17 of `specs/AppNav.md`. On hover, the row has the quiet fill and the text colour. The focus ring is inside the row, as the ring of a menu entry (L-4) |
| Current page in the navigation | The page colour as the fill, the text colour and weight 500 |
| App name | The Label role in the text colour, 24 px above the first row: 21 px and the 3 px between rows |
| Top bar | An option from 880 px: the side column laid flat, over the full width and on the side colour. It is 55 px high, with 55 px at its sides and 34 px between the app name, the navigation rows and the tools of the app. The rows are in 1 line with 3 px between them. The rows that do not fit are in the list of a quiet button, 13 px after the last row. The list has the card of a menu (K-4 of [components.md](components.md)) and opens at once, as the list of the phone. The row of the current page always stays in the bar, and it ends with "…" when it is too long. With no such button, the rows scroll to the side. The bar stays at the top of the screen, and the side columns start under it |
| Bottom of the screen | Options of a `Frame`. A panel over the content column has 5 of 13 parts of the height of the screen, a line at its top and its own scroll. A `StatusBar` is under it, 35 px high over the full width. The side columns end above the bar. On a screen lower than 480 px, they are at the end of the page. Open: Q-31 of `specs/Frame.md` |
| Page title | The Display role of [type.md](type.md): Geist 300 at 110 px, once on the screen |
| Space of the page title | 89 px above and below, 55 px at the sides and 13 px from the title to the lead. The actions of the page sit under it |
| Behind the title | An ink mesh with grain (S-2). It reaches the edges of the content and fades into the page, with no hard boundary |
| Lead | Geist 300 at 26 px in the muted colour, 672 px wide or less |
| `StatTiles` | One line of figures in Geist 300 at 42 px, between 2 lines in the line colour. The figures have no seal mark. The figures stay in one row while each tile keeps its least width of 144 px (`space.9`). On a narrower screen, they take 2 even columns |
| Rows | 55 px. 34 px for compact rows, such as a row of `ProgressLog` |
| Chat and change | 2 equal columns. The chat steers, and the change shows the work: a document, a diff or a result |
| Composer | Under the chat. The agent aura of [agent-parts.md](agent-parts.md) shows around it while an agent works |

## The mesh (S-2)

- The mesh is behind the page title of an app screen, and behind the landing area of a document site. Each other document, guide or settings page has no mesh.
- A landing area is the first area of a document site, before part 1. A site has 1 or none. Only there, the mesh can be tall: it goes on behind the content under the title. It is as high as the window.
- Print has no mesh (C-8 of [colour.md](colour.md)).
- The mesh holds only the page title and the lead. So no seal sits on the mesh.
- A tall mesh also has content on it. That content has no seal button. A text under 24 px has the text colour, or it is in a card with its own fill. A link is in such a card, because its line is the seal.
- The mesh is 3 radial fields on the side colour. Each one is an ellipse that follows the box of the mesh. In print and in forced colours it does not show.

| Field | Colour | Strength | Centre | Clear at |
|---|---|---|---|---|
| Ink | The text colour | 10% | 18% and 30% | 55% |
| Soft ink | The text colour | 5% | 82% and 18% | 50% |
| Seal | The seal | 12% in light mode, 16% in dark mode | 72% and 42% | 50% |

- C-9 of [colour.md](colour.md) gives the fields of the classic theme.
- The mesh is full down to 45% of its height. From there it fades to nothing at its end.
- The grain is grey noise over the fields: 50% strength in the blend mode overlay. On the top bar step (S-5), the mesh has no grain.
- With the grain, the title and the lead meet C-5 on each pixel behind them. A test measures it on the drawn page.
- On the mesh, small text uses the text colour, not the muted colour. [colour.md](colour.md) gives the contrast.

## The width of a side column (S-6)

A side column has a width that does not grow with the screen, so a larger screen gives more space to the content. A `Frame` and a `DocLayout` use this rule.

- A side column is from 178 px to 377 px wide. The least width is `space.9` and `space.6`, 144 + 34. The largest width adds `space.9` and `space.7`, 144 + 55.
- The left column starts at 50% of that range, and the right column at 65%. The tokens `side.left` and `side.right` hold these numbers. A column that the user can change reads `side.now.left` or `side.now.right`, which start at the same numbers. So the left column starts at 277 px and the right column at 307 px. Then most items of a list fit on 1 line (K-11 of [components.md](components.md)).
- A screen can let the user change these widths and collapse a column. This is an option of the app, `sideControls`, because it saves the choice in the browser of the user.

| Part of the option | Rule |
|---|---|
| Edge | A strip of 24 px over the full height of the screen, less the top bar of S-1, next to the side column. It shows a grip of 3 px by 34 px in the muted colour. On hover and with the focus, the grip has the text colour. The focus ring shows for the keyboard only, not after a press or a drag |
| Change of the width | The user drags the edge, uses the arrow keys, Home and End, or presses the edge with no drag. A press goes to the next of 3 widths: the least, the middle and the largest |
| Collapse | A button with an icon alone at the outer corner of each column (`panel_left` and `panel_right` of M-2 in [icons.md](icons.md)). It is 8 px from the top or from the top bar of S-1, and 13 px from the side. It stays at its place when the column goes, above each part of the content. It has the ink fill of K-1 in [components.md](components.md) while the column shows. The column has 55 px above its content, not 34 px, while its button shows |
| Saved choice | The width and the collapsed state of each column stay for the next visit. They are there before the first paint |
| No controls | The top bar step (S-5), print and a page with no script. The right column has no controls while it is under the content. With `rightOverlay` of the Frame, the right toggle shows at each width, also on the top bar step |
| Rail | An option for the left column, `leftRail`. A collapsed column stays 60 px wide, 34 px and 13 px at each side. It shows only the icons of the navigation. A count is a square mark of 5 px, and the current page has a line of 3 px at its start edge. Open: Q-29 of `specs/Frame.md` |
| Over the content | An option for the right column, `rightOverlay`. Under 1266 px, its button opens it over the content, with the side colour and a line of 1 px. It has no shadow and no scrim. Escape and a press outside close it. Open: Q-30 of `specs/Frame.md` |

- A change of the width and a collapse have no motion (M-3 of [component-rules.md](component-rules.md)).

## What the screen does not have (S-3)

- No glass: no panel blurs the content behind it. The top bar of a phone is the one exception.
- The glass of the top bar has the side colour at 60%, a blur of 8 px (`space.3`) and a saturation of 160%. A line in the line colour is under it.
- Each text and icon on the glass has the text colour, not the muted colour. Then it has 4.5:1 or more on each content behind it: 5.85:1 on black in light mode and 4.53:1 on white in dark mode. Muted text has 1.53:1 at worst. The classic theme in dark mode is an exception of the owner: its text has 3.72:1 on white.
- The bar has its full colour, with no blur, while a part of it has the keyboard focus or an open list. It also has it with `prefers-reduced-transparency`, in forced colours and in a browser with no blur.
- No bento tiles: no grid of tiles in mixed sizes.
- No coloured rows: a row with an error shows its icon and its word.

## The screen on a phone (S-5)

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
