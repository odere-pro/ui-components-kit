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
- Each row holds one Link ([Link](Link.md)), with its one look. The `href` of the Link is the `id` of the section, as a fragment.
- With `items[].number`, the label starts with that number and 1 space, such as "1.1 Install" (Q-5). It is the number of the title of the Section ([Section](Section.md) Q-5).
- In a side slot of a [Frame](Frame.md) of 880 px or more, a label stays on 1 line. A longer label ends with "…" (Q-6). Under 880 px, the label wraps, because the list is then in the flow of the page.
- The Link has the full label in `title`, so a pointer shows it. A screen reader reads the full label, because only the style cuts it. A user of the keyboard or a touch screen finds the full text as the title of the section.
- The "…" is on the Link itself, not on the row. `overflow: hidden` on the row cuts the focus ring of the Link (L-4).
- The `nav` has the attribute `data-toc` with the value of `part`. The behaviour `scrollspy` hides a Toc whose part is not in view.
- The behaviour `scrollspy` is in the core package. It gives the rule that finds the section in view. The script of each library calls `scrollspy.bindPageScrollspy(window)`, which binds a page once. The behaviour reads the page again at each update. A new Part, section or Toc on the page starts an update, also when the page keeps its height.
- `scrollspy` writes `aria-current="location"` on the Link of the section in view and removes it from the other Links (Q-1). It marks the section in view only (Q-2).
- After a jump, the target is at the top of the view. `scrollspy` marks that section, also when it is short and the next section is in view too. A jump is a press on a link to an `id`, a step in the history of the browser, or an address with a fragment that opens the page. While the page scrolls to the target, `scrollspy` marks the sections on the way.
- Near the end of the page, a target cannot go to the top of the view. `scrollspy` marks it when the page cannot scroll nearer.
- The next scroll of the user takes over: `scrollspy` marks the section in view again.
- At the end of the page, `scrollspy` marks the last part and its last section, also when they are short. A page with 1 px or less to scroll has no end: the start rule applies.
- `scrollspy` also writes the `id` of the section in view into the address of the page, as a fragment. With no section in view, it writes the `id` of the part. After a jump, it writes the `id` of the target. It replaces the address and adds no entry to the history of the browser. It keeps the `history.state` of the page router, so Back still works.
- At the top of the page, `scrollspy` removes a fragment that it wrote. It keeps a fragment that it did not write.
- The 3 libraries never render `aria-current` on a Link of a Toc. Only `scrollspy` writes it, after mount.
- The `current` look of a Link comes from the attribute `aria-current`. So a Link looks `current` only after `scrollspy` writes the attribute.
- Keyboard: Tab moves the focus to each Link in order. Enter moves the view to the section. The Toc adds no key handling.
- The Toc holds no fixed text. The label of the group and of each Link come from props.
- The Toc writes no `style` attribute and no inline event handler.
- Without the script, no Link is `current` and each Link still works.

## Anatomy

| Part | Definition |
|---|---|
| nav | The `nav` element with the name from `label`. See [Proposed terms](#proposed-terms) |
| list | The `ul` with `role="list"` and one row for each section. See [Proposed terms](#proposed-terms) |
| row | One `li` with one Link. See [Proposed terms](#proposed-terms) |
| Link | The Link. It holds the label and the state `current` |
| focus ring | The ring of a Link on `:focus-visible` |

- The `ul` has `role="list"`, so Safari keeps the list role when the list style is `none`.
- The Toc has no slot. The rows come from the prop `items`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `part` | `string`, required | None | The number of the part whose sections the Toc lists, such as "1" |
| `label` | `string`, required | None | The name of the `nav` for a screen reader |
| `items` | A list of `{ id: string, label: string, number?: string }`. Required | None | One entry for each section. `number` is optional (Q-5). `id` is the `id` of the section. The `href` of the Link is `#` and the `id` |

- The props follow the contract of `packages/core`. The contract wins (see [the spec index](README.md#how-a-spec-is-made)).
- The Toc has no `current` prop, and it gives no `current` prop to a Link. The behaviour `scrollspy` writes `aria-current`.
- The Toc has no `variant` prop. Its look is the Link in a list.
- The build refuses props that break a rule of `tocProblems` in the core package: an empty `part` or `label`, no section, an `id` that is empty, shared, or holds a space or `#`, and an empty section label.

## States

| State | When it applies |
|---|---|
| current | The section is in view. The behaviour `scrollspy` writes `aria-current="location"` on its Link. The Link shows a 1 px line in `color.strong` at its start, 8 px from the text ([Link](Link.md) Q-2) |
| hover | The pointer is on a Link. The look is Q-1 of the Link |
| focus-visible | A Link has the keyboard focus. The focus ring shows (L-4) |
| mobile screen | On a screen with a coarse pointer, each row is 55 px. The page puts the list at the start of the content (Q-3). A page with Parts uses a [PartMenu](PartMenu.md) in each Part in its place |

- The Toc has no `disabled`, `invalid` or `loading` state.

## Tokens

The style reads only `--ui-*` variables. The Link tokens are in [Link](Link.md). The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.compact` | `--ui-size-row-compact` | 34 px | K-7, L-3 | The least height of a row on a wide screen (Q-4) |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The least height of a row on a screen with a coarse pointer (Q-3, S-5) |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring of a Link |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `nav` with a name holds a `ul` of native `a` elements. Tab and Enter come from the native element. Only `scrollspy` writes `aria-current`, after mount. The `current` Link shows a line at its start, so colour is not the only sign (Link Q-2). The value is `location` (Q-1). A Toc with no script still works. The list wraps at 320 CSS px with no horizontal scroll. From 880 px, a label that is cut keeps its full text for a screen reader (Q-6) |
| DS-2 | The Link takes its pairs from [Link](Link.md): `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, and on `color.surface` 16.29:1 light and 15.12:1 dark. `color.muted` on `color.page` 6.09:1 light and 5.54:1 dark, and on `color.surface` 5.62:1 light and 5.10:1 dark (C-5). `color.focus` on `color.page` is 4.52:1 light and 5.02:1 dark (L-4, C-5). `color.focus` on `color.surface` is 4.17:1 light and 4.62:1 dark (C-5). The Toc adds no colour of its own |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens" and of the Link. It holds no raw colour, size or font value. The rule `@media (pointer: coarse)` sets the rows of a mobile screen (taste OQ-10). It holds no width |
| DS-4 | The spec uses the terms Toc, PartNav, Frame, Link, `current`, `scrollspy`, label, slot, focus ring, hover, focus-visible and screen. The terms nav, list and row are proposals. See [Proposed terms](#proposed-terms). It uses no word of the do-not-use list |
| DS-5 | A Link shows the ring on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). The ring is an outline, so the rows do not move |
| DS-6 | Each row is 34 px high or more, so each Link meets the 24 by 24 px of WCAG 2.5.8 (Link Q-4). On a screen with a coarse pointer, each row is 55 px (S-5, Q-3) |
| DS-7 | The only motion is the 150 ms hover fade of the Link underline (Link Q-1). Reduced motion stops it (M-5). The change of `current` has no transition, because M-3 gives none. A move to a section scrolls smoothly: M-3 gives `scroll-behavior: smooth` for a scroll to a target. Reduced motion turns the smooth scroll into an instant jump (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `part`: "1", `label`: "On this part", `items`: `{ id: "install", label: "Install" }`, `{ id: "first-steps", label: "First steps" }` | 2 rows. No row is `current` |
| `long` | `part`: "1", `label`: "All the sections of this part", `items`: 12 entries from `{ id: "long-section-1", label: "Section 1 with a long title that wraps" }` to `long-section-12` | Many rows. In a side slot from 880 px, each label has 1 line and ends with "…". In a narrower Frame, the labels wrap (Q-6) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `current` | As `default`. After mount, the story calls `setAttribute` on the `a` element of the second Link to write `aria-current`. `scrollspy` uses the same DOM step. The value is `location` (Q-1) | The state `current` on one row |
| `touch` | As `default`. A coarse pointer cannot be set in a story, so the story reads the rule `@media (pointer: coarse)` and the value of `--ui-height-large` | The mobile screen: rows of 55 px |
| `numbered` | As `default`, with the numbers "1.1" and "1.2" | The rows "1.1 Install" and "1.2 First steps" (Q-5) |
| `cut` | As `long`, in the right slot of a Frame of 1440 px | A test checks 1 line for each row, the full text in `title` and in the accessible name, and a focus ring that nothing cuts (Q-6) |

- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- A story shows `hover` and `focus-visible` with the case `current`.
- A test scrolls each section into view and checks that one Link is `current`. The tests of `scrollspy` in the core package check a jump and the end of the page.

## Questions to the owner

| ID | Question | Options from the rules |
|---|---|---|
| SQ-2 | Closed. What is the look of a Link, and of `current`? | Owner answer, 2026-12-22: the Link as merged, with one look. `current` is a 1 px line in `color.strong` at the start of the Link, 8 px from the text |
| Q-1 | Closed. The Link sets `aria-current="page"` for `current`. A section of the same page is not another page | Owner answer, 2026-12-22 (NV-1a): `scrollspy` writes `aria-current="location"`, a place in the page. The Link gives the `current` look to `page` and `location` |
| Q-2 | Closed. Does the behaviour `scrollspy` also mark a section when the user follows a Link? | Owner answer, 2026-12-22 (NV-1b): option A. It marks the section in view only |
| Q-3 | Closed. S-5 gives no rule for a Toc at 390 px. A side column does not fit on a phone | Owner answer, 2026-12-22 (NV-2b): option A. The list sits at the start of the content, with rows of 55 px, and needs no script. The Toc gives 55 px rows on a screen with a coarse pointer, the meaning of a mobile screen in taste OQ-10 |
| Q-4 | Closed. No rule gives the row height of a Toc on a wide screen | Owner answer, 2026-12-22 (NV-2a): option A. 34 px, the compact row of K-7 |
| Q-5 | Closed. The titles have numbers, and the list had none | Owner answer, 2026-12-28: "main header must have numbers as well". The list shows the same numbers |
| Q-6 | Closed. A long label took 2 lines in a side column | Owner answer, 2026-12-28: "the sidebars list items should be one line". A longer label ends with "…". The [PartNav](PartNav.md) has the same rule (K-11) |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| nav | anatomy | The `nav` element of a component. It has a name and holds a list of links |
| list | anatomy | The `ol` or `ul` element of a component, with one row for each item |
| row | anatomy | One `li` of a list. ProgressLog proposes the same term for the line of a step, so the owner picks one definition |
