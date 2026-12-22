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
| Padding | The side column has 34 px above and below, and 13 px at its sides. The content has 34 px above, 55 px at its sides and 89 px below |
| Page title | The Display role of [type.md](type.md): Geist 300 at 110 px, once on the screen |
| Behind the title | An ink mesh with grain. It fades into the page, with no hard boundary |
| Lead | Geist 300 at 26 px in the muted colour, 672 px wide or less |
| `StatTiles` | One line of figures in Geist 300 at 42 px, between 2 lines in the line colour. The figures have no seal mark. The figures stay in one row while each tile keeps its least width of 144 px (`space.9`). On a narrower screen, they take 2 even columns |
| Rows | 55 px. 34 px for compact rows, such as a row of `ProgressLog` |
| Chat and change | 2 equal columns. The chat steers, and the change shows the work: a document, a diff or a result |
| Composer | Under the chat. The agent aura of [agent-parts.md](agent-parts.md) shows around it while an agent works |

## The mesh (S-2)

- The mesh is behind the page title of an app screen only. A document, a guide or a settings page has no mesh.
- Print has no mesh (C-8 of [colour.md](colour.md)).
- The mesh holds only the page title and the lead. So no seal sits on the mesh.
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

| Part | Rule at 390 px |
|---|---|
| Navigation | A top bar of 55 px |
| Page title | 42 px in weight 300 |
| Document title | The H1 of a document takes the size and the line height of H2: 42 px on 48 px |
| Lead | 16 px on 26 px in weight 400 |
| `StatTiles` | 2 even columns. Each tile has 13 px above and below, and 5 px from the name to the figure |
| Chat and change | The chat sits above the change |
| Rows | 55 px |
