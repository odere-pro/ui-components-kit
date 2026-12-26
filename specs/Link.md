---
description: "The spec of the Link component: a link with one look, a mark for the current page and a safe external mode."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Link

Bottom line: a Link takes the user to another page or to a place on the page, in a line of text or in a list of links.

## Purpose

- A Link takes the user to the address of its `href`.
- The slot `labelContent` shows in place of the text of `label`, for a label with code or strong text. `label` then holds the same words as one plain text. The slot holds no control. It has one form in each library. Astro: the named slot. Svelte: the snippet. React: the prop, a React node.
- The Link has one look, in a line of text and in a list of links, for example in a Toc. The variant `quiet` went (Q-8).
- Exception: a Link of the [PartNav](PartNav.md) has the Label role, the muted colour and no underline (K-11). The Link of the current part has the text colour and no line at its start. The style of the PartNav sets it.
- The Link is a native `a` element with the `href` and the text of `label`.
- The label has the text colour, and the underline has the seal colour (K-11).
- When `current` is true, the Link sets `aria-current="page"`. A screen reader then says that the link points to the current page. The Link stays in the tab order.
- In a Toc or a PartNav, the behaviour `scrollspy` writes `aria-current="location"` on the Link of the part or section in view. The Link gives the same `current` look to `page` and `location`. A Link of a PartNav does not have that look.
- When `external` is true, the Link sets `target="_blank"` and `rel="noopener"`. The address opens in a new tab.
- When `external` is true, the Link adds the text of the prop `externalHint` after the label, for example "(opens in a new tab)". The text is the output of a VisuallyHidden component ([VisuallyHidden](VisuallyHidden.md)), inside the `a` element, after the label. The text starts with one space, so no visible space follows the icon. A screen reader reads it as part of the link name. The text does not show.
- The VisuallyHidden output and the space before it render only when `external` is true and `externalHint` is not empty. Else the Link renders neither of them. With `external` false, the Link ignores `externalHint`.
- The Link holds no fixed text of its own. Each text comes from a prop.
- The Link has no `rel` prop. With `external` false, it writes no `rel` and no `target`.
- Keyboard: Tab moves the focus to the Link. Enter follows the link. The Link adds no key handling of its own.
- The Link has no `disabled` state. A Link with no address is not a Link: use text.
- The Link writes no `style` attribute and no inline event handler.

## Anatomy

| Part | Definition |
|---|---|
| label | The visible text of the Link, from the prop `label` |
| label content | An optional slot `labelContent` that shows in place of the text of `label` |
| underline | The line under the label, in the seal colour (K-11). Proposed term, see "Proposed terms" |
| VisuallyHidden | The new tab text for a screen reader, from the prop `externalHint`. Only when `external` is true |
| icon | The icon `open` (M-2) after the label of an external Link: 16 px, 8 px from the label, in the text colour, with `aria-hidden="true"` (Q-3). Proposed term |
| focus ring | The ring on `:focus-visible` |

- The DOM order is the label, the icon, then the VisuallyHidden output. Its text starts with one space (Q-3).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `href` | `string`, required | None | The address that the Link points to |
| `label` | `string`, required | None | The visible text of the Link |
| `current` | `boolean` | `false` | The Link points to the page that the user reads. It sets `aria-current="page"` |
| `external` | `boolean` | `false` | The Link leaves the site. It opens a new tab with `target="_blank"` and `rel="noopener"` |
| `externalHint` | `string`. Give it when `external` is true | No value | The text that a screen reader reads after the label of an external Link, for example "(opens in a new tab)". With no value, the Link still opens a new tab, and a screen reader does not say so (Q-7) |

- The import source has no prop for the new tab text. This spec adds `externalHint`, because a component holds no fixed text (see [the spec index](README.md#how-a-spec-is-made)). The vocabulary has the term (Q-7).
- The other props keep their import source names. Each is a term of the vocabulary or an HTML attribute.

## States

| State | When it applies |
|---|---|
| hover | The pointer is on the Link. The underline fades to `color.strong` in 150 ms. (Q-1) |
| focus-visible | The Link has the keyboard focus. The focus ring shows (L-4) |
| current | The Link points to the page that the user reads. `aria-current="page"` is set. A 1 px line in `color.strong` shows at the start of the Link, 8 px from the text. The weight does not change (Q-2). A Link of a PartNav has no line (PartNav Q-6). The line stays straight when the Link has the focus: only the focus ring has corners of 5 px (L-5) |
| external | The Link leaves the site. It opens a new tab, shows the `open` icon and has the VisuallyHidden text (Q-3) |

- A word that is longer than the line breaks (`overflow-wrap: break-word`), so the page reflows at 320 CSS px with no horizontal scroll (WCAG 1.4.10).

## Tokens

The component style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | K-11, C-1, C-2 | The label |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | K-11, C-3 | The underline. Never the label: the library has no seal text (C-3) |
| `color.strong` | `--ui-color-strong` | Light `#0D0D0D`, dark `#F5F5F5` | L-4 | The hover underline (Q-1) and the line of `current` (Q-2) |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4 | The focus ring |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The distance from the edge of the Link to the focus ring |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400, letter spacing 0 | T-2 | The Link takes the type role of its text. In body text this is Body. The style reads the Body line height and size only for its block padding (DS-6) |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3 | The fade of the hover underline (Q-1) |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon `open`. No token yet (SQ-6): the icon carries its own size |
| `space.3` | `--ui-space-3` | 8 px | M-1, L-1 | The gap from the label to the icon, and from the line of `current` to the text (Q-2) |
| `radius.small` | `--ui-radius-small` | 5 px, continuous corner | L-5 | The corner of the focus ring (Q-6) |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The underline thickness (Q-5) |
| `space.1` | `--ui-space-1` | 3 px | L-1 | The underline offset (Q-5) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The Link is a native `a` element with an `href`. It adds `aria-current="page"` for `current`, and the VisuallyHidden text of `externalHint` for `external`. That text tells a screen reader that a new tab opens. Tab moves the focus to it, and Enter follows it. In a line of text, colour is never the only sign of a Link (WCAG 1.4.1): the Link has its underline there (K-11). The `current` state needs a visible sign that is not colour only (Q-2) |
| DS-2 | Test each pair in both modes. Label: `color.text` on `color.page` 17.66:1 light, 16.44:1 dark, and on `color.surface` 16.29:1 light, 15.12:1 dark (C-5). Underline, non-text 3:1: `color.seal` on `color.page` 4.52:1 light, 5.02:1 dark, and on `color.surface` 4.17:1 light, 4.62:1 dark (C-5). Focus ring: `color.focus` on `color.page` 4.52:1 light, 5.02:1 dark, and on `color.surface` 4.17:1 light, 4.62:1 dark (L-4, C-5) |
| DS-3 | The style uses only the `--ui-*` variables of the table "Tokens". It sets no font and no font size of its own: it takes the type of its text. The block padding reads `type.body.*` (DS-6) |
| DS-4 | The spec uses the terms Link, PartNav, Toc, VisuallyHidden, label, focus ring, `current`, `external`, `hover` and `focus-visible`. The words "underline" and "icon" as part names are proposals, see "Proposed terms". The vocabulary has `externalHint` |
| DS-5 | On `:focus-visible` the Link shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline (L-4). The ring has the 5 px corner of `radius.small` (Q-6) |
| DS-6 | A Link in a line of text is an inline target. WCAG 2.5.8 makes an exception for it, so it has no minimum size. A Link alone, for example in a PartNav or a Toc, needs a target of 24 by 24 px or more (WCAG 2.5.8, [accessibility principles](../docs/design/principles/accessibility.md)). K-11 gives the target height: the line height of the text role, never under 24 px. The Link stays inline and has a block padding of (Body line height − Body size) / 2, 5 px, so its box is about 29 px in Body and 25 px in Small (Q-4) |
| DS-7 | When the system asks for less motion, the hover fade of `duration.hover` stops, and the change shows at once (M-5) |

## Fixtures

| Fixture | Props | Use |
|---|---|---|
| `default` | `{ href: "#part-1", label: "Read the part" }` | A Link with no state |
| `current` | `{ href: "#part-2", label: "Part 2", current: true }` | The state `current` in a list of links |
| `external` | `{ href: "https://example.org/", label: "Example site", external: true, externalHint: "(opens in a new tab)" }` | The state `external`: a new tab and the VisuallyHidden text |
| `long` | `{ href: "#part-1", label: "Read the full part about each step of the order and the result of each step" }` | A label that wraps to a second line |

- The stories show `hover` and `focus-visible` with the fixture `default`.
- A story puts the fixture `default` in a line of body text, to show the inline target of DS-6.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-2 | What is the look of a Link? | Answered B, 2026-12-21: rule K-11. The text colour and an underline in the seal. The underline is a mark, so C-3 holds. See [SQ-2](README.md#questions-to-the-owner) |
| Q-1 | No rule gives the hover look of a Link. M-3 gives the hover fade for a fill, and a Link has no fill | A: dropped with K-11, 2026-12-21. It changed the label from muted to text, but the label always has the text colour. B: the underline changes to the strong edge of L-4, with the 150 ms fade of M-3. C: no change of look on hover. Answered B, 2026-12-22: the underline fades to `color.strong` in 150 ms |
| Q-2 | No rule gives the visible sign of `current`. DS-1 does not allow colour as the only sign | A: the H4 role of T-2: the size of Body with weight 500, and `color.text`. B: a line in the strong edge of L-4 at the start of the Link. C: one seal mark of C-3 next to the Link. Answered B, 2026-12-22, later sheet (LK-2): a 1 px line in the strong edge at the start of the Link, 8 px (`space.3`) from the text |
| Q-3 | Does an icon also show `external`? The VisuallyHidden text is always there | A: no icon. B: the icon "open outside" `open` (M-2) after the label, 16 px (M-1), 8 px gap (M-1), in the colour of the text (M-1), hidden from a screen reader. C: option B only for a Link alone, not in a line of text. Answered B, 2026-12-22: the `open` icon after the label |
| Q-4 | No rule gives the target height of a Link alone. DS-6 needs 24 px or more. The Small role gives 21 px (T-2), which is too small | A: the line height of Body, 26 px (T-2), with the Link as a block. B: the height of a control, 34 px (L-3). C: the height of a large control or list row, 55 px (L-3). Answered 2026-12-22, later sheet (LK-4): the target height is the line height of the text role, never under 24 px. The Link stays inline |
| Q-5 | No rule gives the thickness and the offset of the underline | A: 1 px thick, the border width of L-4, and 3 px below the text, `space.1` of L-1. B: no token: the browser draws the line from the font. Answered A, 2026-12-22: 1 px thick, 3 px below the text |
| Q-6 | No rule gives the corner of the focus ring around a Link. L-5 does not list a Link | A: square, as the items that L-5 keeps square. B: 5 px, the corner of a small control (L-5). Answered B, 2026-12-22, later sheet (LK-6): 5 px, the corner of a small control |
| Q-7 | The import source has no prop for the new tab text, and a component holds no fixed text of its own | Option A, a prop required when `external` is true, follows from the rule of [the spec index](README.md#how-a-spec-is-made), 2026-12-21. Open for the name of the prop only. A: `externalHint`, with a new vocabulary term. B: another name that the owner gives. Answered A, 2026-12-22, later sheet (NM-2): `externalHint`. The final pick of the owner keeps it. The vocabulary has the term |
| Q-8 | K-11 gives one look for a link. No rule says how the variant `quiet` differs from `default` | A: the text colour with no underline, only in a list of links. B: the same look as `default`, with the underline in the seal. Answered B, 2026-12-22, later sheet (LK-7): the same look as `default`, so the variant `quiet` goes |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| underline | anatomy | The line under the label of a Link |
| icon | anatomy | A drawing of the icon set of M-1, in a control or alone |
