---
description: "The spec of the Toc: a list of links to the sections of one part, with the section in view marked as current."
tags: [spec, component]
timestamp: 2026-12-21T18:40:17Z
---

# Toc

Bottom line: a Toc is a list of links to the sections of one part. The behaviour `scrollspy` marks the section in view as `current`.

## Purpose

- The user jumps to a section of the part that they read, and sees which section is in view.
- A page puts the Toc in a slot of the Frame, for example the right slot. A PartNav lists the parts, and the Toc lists the sections of one part ([PartNav](PartNav.md)).
- The Toc is a `nav` element with an `aria-label` from the prop `label`. It holds a `ul` with one `li` for each section.
- Each row holds one Link with the variant `quiet` ([Link](Link.md)). The `href` of the Link is the `id` of the section, as a fragment.
- The behaviour `scrollspy` is in the core package. It gives the rule that finds the section in view.
- `scrollspy` writes `aria-current` on the Link of the section in view and removes it from the other Links. It writes no other attribute.
- The 3 libraries never render `aria-current` on a Link of a Toc. Only `scrollspy` writes it, after mount.
- The `current` look of a Link comes from the attribute `aria-current`. So a Link looks `current` only after `scrollspy` writes the attribute.
- The value of `aria-current` is Q-1. A section is not a page.
- Keyboard: Tab moves the focus to each Link in order. Enter moves the view to the section. The Toc adds no key handling.
- The Toc holds no fixed text. The label of the group and of each Link come from props.
- The Toc writes no `style` attribute and no inline event handler.
- Without the script, no Link is `current` and each Link still works.

## Anatomy

| Part | Definition |
|---|---|
| nav | The `nav` element with the name from `label`. See [Proposed terms](#proposed-terms) |
| list | The `ul` with one row for each section. See [Proposed terms](#proposed-terms) |
| row | One `li` with one Link. See [Proposed terms](#proposed-terms) |
| Link | The Link with the variant `quiet`. It holds the label and the state `current` |
| focus ring | The ring of a Link on `:focus-visible` |

- The Toc has no slot. The rows come from the prop `items`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `part` | `string`, required | None | The number of the part whose sections the Toc lists, such as "1" |
| `label` | `string`, required | None | The name of the `nav` for a screen reader |
| `items` | A list of `{ id: string, label: string }`. Required | None | One entry for each section. `id` is the `id` of the section. The `href` of the Link is `#` and the `id` |

- The props follow the contract of `packages/core`. The contract wins (see [the spec index](README.md#how-a-spec-is-made)).
- The Toc has no `current` prop, and it gives no `current` prop to a Link. The behaviour `scrollspy` writes `aria-current`.
- The Toc has no `variant` prop. Its look is the `quiet` Link in a list.

## States

| State | When it applies |
|---|---|
| current | The section is in view. The behaviour `scrollspy` writes `aria-current` on its Link. The look is Q-2 of the [Link](Link.md) and [SQ-2](README.md#questions-to-the-owner) |
| hover | The pointer is on a Link. The look is Q-1 of the Link |
| focus-visible | A Link has the keyboard focus. The focus ring shows (L-4) |
| mobile screen | The screen is 390 px wide. S-5 gives rows of 55 px and has no rule for a Toc. Where the list sits is Q-3 |

- The Toc has no `disabled`, `invalid` or `loading` state.

## Tokens

The style reads only `--ui-*` variables. The Link tokens are in [Link](Link.md). The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.compact` | `--ui-size-row-compact` | 34 px | K-7, L-3 | The height of a row, only if Q-4 gives option A |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The height of a row on the mobile screen. On a wider screen, only if Q-4 gives option B |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring of a Link |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |
| No path | None | No rule | [Q-3](#questions-to-the-owner) | The space between a Toc and the content on the mobile screen |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `nav` with a name holds a `ul` of native `a` elements. Tab and Enter come from the native element. Only `scrollspy` writes `aria-current`, after mount. The `current` Link needs a visible sign that is not colour alone (Link Q-2). The attribute value of `aria-current` is Q-1. A Toc with no script still works. The list wraps at 320 CSS px with no horizontal scroll |
| DS-2 | The Link takes its pairs from [Link](Link.md): `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, and on `color.surface` 16.29:1 light and 15.12:1 dark. `color.muted` on `color.page` 6.09:1 light and 5.54:1 dark, and on `color.surface` 5.62:1 light and 5.10:1 dark (C-5). `color.focus` on `color.page` is 4.52:1 light and 5.02:1 dark (L-4, C-5). `color.focus` on `color.surface` is 4.17:1 light and 4.62:1 dark (C-5). The Toc adds no colour of its own |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens" and of the Link. It holds no raw colour, size or font value. The space on the mobile screen has no path yet: Q-3 |
| DS-4 | The spec uses the terms Toc, PartNav, Frame, Link, `quiet`, `current`, `scrollspy`, label, slot, focus ring, hover, focus-visible and screen. The terms nav, list and row are proposals. See [Proposed terms](#proposed-terms). It uses no word of the do-not-use list |
| DS-5 | A Link shows the ring on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). The ring is an outline, so the rows do not move |
| DS-6 | Each row is 34 px high or more, so each Link meets the 24 by 24 px of WCAG 2.5.8 (Link Q-4). On the mobile screen S-5 gives rows of 55 px |
| DS-7 | The only motion is the hover fade of the Link, if Link Q-1 gives one. Reduced motion stops it (M-5). The change of `current` has no transition, because M-3 gives none. A move to a section scrolls smoothly: M-3 gives `scroll-behavior: smooth` for a scroll to a target. Reduced motion turns the smooth scroll into an instant jump (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `part`: "1", `label`: "On this part", `items`: `{ id: "install", label: "Install" }`, `{ id: "first-steps", label: "First steps" }` | 2 rows. No row is `current` |
| `long` | `part`: "1", `label`: "All the sections of this part", `items`: 12 entries from `{ id: "long-section-1", label: "Section 1 with a long title that wraps" }` to `long-section-12` | Many rows, with labels that wrap to a second line |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `current` | As `default`. After mount, the story calls `setAttribute` on the `a` element of the second Link to write `aria-current`. `scrollspy` uses the same DOM step. The value follows Q-1 | The state `current` on one row |
| `narrow` | As `current`, in a frame of 390 px | The mobile screen of S-5: rows of 55 px |

- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- A story shows `hover` and `focus-visible` with the case `current`.
- A test scrolls each section into view and checks that one Link is `current`.

## Questions to the owner

| ID | Question | Options from the rules |
|---|---|---|
| SQ-2 | What is the look of a Link, and of `current`? | See [README.md](README.md#questions-to-the-owner) |
| Q-1 | The Link sets `aria-current="page"` for `current`. A section of the same page is not another page | A: the Toc keeps `aria-current="page"` from the Link. B: the behaviour `scrollspy` sets `aria-current="true"` for a section. The Link needs a new prop for the value |
| Q-2 | No rule says if the behaviour `scrollspy` also marks a section when the user follows a Link | A: it marks the section in view only. B: it marks the section of the last Link that the user followed, until the user scrolls |
| Q-3 | S-5 gives no rule for a Toc at 390 px. A side column does not fit on a phone | A: the Toc sits at the start of the part, above its first section, with rows of 55 px. B: the Toc sits in the top bar of 55 px, in a menu: a card with a soft shadow (K-4), opening in 450 ms (M-3) |
| Q-4 | No rule gives the row height of a Toc on a wide screen. S-5 gives 55 px on a phone | A: 34 px, the compact row of K-7 and the height of a control. B: 55 px, the list row of L-3, as on a phone |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| nav | anatomy | The `nav` element of a component. It has a name and holds a list of links |
| list | anatomy | The `ol` or `ul` element of a component, with one row for each item |
| row | anatomy | One `li` of a list. ProgressLog proposes the same term for the line of a step, so the owner picks one definition |
