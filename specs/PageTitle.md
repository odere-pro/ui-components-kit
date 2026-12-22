---
description: "The draft spec of the PageTitle: the one title of an app screen in the Display role with its lead, over the ink mesh of S-2."
tags: [spec, component]
timestamp: 2026-12-22T12:32:00Z
---

# PageTitle

Bottom line: a PageTitle is the one title of an app screen. It shows the title in the Display role and an optional lead, over the ink mesh that fades into the page.

## Purpose

- The PageTitle names the app screen (S-1, T-3). An app screen has one PageTitle, at the top of its content.
- A document, a guide or a settings page has no PageTitle, because it has no mesh (S-2). Its title is the H1 of a [Part](Part.md) or a [DocLayout](DocLayout.md).
- The title, the lead and the mesh are one component. The mesh holds only the title and the lead, so the mesh has no other use in the library (S-2).
- The PageTitle is a native `header` element with one `h1` element.
- The lead is a [Lead](Lead.md). The PageTitle passes `lead` to it.
- The mesh is decoration. It has `aria-hidden="true"`, takes no pointer event and holds no text.
- The mesh is a style, not a picture file. The browser loads no extra file for it.
- The PageTitle holds no button, because no seal sits on the mesh (S-2). [Q-5](#questions-to-the-owner) asks where the actions of the page go.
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
| title | `h1` | `title` | The name of the screen, from the prop `title` |
| lead | The [Lead](Lead.md) | The parts of that spec | The opening sentence of the screen, from the prop `lead` |

- The PageTitle has no slot. Each text comes from a prop.
- The mesh is under the text in the paint order and first in the Document Object Model (DOM) order.
- A long title wraps, and a word that is too long breaks. No text is cut (Web Content Accessibility Guidelines (WCAG) 1.4.10).
- The mesh reaches the edges of the content column. [Q-4](#questions-to-the-owner) asks how.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The name of the screen |
| `lead` | `string` | No value | The opening sentence. With no value, no lead shows |

- The PageTitle sends no event.
- Core refuses an empty `title` and an empty `lead`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | The screen is wider than the top bar step | The title in the Display role and the lead in the Lead role (T-2, S-1) |
| mobile screen | The Frame is on its top bar step, narrower than 880 px (Frame Q-2) | The title is 42 px in weight 300. The lead is 16 px on 26 px in weight 400, in `color.text`. The padding at the sides is 21 px, as the main slot of the Frame (S-5, C-6, L-1) |
| print | The page prints | No mesh. The text is ink on the paper (S-2, C-8) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title, and the ink fields of the mesh |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, T-2 | The lead, from the Lead spec |
| `color.side` | `--ui-color-side` | The side ground | C-1, C-2 | The base of the mesh (Q-1) |
| `color.seal` | `--ui-color-seal` | The seal | C-3, S-2 | The warm field of the mesh (Q-1) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The title |
| `type.display.*` | `--ui-type-display-*` | 110 px on 110 px, weight 300 | T-2, T-3 | The title |
| `space.4` | `--ui-space-4` | 13 px | L-1 | The gap between the title and the lead (Q-3) |
| `space.7`, `space.8` | `--ui-space-7`, `--ui-space-8` | 55 px and 89 px | S-1, L-1 | The padding at the sides, and above and below (Q-3) |
| `space.5` | `--ui-space-5` | 21 px | L-1 | The padding at the sides on the mobile screen (Frame Q-11) |
| No path: Q-1 | None | The strength and the place of each field | S-2 | The mesh |
| No path: Q-6 | None | 42 px on 42 px, weight 300 | S-5, T-3 | The title on the mobile screen |

- `color.mesh-spot` is the contrast reference for text on the mesh. The PageTitle does not use it as a fill (C-6).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `header` and `h1`. The page has one `h1` (WCAG 1.3.1, 2.4.6). The mesh has `aria-hidden="true"`. No ARIA role |
| DS-2 | The title on the mesh spot: 11.52 to 1 in light mode and 11.12 to 1 in dark mode. The lead on the mesh spot: 3.97 and 3.75 to 1, which passes as large text at 26 px (C-5, C-6). On the mobile screen the lead is 16 px, so it uses `color.text`. In the classic theme, the recipe of Q-1 changes the spot. See Q-7 |
| DS-3 | The style uses only the variables of the section "Tokens". The strength of the mesh needs new tokens (Q-1) |
| DS-4 | PageTitle and mesh are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | The PageTitle is not a control and has no focus ring |
| DS-6 | The PageTitle has no target size |
| DS-7 | The PageTitle has no transition and no animation. The mesh does not move |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ title: "Open orders", lead: "The agent counts the orders of each store and shows each change before it happens." }` | The title and the lead on the mesh |
| `noLead` | `{ title: "Open orders" }` | The title alone |
| `long` | `{ title: "The open orders of each store in the last four weeks", lead: "The agent counts the orders of each store, compares them with the week before and shows each change before it happens." }` | A title that wraps |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `mobile` | As `default`, in a Frame of 390 px | The title at 42 px and the lead in `color.text` |
| `print` | As `default`, with `data-mode="print"` | No mesh |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | S-2 and S-1 ask for an ink mesh. No rule gives its fields. The design guide draws 3 round fields on the side ground: text at 10% (centre at 18% and 30%, clear at 55%), text at 5% (82% and 18%, clear at 50%), and the seal at 12% in light mode or 16% in dark mode (72% and 42%, clear at 50%) | A: the fields of the guide. Their 2 strongest fields together give exactly the mesh spot of C-1 and C-2, so the contrast table of C-5 already holds. B: only the 2 ink fields, with no seal colour. Recommended: A. The values become component tokens |
| Q-2 | S-1 asks for grain. The guide draws it on the app screen only, at 50% strength in the blend mode overlay. The grain can change the contrast of the text under C-5 | A: grain as in the guide, after a contrast test on the rendered pixels. B: no grain in the first version. Recommended: A |
| Q-3 | The rules give 2 spaces above the page title: 144 px (`space.9`, L-1) and 34 px (the content padding of S-1). The guide has 89 px above and below, and 55 px at the sides. No rule gives the gap from the title to the lead. The guide has 21 px on the app screen and 13 px in its type sample | A: 89 px and 55 px, with a gap of 13 px, and L-1 changes its row. B: 144 px above, as L-1. C: 34 px above, as S-1. Recommended: A, with 13 px because the title and the lead belong together |
| Q-4 | The mesh reaches the edges of the content, but the main slot of the [Frame](Frame.md) has a padding. No rule tells how the mesh crosses it | A: the Frame gets a slot above its padded content for the PageTitle. B: the PageTitle has negative margins with the padding of the Frame. Recommended: A, because a component has no outer margin (L-3) |
| Q-5 | The guide puts a seal button, a quiet button and a short label above the title on the mesh. S-2 lets the mesh hold only the title and the lead | A: S-2 holds. The label goes away, and the page puts its actions under the PageTitle. B: S-2 changes, and the mesh can hold a label in `color.text` and quiet buttons. Recommended: A |
| Q-6 | S-5 gives 42 px in weight 300 on a phone. The type roles have no such step: H2 has weight 500, and Figure has the size and the weight for figures. S-5 names 390 px only, not the width of the change | A: use the values of `type.figure.*` (42 px on 42 px, weight 300) and change at the top bar step of the Frame, 880 px. B: a new type role for the title on a phone. Recommended: B at 880 px, because the letter spacing of Display differs from Figure |
| Q-7 | C-9 keeps the mesh spot of the default theme in the classic theme. With the recipe of Q-1, the classic spots are `#E0D5D1` and `#4E3E39`. The muted lead then has 2.94 to 1 in classic dark, under the 3 to 1 of large text | A: the lead on the mesh uses `color.text` in the classic theme. B: C-9 gets its own mesh values with less strength. Recommended: B, so the lead keeps one colour. The contrast test computes the pair |
| Q-8 | The mesh fades into the page (S-1). No rule gives the point where the fade starts. The guide starts at 45% of the height and ends at 100% | A: 45%, as in the guide. B: a fade over the full height. Recommended: A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| PageTitle | component | The one title of an app screen with its lead, over the ink mesh |
| mesh | anatomy | The soft ink pattern behind the title and the lead of a PageTitle (S-2) |
