---
description: "The spec of the PartNav: a list of links to the parts of a long page, with a counter and the current part."
tags: [spec, component]
timestamp: 2026-12-21T18:40:17Z
---

# PartNav

Bottom line: a PartNav is a list of links to the parts of a long page. Each row has a counter and a Link, and the page marks the row of one part as `current`.

## Purpose

- The user jumps to a part of a long page. The counter tells the place of the part in the list.
- A page puts the PartNav in a slot of the Frame, for example in the navigation column (S-1).
- The PartNav is a `nav` element with an `aria-label` from the prop `label`. It holds an `ol` with one `li` for each part.
- Each row holds a counter and a Link with the variant `quiet` ([Link](Link.md)). The Link takes the `href` and the label of its item.
- The counter is the number of the place of the part in the list, from the order of the items. Q-2 asks if the page gives the number instead.
- The counter is a `span` with `aria-hidden="true"`. The `ol` already tells a screen reader the place of each row.
- `current` is a prop of an item. The page sets it. The PartNav has no behaviour, and no script changes `current`.
- The item with `current` true makes its Link `current`. The Link then sets `aria-current="page"`, and Q-2 of the Link gives its visible sign.
- A Link of a PartNav points to a part of the same page. Q-5 asks if `aria-current="page"` is the correct value for it.
- Keyboard: Tab moves the focus to each Link in order. Enter follows the Link. The counter takes no focus.
- The PartNav holds no fixed text. The label of the group and of each Link come from props.
- The PartNav writes no `style` attribute and no inline event handler.

## Anatomy

| Part | Definition |
|---|---|
| nav | The `nav` element with the name from `label`. See [Proposed terms](#proposed-terms) |
| list | The `ol` with one row for each part. See [Proposed terms](#proposed-terms) |
| row | One `li`: the counter and the Link. See [Proposed terms](#proposed-terms) |
| counter | The `span` with the number of the part. It is hidden from a screen reader |
| Link | The Link with the variant `quiet`. It holds the label and the state `current` |
| focus ring | The ring of a Link on `:focus-visible` |

- The PartNav has no slot. The rows come from the prop `items`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the `nav` for a screen reader |
| `items` | A list of `{ href: string, label: string, current?: boolean }`. Required | None | One entry for each part. At most one entry has `current` true. The page sets `current` |

- The prop names are proposals. When the contracts of the core package merge, the contract wins (see [the spec index](README.md#how-a-spec-is-made)).
- The PartNav has no `variant` prop. Its look is the `quiet` Link in a list.

## States

| State | When it applies |
|---|---|
| current | The page sets `current` true on the item of the part. Its Link is `current`. The look is Q-2 of the [Link](Link.md) and [SQ-2](README.md#questions-to-the-owner) |
| hover | The pointer is on a Link. The look is Q-1 of the Link |
| focus-visible | A Link has the keyboard focus. The focus ring shows (L-4) |
| mobile screen | The screen is 390 px wide. S-5 turns the navigation into a top bar of 55 px, and each row is 55 px. Where the list sits is Q-3 |

- The PartNav has no `disabled`, `invalid` or `loading` state.

## Tokens

The style reads only `--ui-*` variables. The Link tokens are in [Link](Link.md). The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.compact` | `--ui-size-row-compact` | 34 px | K-7, L-3 | The height of a row, only if Q-1 gives option A |
| `size.control.large` | `--ui-size-control-large` | 55 px | L-3, S-5 | The height of a row on the mobile screen. On a wider screen, only if Q-1 gives option B |
| `type.small` | `--ui-type-small` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The counter. Q-2 asks for its look |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The counter, only if Q-4 gives option B |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The counter, if Q-4 gives option A. The `quiet` Link takes its own colour: [SQ-2](README.md#questions-to-the-owner) |
| `space.3` | `--ui-space-3` | 8 px | L-3, L-1 | The gap from the counter to the Link in a row of 34 px. L-3 gives 1 step in of the control |
| `space.4` | `--ui-space-4` | 13 px | L-3, L-1 | The gap from the counter to the Link in a row of 55 px. L-3 gives 1 step in of the large control |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring of a Link |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |

- The PartNav sets no ground. The Frame owns the ground of the side column, `color.side` ([Frame](Frame.md)).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `nav` with a name holds an `ol` of native `a` elements. The `ol` gives the place of each row, so the counter is `aria-hidden`. The page sets `current`, and the PartNav has no behaviour. The `current` Link sets `aria-current="page"`, and its visible sign is not colour alone (Link Q-2). Q-5 asks if a link to a part of the same page keeps that value (WCAG 4.1.2). Tab and Enter come from the native element. The list wraps at 320 CSS px with no horizontal scroll |
| DS-2 | The Link takes its pairs from [Link](Link.md): `color.text` on the page 17.66:1 light and 16.44:1 dark, and on the surface 16.29:1 light and 15.12:1 dark (C-5). In dark mode, `color.text` on the side ground is 17.32:1 (C-5). The counter in `color.muted` on the page is 6.09:1 light and 5.54:1 dark (C-5). The focus ring on the page is 4.52:1 light and 5.02:1 dark, and on the surface 4.17:1 light and 4.62:1 dark (L-4, C-5). C-5 has no pair for the focus ring on `color.side`, and no pair for muted text on `color.side`. The DS-2 test must compute both pairs. Muted text on the side ground is also Q-4 |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens" and of the Link. It holds no raw colour, size or font value |
| DS-4 | The spec uses the terms PartNav, Toc, Frame, Link, `quiet`, `current`, label, slot, focus ring, hover, focus-visible and screen. The terms nav, list and row are proposals. See [Proposed terms](#proposed-terms). It uses no word of the do-not-use list |
| DS-5 | A Link shows the ring on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). The counter is not a control and shows no ring |
| DS-6 | Each row is 34 px high or more, so each Link meets the 24 by 24 px of WCAG 2.5.8 (Link Q-4). On the mobile screen S-5 gives rows of 55 px |
| DS-7 | The only motion is the hover fade of the Link, if Link Q-1 gives one. Reduced motion stops it (M-5). The change of `current` has no transition, because M-3 gives none |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label`: "Parts", `items`: 4 entries with `href` "#part-1" to "#part-4" and short labels | 4 rows with the counters 1 to 4. No row is `current` |
| `current` | As `default`, with `current` true on the second entry | The state `current` on one row |
| `long` | As `default`, with one label of 12 words | A label that wraps to a second line |
| `narrow` | As `current`, in a frame of 390 px | The mobile screen of S-5: rows of 55 px |

- Show each fixture on the page and on the surface, in the dark mode and the light mode. Also show it on the side ground in dark mode.
- A story shows `hover` and `focus-visible` with the fixture `current`.

## Questions to the owner

| ID | Question | Options from the rules |
|---|---|---|
| SQ-2 | What is the look of a Link, and of `current`? | See [README.md](README.md#questions-to-the-owner) |
| Q-1 | No rule gives the row height of a PartNav on a wide screen. S-5 gives 55 px on a phone | A: 34 px, the compact row of K-7 and the height of a control. B: 55 px, the list row of L-3, as on a phone |
| Q-2 | What does the counter show, and how does it look? | A: the place of the part, from the order of the items, in the Small role (T-2). B: a number that the page gives in each item. In both options, no rule gives the form, for example "1" or "01" |
| Q-3 | S-5 turns the navigation into a top bar of 55 px. No rule says where the list of parts goes | A: the list leaves the bar and sits at the start of the content, with rows of 55 px. B: the bar has a button that opens the list in a menu: a card with a soft shadow (K-4), opening in 450 ms (M-3). Option B needs a native `button` with a name from a prop, and `aria-expanded`. Esc closes the menu, and the focus goes back to the button. The opening is in DS-7, so reduced motion stops it (M-5) |
| Q-4 | C-5 has no pair for muted text on the side ground of dark mode (C-2). Can the counter sit in the side column? | A: the counter uses `color.text` on the side ground, 17.32:1. B: the counter uses `color.muted`. Compute the pair in code and add its row to C-5 with the skill `ds-design-rule` |
| Q-5 | The Link sets `aria-current="page"` for `current`. A Link of a PartNav points to a part of the same page, not to another page. Toc Q-1 asks the same for a section | A: keep `aria-current="page"`. B: `aria-current="true"` for a link in the same page |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| nav | anatomy | The `nav` element of a component. It has a name and holds a list of links |
| list | anatomy | The `ol` or `ul` element of a component, with one row for each item |
| row | anatomy | One `li` of a list. ProgressLog proposes the same term for the line of a step, so the owner picks one definition |
