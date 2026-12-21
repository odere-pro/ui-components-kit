---
description: "The spec of the Link component: a link with a default look or a quiet look, a mark for the current page and a safe external mode."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Link

Bottom line: a Link takes the user to another page or to a place on the page, with the `default` look in a line of text or the `quiet` look in a list of links.

## Purpose

- A Link takes the user to the address of its `href`.
- Use the variant `default` for a Link in a line of text.
- Use the variant `quiet` for a list of links, for example in a PartNav or a Toc.
- The Link is a native `a` element with the `href` and the text of `label`.
- When `current` is true, the Link sets `aria-current="page"`. A screen reader then says that the link points to the current page. The Link stays in the tab order.
- When `external` is true, the Link sets `target="_blank"` and `rel="noopener"`. The address opens in a new tab.
- When `external` is true, the Link adds a text such as "(opens in a new tab)" after the label, in a VisuallyHidden component ([VisuallyHidden](VisuallyHidden.md)). A screen reader reads it as part of the link name. The text does not show. The import source has no prop for this text: see Q-7.
- Keyboard: Tab moves the focus to the Link. Enter follows the link. The Link adds no key handling of its own.
- The Link has no `disabled` state. A Link with no address is not a Link: use text.
- The Link writes no `style` attribute and no inline event handler.

## Anatomy

| Part | Definition |
|---|---|
| label | The visible text of the Link, from the prop `label` |
| underline | The line under the label. Proposed term, see "Proposed terms". Its look is [SQ-2](README.md#questions-to-the-owner) |
| VisuallyHidden | The new tab text for a screen reader, such as "(opens in a new tab)". Only when `external` is true |
| icon | The icon "open outside" after the label. Proposed term. It shows only if the owner picks it in Q-3 |
| focus ring | The ring on `:focus-visible` |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `href` | `string`, required | None | The address that the Link points to |
| `label` | `string`, required | None | The visible text of the Link |
| `variant` | `default` or `quiet` | `default` | The named look of the Link |
| `current` | `boolean` | `false` | The Link points to the page that the user reads. It sets `aria-current="page"` |
| `external` | `boolean` | `false` | The Link leaves the site. It opens a new tab with `target="_blank"` and `rel="noopener"` |

- No prop has a new name. Each import source name is a term of the vocabulary or an HTML attribute.

## States

| State | When it applies |
|---|---|
| hover | The pointer is on the Link. Its look is Q-1 |
| focus-visible | The Link has the keyboard focus. The focus ring shows (L-4) |
| current | The Link points to the page that the user reads. `aria-current="page"` is set. Its visible sign is Q-2 |
| external | The Link leaves the site. It opens a new tab and has the VisuallyHidden text. A visible icon is Q-3 |

## Tokens

The component style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | A colour of the label. Which variant uses it is [SQ-2](README.md#questions-to-the-owner) |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | A colour of the label. Which variant uses it is [SQ-2](README.md#questions-to-the-owner) |
| `color.control` | `--ui-color-control` | Light `#868583`, dark `#6D6D6D` | L-4 | The underline in option A of [SQ-2](README.md#questions-to-the-owner). Not for text |
| `color.accent` | `--ui-color-accent` | Light `#BD4D00`, dark `#D96629` | C-3 | The underline in option B of [SQ-2](README.md#questions-to-the-owner). Never the label: the library has no seal text (C-3) |
| `color.link` | `--ui-color-link` | No rule | [SQ-2](README.md#questions-to-the-owner) | The colour of a Link, if the owner gives one |
| `color.strong` | `--ui-color-strong` | Light `#0D0D0D`, dark `#F5F5F5` | L-4 | The mark of `current` in option B of Q-2, and the hover underline in option B of Q-1 |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4 | The focus ring |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The distance from the edge of the Link to the focus ring |
| `type.body` | `--ui-type-body` | 16 px, line height 26 px, weight 400, letter spacing 0 | T-2 | The Link takes the type role of its text. In body text this is Body. The Link style does not set it |
| `type.h4` | `--ui-type-h4` | 16 px, line height 26 px, weight 500, letter spacing 0 | T-2 | The `current` label in option A of Q-2 |
| `motion.hover` | `--ui-motion-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3 | The fade of the hover change, if Q-1 gives one |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon "open outside", if Q-3 gives it |
| `space.3` | `--ui-space-3` | 8 px | M-1, L-1 | The gap from the label to the icon, if Q-3 gives it |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The underline thickness in option A of Q-5 |
| `space.1` | `--ui-space-1` | 3 px | L-1 | The underline offset in option A of Q-5 |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The Link is a native `a` element with an `href`. It adds `aria-current="page"` for `current`, and VisuallyHidden text for `external`. The new tab text tells a screen reader that a new tab opens. Tab moves the focus to it, and Enter follows it. In a line of text, colour is never the only sign of a Link (WCAG 1.4.1): the Link needs its underline there. If the `quiet` look has no underline, use it only in a list of links. The `current` state needs a visible sign that is not colour only (Q-2) |
| DS-2 | Test each pair in both modes. Label: `color.text` on `color.bg` 17.66:1 light, 16.44:1 dark, and on `color.surface` 16.29:1 light, 15.12:1 dark (C-5). Label: `color.muted` on `color.bg` 6.09:1 light, 5.54:1 dark, and on `color.surface` 5.62:1 light, 5.10:1 dark (C-5). Underline, non-text 3:1: `color.control` on the page 3.35:1 light, 3.46:1 dark (L-4), or `color.accent` on `color.bg` 4.52:1 light, 5.02:1 dark, and on `color.surface` 4.17:1 light, 4.62:1 dark (C-5). Focus ring: `color.focus` on the page 4.52:1 light, 5.02:1 dark (L-4) |
| DS-3 | The style uses only the `--ui-*` variables of the table "Tokens". It sets no font and no size of its own: it takes the type of its text |
| DS-4 | The spec uses the terms Link, PartNav, Toc, VisuallyHidden, label, focus ring, `default`, `quiet`, `current`, `external`, `hover` and `focus-visible`. The words "underline" and "icon" as part names are proposals, see "Proposed terms" |
| DS-5 | On `:focus-visible` the Link shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline (L-4). The corner of the ring is Q-6 |
| DS-6 | A Link in a line of text is an inline target. WCAG 2.5.8 makes an exception for it, so it has no minimum size. A Link alone, for example in a PartNav or a Toc, needs a target of 24 by 24 px or more (WCAG 2.5.8, [accessibility principles](../docs/design/principles/accessibility.md)). No rule gives the height of a Link alone: Q-4 |
| DS-7 | When the system asks for less motion, the hover fade of `motion.hover` stops, and the change shows at once (M-5) |

## Fixtures

| Fixture | Props | Use |
|---|---|---|
| `default` | `{ href: "#part-1", label: "Read the part" }` | The `default` variant with no state |
| `quiet` | `{ href: "#part-1", label: "Part 1", variant: "quiet" }` | The `quiet` variant with no state |
| `current` | `{ href: "#part-2", label: "Part 2", variant: "quiet", current: true }` | The state `current` in a list of links |
| `external` | `{ href: "https://example.org/", label: "Example site", external: true }` | The state `external`: a new tab and the VisuallyHidden text |
| `long` | `{ href: "#part-1", label: "Read the full part about each step of the check and the result of each step" }` | A label that wraps to a second line |

- The stories show `hover` and `focus-visible` with the fixtures `default` and `quiet`.
- A story puts the fixture `default` in a line of body text, to show the inline target of DS-6.

## Questions to the owner

The colour and the underline of each variant are [SQ-2](README.md#questions-to-the-owner).

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the hover look of a Link. M-3 gives the hover fade for a fill, and a Link has no fill | A: the label changes from `color.muted` to `color.text` (C-1, C-2), with the 150 ms fade of M-3. B: the underline changes to the strong edge of L-4, with the same fade. C: no change of look on hover |
| Q-2 | No rule gives the visible sign of `current`. DS-1 does not allow colour as the only sign | A: the H4 role of T-2: the size of Body with weight 500, and `color.text`. B: a line in the strong edge of L-4 at the start of the Link. C: one seal mark of C-3 next to the Link |
| Q-3 | Does an icon also show `external`? The VisuallyHidden text is always there | A: no icon. B: the icon "open outside" `open` (M-2) after the label, 16 px (M-1), 8 px gap (M-1), in the colour of the text (M-1), hidden from a screen reader. C: option B only for a Link alone, not in a line of text |
| Q-4 | No rule gives the target height of a Link alone. DS-6 needs 24 px or more. The Small role gives 21 px (T-2), which is too small | A: the line height of Body, 26 px (T-2), with the Link as a block. B: the height of a control, 34 px (L-3). C: the height of a large control or list row, 55 px (L-3) |
| Q-5 | No rule gives the thickness and the offset of the underline | A: 1 px thick, the border width of L-4, and 3 px below the text, `space.1` of L-1. B: no token: the browser draws the line from the font |
| Q-6 | No rule gives the corner of the focus ring around a Link. L-5 does not list a Link | A: square, as the items that L-5 keeps square. B: 5 px, the corner of a small control (L-5) |
| Q-7 | The import source has no prop for the new tab text, and a component holds no fixed text of its own | A: add a prop for the text, required when `external` is true. B: a fixed English text in the component |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| underline | anatomy | The line under the label of a Link |
| icon | anatomy | A drawing of the icon set of M-1, in a control or alone |
