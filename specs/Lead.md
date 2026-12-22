---
description: "The spec of the Lead: the opening sentence of a part, in the Lead type role and the muted colour."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Lead

Bottom line: the Lead shows the opening sentence of a part, under its heading, in the Lead type role and the muted text colour.

## Purpose

- The Lead tells the reader the point of a part in one sentence.
- The Part layout uses it: a Kicker, a heading, then the Lead.
- An app screen uses it under the Display title, over the mesh (T-3, S-1).
- The Lead renders one `p` element with the value of the prop `text`. It adds no other element.
- The Lead writes no `style` attribute and no inline event handler.
- The text wraps. The Lead does not cut the text and adds no ellipsis.
- The Lead is not a control. It takes no keyboard focus and has no keyboard use.
- A screen reader reads the Lead as a plain paragraph, in reading order after the heading. The Lead adds no ARIA attribute.
- The Lead is not a heading. Do not use it to replace a heading level.

## Anatomy

| Part | Definition |
|---|---|
| `p` element | The one element of the Lead. It holds the value of the prop `text` |

- The Lead has no slot. The text comes from the prop `text` only, as in the import source.

## Props

| Prop | Values | Type | Default | Definition |
|---|---|---|---|---|
| `text` | `string`: one sentence of plain text | `string` | None. The prop is required | The opening sentence of the part |
| `onMesh` | `true`, `false` | `boolean` | `false` | The Lead sits on the mesh. On a phone, its text then has the text colour (Q-4) |

- The prop names break no term of the vocabulary.

## States

The Lead is not a control, so it has no `hover`, `focus-visible` or `disabled` state.

| State | When it applies | Look and rule |
|---|---|---|
| wide screen | The [Frame](Frame.md) has 880 px or more, or the Lead is not in a Frame | The Lead role of T-2: 26 px on 42 px, weight 300 |
| mobile screen | The Frame has less than 880 px | S-5: 16 px on 26 px, weight 400 (Q-2) |

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path: `color.muted` becomes `--ui-color-muted`. When the token package merges, its semantic names win.

| Token path | `--ui-*` variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted | The colour of the text. C-1 and C-2 name the lead as a use of muted |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-6, S-2 | The colour of the text on the mesh on a phone (Q-4) |
| `type.lead.*` | `--ui-type-lead-*` | Size 26 px, line height 42 px, weight 300, letter spacing 0 | T-2: Lead, T-3, S-1 | The type role of the text |
| `type.body.*` | `--ui-type-body-*` | Size 16 px, line height 26 px, weight 400, letter spacing 0 | S-5, T-2: Body | The type role of the text on a phone (Q-2) |
| `font.sans` | `--ui-font-sans` | Geist, variable, weights 100 to 900 | T-1 | The font of the text |
| `width.measure` | `--ui-width-measure` | 672 px or less | L-2, S-1 | The largest width of the Lead |

- The token package gives the 4 parts of the type role as `type.lead.*`, and the CSS variables `--ui-type-lead-*`.
- The global style gives greyscale smoothing to all text, the Lead included (T-2).
- The gap above the Lead is 21 px, `space.5` (L-1: "a heading sits 21 px above its text"). The Part layout sets it. On an app screen, the [PageTitle](PageTitle.md) sets 13 px, and 8 px on a phone (S-1, S-5). The Lead has no outer margin (Q-1).
- The width of 880 px is the top bar step of the Frame. It is a number in the style, because a container query cannot read a variable (Frame Q-12).
- The Lead sits on the page, the surface and the mesh, not in the side column (Q-3).
- The Lead sets its own largest width with `width.measure`. A Lead in a narrower parent takes the width of the parent.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native element is `p`. The Lead adds no ARIA attribute and no role. It is not focusable. A screen reader reads it as a paragraph after the heading. The text reflows at 320 CSS px with no horizontal scroll, because it wraps inside `width.measure` |
| DS-2 | The pairs are `color.muted` on `color.page`, on `color.surface` and on the mesh, where `color.mesh-spot` is the contrast reference. Light: muted on page 6.09:1, muted on surface 5.62:1, lead on the darkest spot of the mesh 3.97:1. Dark: muted on page 5.54:1, muted on surface 5.10:1, lead on the brightest spot of the mesh 3.75:1 (C-5). The page and the surface pairs pass 4.5:1 for text. The mesh pairs pass only as large text, 3:1. The Lead is 26 px on a wide screen, so it is large text, 24 px or more (C-6). On a phone it is 16 px, so on the mesh it has `color.text`: 11.52:1 light and 11.12:1 dark (Q-4). In the classic theme, the lead on the mesh spot has 4.43:1 light and 3.07:1 dark (C-9). C-5 has no pair for muted on the side ground in either mode: see Q-3 |
| DS-3 | The style reads only `--ui-color-muted`, `--ui-color-text`, the `--ui-type-lead-*` and `--ui-type-body-*` variables, `--ui-font-sans` and `--ui-width-measure`. It holds no raw colour, size or font value |
| DS-4 | The spec uses only approved terms. The fixture names keep the names of the import source, so a story has the same id in each library |
| DS-5 | Not a control. The Lead takes no focus, so it shows no focus ring |
| DS-6 | Not a control. The Lead has no target, so it has no target size |
| DS-7 | The Lead has no transition and no animation. Reduced motion changes nothing (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `text`: "One sentence that tells the reader what the part shows." | One line of text |
| `long` | `text`: "One long sentence that tells the reader what the part shows, why the part is important, and what the reader can do after each section of the part." | The text wraps on more than one line inside `width.measure` |
| `onMesh` | `text` as `default`, `onMesh: true` | The Lead of an app screen |

- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- Show the fixture `onMesh` under a Display title on the mesh, in both modes (S-1, C-5).
- The case `phone` is not a fixture of the core contract. It shows `default` and `onMesh` in a Frame of 390 px.

## Questions to the owner

| ID | Question | Options from the rules |
|---|---|---|
| Q-1 | L-1 gives 21 px between a heading and its text. No rule says if the Lead or the layout around it sets this gap | A: the Part layout and the app screen set the gap with `space.5`. The Lead has no outer margin, as in the import source. B: the Lead sets a top margin of `space.5` itself. Answered A, 2026-12-22: the layout sets the gap |
| Q-2 | To confirm. T-3 and S-5 give the Display title 42 px on a phone. No rule gives the size of the Lead on a phone | A: the Lead keeps the Lead role of T-2, 26 px, on a phone. It stays large text and passes on the mesh (C-6). B: the Lead uses the Body role of T-2, 16 px, on a phone. Then on the mesh it uses `color.text`, because small text on the mesh uses the text colour (C-6, S-2). Built as the design guide, to confirm: 16 px on 26 px in weight 400 on a phone (S-5) |
| Q-3 | C-5 has no pair for muted text on the side ground (C-1 and C-2 each give a side colour). Can a Lead sit in the side column? | A: no. The Lead sits only on the page, the surface and the mesh. B: yes. Compute the pair in code and add its row to C-5 with the skill `ds-design-rule`. Answered A, 2026-12-22: no |
| Q-4 | Closed. On a phone, the Lead is small text. The design guide keeps the muted colour on the mesh, which is 3.97:1 light and 3.75:1 dark at the worst spot | C-6 gives it: small text on the mesh has the text colour. The page sets `onMesh`, because the Lead cannot read its ground |
