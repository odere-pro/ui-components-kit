---
description: "The spec of the PartNav: a list of links to the parts of a long page, with a counter and the current part."
tags: [spec, component]
timestamp: 2026-12-21T18:40:17Z
---

# PartNav

Bottom line: a PartNav is a list of links to the parts of a long page. Each row has a counter and a Link, and the row of one part can be `current`.

## Purpose

- The user jumps to a part of a long page. The counter tells the place of the part in the list.
- A page puts the PartNav in a slot of the Frame, for example in the navigation column (S-1).
- The PartNav is a `nav` element with an `aria-label` from the prop `label`. It holds an `ol` with one `li` for each part.
- Each row holds a counter and a Link ([Link](Link.md)), in the look of a navigation. The Link takes the label of its item. Its `href` is `#` and the `id` of the item. The counter, 1 space and the Link are in 1 line of text. In a side slot of a [Frame](Frame.md) of 880 px or more, the line does not wrap, and a longer label ends with "…" (Q-7, K-11). The Link then has the full label in `title`. In a narrower Frame, a long label goes on below the counter.
- The contract gives the number of each part in `parts[].number`. The counter shows only that number, in the Label role (Q-2). The contract has no `counter` text.
- A part can have a reading time, from `parts[].time`. It is a text after the Link, not a part of the Link, so the name of the Link stays short. In a side slot of a Frame of 880 px or more, the times are at the end of the column. A long label ends with "…" before the time (Q-9).
- The counter is a `span` with `aria-hidden="true"`. The `ol` already tells a screen reader the place of each row.
- The number of each part is its place in the list: 1 for the first row. The contract gives a build problem for a number that is not its place.
- The `ol` has `role="list"`, so Safari keeps the list role when the list style is `none`.
- The Link has the Label role, the muted colour and no underline, because the list shows that it is a link (K-11). On hover, it has the text colour.
- The counter has the colour `color.muted`, also on the side ground of the side column (Q-4, C-5).
- The Link of the current part and its counter have the colour `color.text`. The other rows stay muted (K-11, Q-6).
- The contract has no prop that marks the current part. Each row has the attribute `data-part-link` with the number of its part. The behaviour `scrollspy` finds each Part by `main .ui-part[data-part]`, so the `data-part` of a chart or of StatTiles does not count. It writes `aria-current="location"` on the Link of the part in view (Q-5). The script of each library calls `scrollspy.bindPageScrollspy(window)`, which binds a page once.
- After a jump, `scrollspy` marks the part that the user jumped to, also when the part is short. At the end of the page, it marks the last part. The [Toc](Toc.md) spec gives the rule.
- `scrollspy` also writes the `id` of the section or the part in view into the address of the page. The [Toc](Toc.md) spec gives the rule.
- A `current` Link has no line at its start, so its text stays at the same place (Q-6). A Link of a Toc has the line ([Link](Link.md) Q-2).
- With forced colours, the 2 text colours are the same. Then the `current` Link has an underline.
- The build refuses props that break a rule of `partNavProblems` in the core package: an empty `label`, no part, an `id` or a `number` that 2 parts share, an `id` with a space or `#`, and an empty `number` or `label`.
- Keyboard: Tab moves the focus to each Link in order. Enter follows the Link. The counter takes no focus.
- The PartNav holds no fixed text. The label of the group and of each Link come from props.
- The PartNav writes no `style` attribute and no inline event handler.

## Anatomy

| Part | Definition |
|---|---|
| nav | The `nav` element with the name from `label`. See [Proposed terms](#proposed-terms) |
| list | The `ol` with `role="list"` and one row for each part. See [Proposed terms](#proposed-terms) |
| row | One `li`: the counter and the Link. See [Proposed terms](#proposed-terms) |
| counter | The `span` with the number of the part. It is hidden from a screen reader. See [Proposed terms](#proposed-terms) |
| Link | The Link. It holds the label and the state `current` |
| time | The `span` with `data-part="time"` and the reading time of the part. A part with no time has none |
| focus ring | The ring of a Link on `:focus-visible` |

- The PartNav has no slot. The rows come from the prop `parts`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the `nav` for a screen reader |
| `parts` | A list of `{ id: string, number: string, label: string, time?: string }`. Required | None | One entry for each part |
| `parts[].id` | `string`, required | None | The `id` of the part. The `href` of the Link is `#` and the `id` |
| `parts[].number` | `string`, required | None | The number of the part, such as "1". The counter shows it (Q-2) |
| `parts[].label` | `string`, required | None | The text of the Link, such as "Start". The counter gives the number, so the label does not repeat it |
| `parts[].time` | `string` | No value | The reading time of the part, such as "4 min" (Q-9) |

- The props follow the contract of `packages/core`. The contract wins (see [the spec index](README.md#how-a-spec-is-made)).
- The contract has no prop that marks the current part.
- The PartNav has no `variant` prop. It has one look.

## States

| State | When it applies |
|---|---|
| current | The part is in view. The behaviour `scrollspy` writes `aria-current="location"` on its Link. The Link, its counter and its time have the text colour, and the text does not move (K-11, Q-6) |
| hover | The pointer is on a Link. Its text has the text colour (K-11) |
| focus-visible | A Link has the keyboard focus. The focus ring shows (L-4) |
| glass top bar | The PartNav is in the top bar of a Frame of less than 880 px. Each counter, each Link and each time has `color.text` and the weight 400. The current ones have the weight 500 (S-3, Q-8) |
| mobile screen | On a screen with a coarse pointer, each row is 55 px. The page puts the list at the start of the content (Q-3) |

- The PartNav has no `disabled`, `invalid` or `loading` state.

## Tokens

The style reads only `--ui-*` variables. The Link tokens are in [Link](Link.md). The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.4` | `--ui-space-4` | 13 px | L-1 | The gap between 2 rows on a wide screen. A row of 21 px and the gap give 34 px from row to row (Q-1) |
| `space.3` | `--ui-space-3` | 8 px | L-1 | From the Link to the time, after 1 space (Q-9) |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The least height of a row on a screen with a coarse pointer (Q-3, S-5) |
| `type.label.*` | `--ui-type-label-*` | 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2, K-11 | The counter, the Link and the time (Q-2) |
| `type.body.weight` | `--ui-type-body-weight` | 400 | S-3, T-2 | In the glass top bar of a Frame, each counter, Link and time that is not current. So the weight of 500 marks the current one (Q-8) |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The counter, the Link and the time |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted, C-5: muted on side | The counter, the Link and the time of each part that is not current, also in the side column (Q-4) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2: text, K-11 | The Link on hover. The Link, the counter and the time of the current part (Q-6) |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring of a Link |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |

- The PartNav sets no ground. The Frame owns the ground of the side column, `color.side` ([Frame](Frame.md)).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `nav` with a name holds an `ol` of native `a` elements. The `ol` gives the place of each row, so the counter is `aria-hidden`. The behaviour `scrollspy` writes `aria-current="location"` on the Link of the part in view (Q-5, WCAG 4.1.2). In light and dark mode, only the text colour shows the `current` Link: the full text colour is 2.9:1 to the muted one. The owner chose this (Q-6). `aria-current` tells it to a screen reader, and forced colours add an underline. Tab and Enter come from the native element. The list wraps at 320 CSS px with no horizontal scroll |
| DS-2 | The Link has `color.muted` at rest, and `color.text` on hover and when it is `current`. The counter of the current part has `color.text` too: `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, and on `color.surface` 16.29:1 light and 15.12:1 dark (C-5). `color.text` on `color.side` is 16.29:1 light and 17.32:1 dark (C-5). `color.muted` for the counter and the Link on `color.page` is 6.09:1 light and 5.54:1 dark, on `color.surface` 5.62:1 light and 5.10:1 dark, and on `color.side` 5.62:1 light and 5.84:1 dark (C-5, Q-4). `color.focus` on `color.page` is 4.52:1 light and 5.02:1 dark, and on `color.surface` 4.17:1 light and 4.62:1 dark (L-4, C-5). `color.focus` has the values of the seal (L-4), so the pair "seal on side" of C-5 gives it on `color.side`: 4.17:1 light and 5.29:1 dark |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens" and of the Link. It holds no raw colour, size or font value. The rule `@media (pointer: coarse)` sets the rows of a mobile screen (taste OQ-10). It holds no width |
| DS-4 | The spec uses the terms PartNav, Toc, Frame, Link, `current`, `scrollspy`, label, slot, focus ring, hover, focus-visible and screen. The terms nav, list, row and counter are proposals. See [Proposed terms](#proposed-terms). It uses no word of the do-not-use list |
| DS-5 | A Link shows the ring on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). The counter is not a control and shows no ring |
| DS-6 | The box of each Link is 27 px high: 17 px of text and a padding of 5 px above and below. So it meets the 24 by 24 px of WCAG 2.5.8 (Link Q-4). From row to row it is 34 px, so 2 boxes do not touch. On a screen with a coarse pointer, each row is 55 px (S-5, Q-3) |
| DS-7 | The only motion is the 150 ms hover fade of the Link text (M-3). Reduced motion stops it (M-5). A part becomes `current` with no transition, because M-3 gives none. The label of the part before it goes back to muted in the hover fade |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label`: "Parts", `parts`: `{ id: "start", number: "1", label: "Start" }`, `{ id: "use", number: "2", label: "Use it" }` | 2 rows. Each counter shows the number of its part. No row is `current` |
| `time` | `label`: "Parts", `parts`: `{ id: "start", number: "1", label: "Start", time: "4 min" }`, `{ id: "use", number: "2", label: "Use it", time: "12 min" }`, `{ id: "reference", number: "3", label: "Reference" }` | A time after 2 of the 3 Links |
| `long` | `label`: "All the parts", `parts`: 12 entries from `{ id: "long-part-1", number: "1", label: "A part with a long title and the number 1" }` to `long-part-12` | Many rows with long labels. A label wraps to a second line |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `current` | As `default`. After mount, the story writes `aria-current="location"` on the second Link, the DOM step of `scrollspy` | The state `current` on one row: its Link and its counter have the text colour, and the other row is muted |
| `touch` | As `default`. A coarse pointer cannot be set in a story, so the story reads the rule `@media (pointer: coarse)` and the value of `--ui-height-large` | The mobile screen: rows of 55 px |

- Show each fixture on the page and on the surface, in the dark mode and the light mode. Also show it on the side ground, in the dark mode and the light mode.
- A story shows `focus-visible` with the case `current`, and reads the rule of `hover`.

## Questions to the owner

| ID | Question | Options from the rules |
|---|---|---|
| SQ-2 | Closed. What is the look of a Link, and of `current`? | Owner answer, 2026-12-22: K-11 gives a Link of the PartNav its own look: the Label role, muted, no underline, and the text colour on hover. `current` was a 1 px line in `color.strong` at the start of the Link, 8 px from the text. Q-6 removed it |
| Q-1 | To confirm. No rule gives the row height of a PartNav on a wide screen | Built as the design guide, to confirm: 34 px from row to row, as a row of 21 px and a gap of 13 px |
| Q-2 | Closed. What does the counter show, and how does it look? | Owner answer, 2026-12-22 (NV-2c, CT-3d): option A. Only the number of the part, from `parts[].number`, in the form "1". The contract drops `counter`. The counter has the Label role and `color.muted`, as its Link (K-11) |
| Q-3 | Closed. S-5 turns the navigation into a top bar of 55 px. No rule says where the list of parts goes | Owner answer, 2026-12-22 (NV-2b): option A. The list sits at the start of the content, with rows of 55 px, and needs no script. The PartNav gives 55 px rows on a screen with a coarse pointer, the meaning of a mobile screen in taste OQ-10 |
| Q-4 | Closed. C-5 has no pair for muted text on the side ground of dark mode (C-2). Can the counter sit in the side column? | Owner answer, 2026-12-22: option B. The counter in the side column uses `color.muted` (C-1, C-2: muted). C-5 gives the pair "muted on side": 5.62:1 light and 5.84:1 dark |
| Q-5 | Closed. A Link of a PartNav points to a part of the same page, not to another page | Owner answer, 2026-12-22 (NV-1a): `scrollspy` writes `aria-current="location"`. The Link gives the `current` look to `page` and `location`. The current part is wired with `data-part-link` and `scrollspy`, with no static prop |
| Q-6 | Closed. The current part had only the line at its start. Does its colour also change? | Owner answer, 2026-12-23: the current part has the full text colour and the other parts are muted, as on a page that the owner showed. The number has the colour of its Link. Owner answer, 2026-12-26: "I do not like vertical line remove it". The line goes, in the PartNav only (K-11) |
| Q-7 | Closed. A long label took 2 lines in a side column | Owner answer, 2026-12-28: "the sidebars list items should be one line". A longer label ends with "…", as in the [Toc](Toc.md) (Q-6 of that spec). The "…" is on the Link, so nothing cuts its focus ring |
| Q-8 | Closed. In the glass top bar of a [Frame](Frame.md), a muted link can have 1.53:1 | S-3 gives the text colour to each text on the glass. The current link then has weight 500 there, as in the [AppNav](AppNav.md). In a side column, nothing changes. This follows from C-5 and the glass that the owner allowed on 2026-12-28 |
| Q-9 | To confirm. No rule gives the look and the place of a reading time | Built, to confirm: the look of its row, 1 space and 8 px after the Link, and at the end of the row in a side column |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| nav | anatomy | The `nav` element of a component. It has a name and holds a list of links |
| list | anatomy | The `ol` or `ul` element of a component, with one row for each item |
| row | anatomy | One `li` of a list. ProgressLog proposes the same term for the line of a step, so the owner picks one definition |
| counter | anatomy | The number of a part in a PartNav, shown before its Link. It is hidden from a screen reader |
