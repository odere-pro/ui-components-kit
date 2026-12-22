---
description: "The screens of the library: the app screen with its page title over the ink mesh, the figures, the chat and the change, the two modes and the screen on a phone."
tags: [design, screens, layout]
timestamp: 2026-12-21T12:21:30Z
---

# Screens

Bottom line: an app screen has the navigation in 3 of 13 parts and the content in 10. One page title in Geist 300 sits over a soft ink mesh, and the chat and the change sit in 2 equal columns. Both modes are first-class, and the app follows the system.

## The app screen (S-1)

| Part | Rule |
|---|---|
| Columns | The navigation takes 3 of 13 parts, and the content takes 10, with no gutter (L-2 of [layout.md](layout.md)). The side column uses the side colour (C-1, C-2 of [colour.md](colour.md)) over the full height of the page. A second side column is an option |
| Padding | The side column has 34 px above and below, and 13 px at its sides. The content has 34 px above, 55 px at its sides and 89 px below. Under a page title, it has 0 above, and 34 px on a phone |
| Navigation row | 34 px high, corners of 8 px and 3 px between rows. The padding is 8 px at the sides, not the 13 px of a control (L-3 of [layout.md](layout.md)), and 3 px above and below. The icon (M-1 of [icons-and-motion.md](icons-and-motion.md)) sits 8 px from the label. The text is muted. A long label wraps. On hover, the row has the quiet fill and the text colour. The focus ring is inside the row, as the ring of a menu entry (L-4) |
| Current page in the navigation | The page colour as the fill, the text colour and weight 500 |
| App name | The Label role in the text colour, 24 px above the first row: 21 px and the 3 px between rows |
| Page title | The Display role of [type.md](type.md): Geist 300 at 110 px, once on the screen |
| Space of the page title | 89 px above and below, 55 px at the sides and 13 px from the title to the lead. The actions of the page sit under it |
| Behind the title | An ink mesh with grain (S-2). It reaches the edges of the content and fades into the page, with no hard boundary |
| Lead | Geist 300 at 26 px in the muted colour, 672 px wide or less |
| `StatTiles` | One line of figures in Geist 300 at 42 px, between 2 lines in the line colour. The figures have no seal mark. The figures stay in one row while each tile keeps its least width of 144 px (`space.9`). On a narrower screen, they take 2 even columns |
| Rows | 55 px. 34 px for compact rows, such as a row of `ProgressLog` |
| Chat and change | 2 equal columns. The chat steers, and the change shows the work: a document, a diff or a result |
| Composer | Under the chat. The agent aura of [agent-parts.md](agent-parts.md) shows around it while an agent works |

## The mesh (S-2)

- The mesh is behind the page title of an app screen only. A document, a guide or a settings page has no mesh.
- Print has no mesh (C-8 of [colour.md](colour.md)).
- The mesh holds only the page title and the lead. So no seal sits on the mesh.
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

## What the screen does not have (S-3)

- No glass: no panel blurs the content behind it.
- No bento tiles: no grid of tiles in mixed sizes.
- No coloured rows: a row with an error shows its icon and its word.

## Modes (S-4)

- Light and dark are equal. Each screen works in both modes.
- The app follows the system setting. The user can change it.
- The attribute `data-mode` on the root element sets the mode: `light`, `dark` or `print`. Without it, the app follows the system setting.
- Dark is the default mode. If the root has no `data-mode` and the system gives no setting, the dark values apply.
- Light and dark set the CSS property `color-scheme` to their own mode, so the parts that the browser draws follow the mode. Print sets `color-scheme` to `light`.
- When the page prints, the print values of [colour.md](colour.md) (C-8) apply, whatever `data-mode` says.
- A picture keeps its own tones in both modes.
- The one-letter shortcut of `ModeSwitch` works only while `ModeSwitch` has focus (WCAG 2.1.4).

## The screen on a phone (S-5)

A screen changes to these rules at the top bar step: a `Frame` width of less than 880 px.

| Part | Rule at 390 px |
|---|---|
| Navigation | A top bar of 55 px, on the side colour. It has a button with an icon alone, the name of the page 13 px after it, and 1 optional control at the end. The name has the Label role and the text colour, and it ends with "…" when it is too long |
| Open navigation | The button opens the list under the bar, over the page, with rows of 55 px and 13 px at its sides and below. The padding, the gap and the corners of a row stay 8 px. The list scrolls by itself. It closes on Escape, on a press of a link, on a press outside and when the focus leaves the `AppNav` |
| Page title | The Title role: 42 px in weight 300. 34 px above and below, 21 px at the sides and 8 px from the title to the lead |
| Document title | The H1 of a document takes the size and the line height of H2: 42 px on 48 px |
| Lead | 16 px on 26 px in weight 400 |
| `StatTiles` | 2 even columns. Each tile has 13 px above and below, and 5 px from the name to the figure |
| Chat and change | The chat sits above the change |
| Rows | 55 px |
