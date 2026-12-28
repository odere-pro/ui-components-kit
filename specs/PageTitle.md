---
description: "The spec of the PageTitle: the one title of an app screen or of a landing area, in the Display role with its lead, over the ink mesh of S-2."
tags: [spec, component]
timestamp: 2026-12-22T12:32:00Z
---

# PageTitle

Bottom line: a PageTitle is the one title of an app screen, or of the landing area of a document site. It shows the title in the Display role and an optional lead, over the ink mesh that fades into the page.

## Purpose

- The PageTitle names the app screen (S-1, T-3). An app screen has one PageTitle, at the top of its content.
- The landing area of a document site has a PageTitle too (S-2, Q-10). It is the first area of the site, before part 1. There, `tallMesh` lets the mesh go on behind the content under the title. An app screen does not set `tallMesh`.
- Each other document, guide or settings page has no PageTitle, because it has no mesh (S-2). Its title is the H1 of a [Part](Part.md) or a [DocLayout](DocLayout.md).
- The title, the lead and the mesh are one component. The mesh has no other use in the library (S-2).
- The PageTitle is a native `header` element with one `h1` element.
- The lead is a [Lead](Lead.md). The PageTitle passes `lead` to it.
- The mesh is decoration. It has `aria-hidden="true"`, takes no pointer event and holds no text.
- The mesh is a style, not a picture file. The grain is an SVG filter in the markup. The browser loads no extra file for them.
- The PageTitle holds no button, because no seal sits on the mesh (S-2). The page puts its actions and its [Kicker](Kicker.md) under the PageTitle, in the content (Q-5).
- In print, there is no mesh (S-2, C-8). In forced colours, the mesh does not show either.
- The PageTitle writes no `style` attribute and no inline event handler.
- Keyboard: the PageTitle is not a control. The Tab key passes over it.
- Screen reader: it reads the title as a heading of level 1, then the lead.
- The PageTitle holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `header` | `root` | The block that holds the mesh and the text |
| mesh | `div` with `aria-hidden="true"` | `mesh` | The ink mesh behind the title and the lead |
| grain | `svg` with a `filter` | None | The grey noise over the fields of the mesh. It is in the mesh |
| title | `h1` | `title` | The name of the screen, from the prop `title` |
| lead | The [Lead](Lead.md) | The parts of that spec | The opening sentence of the screen, from the prop `lead` |

- The PageTitle has no slot. Each text comes from a prop.
- `partId` of core gives the id of the filter, so 2 PageTitles do not share a filter.
- The mesh is under the text in the paint order and first in the Document Object Model (DOM) order. The root is a stacking context, so the mesh does not go under the Frame.
- With `tallMesh`, the mesh is higher than the root and takes no space in the page. The Frame paints its content above the slot `header`, so the mesh covers no text and takes no press.
- A long title wraps, and a word that is too long breaks. At 110 px, the title has free space at its end of 2 times its letter spacing: a browser measures a broken line with the kerning of the whole word, so the line can be some pixels too wide. No text is cut (Web Content Accessibility Guidelines (WCAG) 1.4.10).
- The mesh reaches the edges of the content column, because the PageTitle is in the slot `header` of the [Frame](Frame.md) (Q-4).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The name of the screen |
| `lead` | `string` | No value | The opening sentence. With no value, no lead shows |
| `tallMesh` | `boolean` | `false` | The mesh is 1 window high and goes on behind the content. For a landing area only (Q-10, Q-11) |

- The PageTitle sends no event.
- Core refuses an empty `title` (`pageTitleProblems`).

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The screen is wider than the top bar step | The title in the Display role and the lead in the Lead role (T-2, S-1) |
| mobile screen | The Frame is on its top bar step, narrower than 880 px (Frame Q-2) | The title has the Title role: 42 px in weight 300. The lead is 16 px on 26 px in weight 400, in `color.text`. The padding is 34 px above and below and 21 px at the sides, and the gap is 8 px. The mesh has no grain (S-2, S-5, C-6, Q-9) |
| tall mesh | `tallMesh` is set | The mesh starts at the top of the PageTitle and is 100% of the height of the window. It is never lower than the PageTitle. It fades from 45% of its height (S-2, Q-11). In print and in forced colours, it does not show. The lead has `color.text` (Q-12) |
| print | The page prints | No mesh, and no padding above or at the sides. The text is ink on the paper (S-2, C-8) |
| forced colours | The browser forces its colours | No mesh. The text has the colours of the system (S-2) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-9 | The title. The lead on the mobile screen and on a tall mesh |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, T-2 | The lead, from the Lead spec |
| `color.side` | `--ui-color-side` | The side ground | C-1, C-2, S-2 | The base of the mesh |
| `color.mesh.ink` | `--ui-color-mesh-ink` | The text colour at 10%. In classic light, `#0D0D0D` at 10% | S-2, C-9 | The first field |
| `color.mesh.ink-soft` | `--ui-color-mesh-ink-soft` | The text colour at 5%. In classic light, `#0D0D0D` at 5% | S-2, C-9 | The second field |
| `color.mesh.seal` | `--ui-color-mesh-seal` | The seal at 12% in light mode and 16% in dark mode. 12% in both modes of classic | S-2, C-9 | The warm field |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The title |
| `type.display.*` | `--ui-type-display-*` | 110 px on 110 px, weight 300 | T-2, T-3 | The title |
| `type.title.*` | `--ui-type-title-*` | 42 px on 42 px, weight 300 | T-2, S-5 | The title on the mobile screen |
| `space.8`, `space.7` | `--ui-space-8`, `--ui-space-7` | 89 px and 55 px | S-1, L-1 | The padding above and below, and at the sides |
| `space.4` | `--ui-space-4` | 13 px | S-1 | The gap between the title and the lead |
| `space.6`, `space.5` | `--ui-space-6`, `--ui-space-5` | 34 px and 21 px | S-5 | The padding above and below, and at the sides, on the mobile screen |
| `space.3` | `--ui-space-3` | 8 px | S-5 | The gap on the mobile screen |
| No path | None | The centre and the end of each field, the start of the fade at 45%, the 50% of the grain | S-2 | The mesh. They are places, not values of a scale, so they are numbers in the style |

- `color.mesh-spot` is the contrast reference for text on the mesh. The PageTitle does not use it as a fill (C-6).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `header` and `h1`. The page has one `h1` (WCAG 1.3.1, 2.4.6). The mesh has `aria-hidden="true"`. No ARIA role |
| DS-2 | C-5 gives the pairs on the mesh spot: the title has 11.52:1 in light mode and 11.12:1 in dark mode, and the lead has 3.97:1 and 3.75:1. In classic, the title has 12.44:1 and 9.06:1, and the lead has 4.43:1 and 3.07:1 (C-9). The lead is 26 px, so it is large text. On the mobile screen it is 16 px, so it uses `color.text` (C-6). The grain changes each pixel, so a test in the fixture app reads the drawn pixels behind the text in the 4 themes. On a tall mesh, the lead uses `color.text` (Q-12) |
| DS-3 | The style uses only the variables of the section "Tokens". The places of S-2 are numbers in the style |
| DS-4 | The spec uses the terms PageTitle, mesh, grain, header, Frame, Lead, Kicker, slot, screen, seal and fixture |
| DS-5 | The PageTitle is not a control and has no focus ring |
| DS-6 | The PageTitle has no target size |
| DS-7 | The PageTitle has no transition and no animation. The mesh does not move |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ title: "Open orders", lead: "The agent counts the orders of each store and shows each change before it happens." }` | The title and the lead on the mesh |
| `noLead` | `{ title: "Open orders" }` | The title alone |
| `long` | `{ title: "The open orders of each store in the last four weeks", lead: "The agent counts the orders of each store, compares them with the week before and shows each change before it happens." }` | A title that wraps |
| `tallMesh` | As `default`, `tallMesh: true` | The mesh is 1 window high, and the lead has `color.text` |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `mobile` | As `default`, in a Frame of 390 px | The title at 42 px and the lead in `color.text` |
| `print` | As `default`, with `data-mode="print"` | No mesh |
| `word` | A `title` of one long word, at 320 px | The word breaks, and the page has no horizontal scroll |
| `wide` | As `default`, in a Frame of 880 px and of 1440 px, also in the classic theme | The mesh reaches the edges of the main slot |
| `landing` | As `default`, `tallMesh: true`, in the slot `header` of a Frame, with 3 Cards and a Part under it. At 390, 880 and 1440 px, in the 4 themes | The mesh behind the Cards. A test reads the drawn pixels: each text under 24 px has 4.5:1 or more, and each larger text has 3:1 or more. A press on a Link of a Card works (Q-10) |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. S-2 and S-1 ask for an ink mesh. No rule gave its fields | Owner answer, 2026-12-22: "accept recommended". The 3 fields of the design guide on the side ground. S-2 has them, and the strengths are the tokens `color.mesh.*` |
| Q-2 | Closed. S-1 asks for grain. The grain can change the contrast of the text under C-5 | Owner answer, 2026-12-22: "accept recommended". The grain of the design guide, after a contrast test on the drawn pixels. The test passes in the 4 themes. On the top bar step the guide draws no grain, so the mobile screen has none (S-2) |
| Q-3 | Closed. 2 rules gave 2 spaces above the page title. No rule gave the gap from the title to the lead | Owner answer, 2026-12-22: "accept recommended". 89 px above and below, 55 px at the sides and a gap of 13 px. S-1 has them, and L-1 changed its row |
| Q-4 | Closed. The mesh reaches the edges of the content, but the main slot of the [Frame](Frame.md) has a padding | Owner answer, 2026-12-22: "accept recommended". The Frame has a slot `header` above its padded content |
| Q-5 | Closed. The guide puts a seal button, a quiet button and a short label above the title on the mesh. S-2 lets the mesh hold only the title and the lead | Owner answer, 2026-12-22: "accept recommended". S-2 holds. The page puts its label and its actions under the PageTitle. So the mesh is not as high as in the guide |
| Q-6 | Closed. S-5 gives 42 px in weight 300 on a phone. The type roles had no such step | Owner answer, 2026-12-22: "accept recommended". A new role, Title (T-2), at the top bar step of the Frame: 880 px |
| Q-7 | Closed. With the recipe of the guide, the seal field of classic dark has 16%. The muted lead then has 2.94:1 on the mesh spot, under the 3:1 of large text | Owner answer, 2026-12-22: "accept recommended". C-9 has its own mesh values: the seal field has 12% in both modes, and the lead then has 3.07:1. On the drawn page the lead also passes with 16%, because no pixel behind it has the 2 fields at full strength |
| Q-8 | Closed. The mesh fades into the page (S-1). No rule gave the point where the fade starts | Owner answer, 2026-12-22: "accept recommended". The fade starts at 45% of the height and ends at 100% (S-2) |
| Q-9 | To confirm. No rule gave the padding, the gap and the grain of the PageTitle on a phone | Built as the design guide, to confirm: 34 px above and below, 21 px at the sides, a gap of 8 px and no grain (S-2, S-5) |
| Q-10 | Closed. The owner asked for a title "like a little landing page then sections" on a page with documents, and to "make the glowing area bigger" (2026-12-28). S-2 gave the mesh to an app screen only, and T-3 gave a document the H1 | Owner answer, 2026-12-28: "Landing areas only". The landing area of a document site has a PageTitle, with a tall mesh as an option. S-2 and T-3 have the exception. An app screen keeps the mesh of the title and the lead |
| Q-11 | Closed. The owner did not give the height of the tall mesh. On the site it was 1150 px, about 1 window | Owner answer, 2026-12-28: "Accept all". The height of the window, so it follows each screen (S-2) |
| Q-12 | Closed. On a tall mesh, the seal field goes down behind the lead. In classic dark, the muted lead then has 2.78:1 on the drawn pixels, under the 3:1 of large text | Owner answer, 2026-12-29: "OK". The lead on a tall mesh has `color.text`, as on the mobile screen (C-6). The option not taken is a tall mesh with no grain: the muted lead then has 3.46:1 |

## Text on the tall mesh

The site had small muted text on its tall mesh: 4.06:1 in dark mode and 4.42:1 in light mode at the lowest pixel. C-5 asks for 4.5:1. So the content on a tall mesh has these limits (S-2):

- A text under 24 px has `color.text`, or it is in a [Card](Card.md).
- A Link is in a Card, because its line has the seal colour.
- A seal button is not on the mesh.
- If part 1 starts on the mesh, it has no [Kicker](Kicker.md).

[Document page](../docs/patterns/document-page.md#a-landing-area) tells how to build a landing area.
