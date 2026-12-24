---
description: "The spec of the Badge: a short state label in ink with a square mark in the colour of its tone."
tags: [spec, component]
timestamp: 2026-12-22T13:30:00Z
---

# Badge

Bottom line: a Badge shows a short word in ink, such as the result of a test, with a small square mark in the colour of its tone.

## Purpose

- The user sees the result of a row at a glance. The word says the result, and the colour of the mark is a second cue (C-4, K-3).
- A page uses it in a table row, in a list item or next to a heading.
- The Badge is one native `span` element. It holds the mark and a `span` with the text of the prop `label`.
- The Badge writes the tone to the attribute `data-tone`. With no `tone` prop, the tone is `neutral`.
- The Badge writes no `style` attribute and no inline event handler.
- The Badge is not a control. It has no keyboard use, and the Tab key passes over it.
- A screen reader reads the label only. The mark is decoration and has no text.
- The Badge has no live region. If a page changes the tone while the user reads, the page gives the status message.

## Anatomy

| Part | Definition |
|---|---|
| mark | The 5 × 5 px square in front of the label, in the colour of the tone (K-3). The tone `neutral` has no mark (K-3). See [Proposed terms](#proposed-terms) |
| label | The visible text of the Badge, from the prop `label`, in a `span` |

- The Badge has no slot. The text comes from the prop `label` only.
- The mark comes first, then the label (K-3: "Mark to word").
- The mark is an empty `span` element with `aria-hidden="true"`, before the label (Q-7).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The text of the Badge |
| `tone` | `pass`, `fail`, `warn` or `neutral` | `neutral` | The state colour of the mark of the Badge (K-3) |

- No prop is renamed. The import source uses the names `label` and `tone`, and both are terms of the vocabulary.

## States

The Badge has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state. The tone is a prop, not a state.

## Tokens

The component style reads only these `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot ([vocabulary.md](../docs/standard/vocabulary.md)).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.3` | `--ui-space-3` | 8 px | K-3, L-1, L-3 | Padding P at the start and at the end |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-3 | The border, inside the height. In CSS the padding is `--ui-space-3` minus `--ui-border-width`: 7 px |
| `space.2` | `--ui-space-2` | 5 px | K-3, L-1, L-3 | The gap from the mark to the label: 1 step in |
| `space.2` | `--ui-space-2` | 5 px | K-3, L-1 | The size of the mark: 5 × 5 px (Q-5) |
| None | None | Square, no radius | K-3 | The corners of the mark |
| `radius.small` | `--ui-radius-small` | 5 px | K-3, L-5 | The corners of the Badge, with the continuous corner of L-5 |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The label. A label does not use a monospace |
| `type.small.*` | `--ui-type-small-*` | 13 px, weight 400, letter spacing 0, the case of the prop. The line height is `--ui-type-small-line-height` minus the 2 borders: 19 px (Q-9) | T-2, K-3 | The label (Q-1) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | K-3, C-1, C-2 | The label of the tones `pass`, `fail` and `warn`: ink |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | K-3, C-1, C-2 | The label of the tone `neutral`: muted ink |
| `color.agent.done` | `--ui-color-agent-done` | `#719470` | K-3, C-4 | The mark of the tone `pass` |
| `color.agent.error` | `--ui-color-agent-error` | `#AB544D` | K-3, C-4 | The mark of the tone `fail` |
| `color.agent.waiting-for-input` | `--ui-color-agent-waiting-for-input` | `#8B835B` | K-3, C-4 | The mark of the tone `warn` |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | The visible border of the Badge. The Badge has no fill (Q-2) |

- The Badge sets no height. The line of 19 px and the 1 px border above and below give 21 px for one line (K-3, L-3). Padding P is the inline padding.
- The label is centred in the Badge (K-3).
- A label wraps only between words. The least width of the Badge is its longest word, so a narrow column of a table grows to that word and the table scrolls in its own box.
- The Badge is never wider than its container. Only a word that is longer than the container breaks inside the word, so the page does not scroll to the side at 320 px (WCAG 1.4.10).
- The border is always there (L-4, K-3). If the Badge has a fill, the border is transparent (L-4).
- The tone `neutral` has no mark, so its label starts at the padding P.
- The Badge has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `span` element holds the Badge, with no role. The word of the label carries the tone, so colour is never the only sign (C-4). The screen reader reads the label only. The mark is an empty `span` with `aria-hidden="true"` (Q-7). The Tab key passes over the Badge |
| DS-2 | Test each tone in the light mode and in the dark mode. The label on the Badge ground needs 4.5:1, because 13 px is not large text. With no fill, the pairs are `color.text` on `color.page` and on `color.surface`: 17.66, 16.29, 16.44 and 15.12 to 1, and `color.muted` on `color.page` and on `color.surface`: 6.09, 5.62, 5.54 and 5.10 to 1 (C-5). The mark is decoration, so it has no contrast need (C-6). The word of the label carries the tone and meets the text contrast (C-6). A visible border in `color.line` is decoration, so it has no need (L-4, C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". The mark reads `space.2` for its size (Q-5) |
| DS-4 | The spec uses the terms of the vocabulary. The term `mark` is a proposal, and the definition of `label` needs a change. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The Badge is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The Badge has no target size. K-3 gives its sizes |
| DS-7 | The Badge has no transition and no animation, so reduced motion (M-5) has nothing to stop |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Draft" }` | The first story: the default tone `neutral`, with no `tone` prop. No mark, and the label in muted ink |
| `pass` | `{ label: "Pass", tone: "pass" }` | The tone `pass`: the mark in the colour of the state done |
| `fail` | `{ label: "Fail", tone: "fail" }` | The tone `fail`: the mark in the colour of the state error |
| `warn` | `{ label: "Review", tone: "warn" }` | The tone `warn`: the mark in the colour of the state waiting for input |
| `neutral` | `{ label: "Draft", tone: "neutral" }` | The tone `neutral` as a prop: no mark, and the label in muted ink |
| `long` | `{ label: "Review by a second person before the next release", tone: "warn" }` | A long label that wraps, more than 21 px high (Q-3) |

- The fixture names are the names of the core contract, so a story has the same id in each library.
- The import source writes the labels in capitals. These fixtures write them in sentence case, and the Small role keeps the case of the prop (Q-1).

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-1 | Which colour does each tone give, to the mark and to the text? Does the tone `neutral` show a mark? | Answered B, 2026-12-21: rule K-3. The text is ink. Only the square mark takes the colour of the state: `pass` done, `fail` error, `warn` waiting for input. `neutral` has no mark, and its text is muted ink. This answer also closes the old Q-6 (a mark for `neutral`). See [SQ-1](README.md#questions-to-the-owner) |
| Q-1 | K-3 gives text of 13 px. T-2 has 2 roles of 13 px, and K-3 does not say which | A: Small, weight 400, letter spacing 0, the case of the prop. B: Label, weight 500, letter spacing 0.08em, uppercase from the style. Answered A, 2026-12-22: the Small role |
| Q-2 | L-4 gives a fill or a visible border, not both. No rule says which for a Badge | A: the quiet fill of K-1 (`color.fill.quiet`) and a transparent border. Then the muted label of `neutral` is 4.20:1 on the fill on the dark surface (C-5), under the 4.5:1 of DS-2. B: no fill, and a visible border in the line colour of L-4 (`color.line`). Answered B, 2026-12-22: no fill, a 1 px border in `color.line` |
| Q-3 | K-3 gives a height of 21 px. No rule says what a long label does | A: the label stays on one line, and the Badge grows in width only. At 320 px a long label can then overflow (WCAG 1.4.10). B: the label wraps, and the Badge grows in height. Answered B, 2026-12-22: the label wraps, and 21 px is the least height. Each line is 19 px high (Q-9) |
| Q-4 | K-3 gives a square mark. The principle of colour and contrast says that a Badge has an icon and a word | Closed with K-3, 2026-12-21: the 5 × 5 px square mark. The rule gives the value, so no owner answer is needed. The example of the principle goes to the skill `ds-design-rule` |
| Q-5 | K-3 gives a mark of 5 × 5 px. The token paths of the specs give no path for it | A: `space.2` of L-1, 5 px. B: a separate path that the token package names. Answered A, 2026-12-22: `space.2` |
| Q-7 | No rule says how the mark is drawn. Each library must make the same markup | A: an empty `span` element with `aria-hidden="true"` in front of the label. B: a pseudo-element of the style only, with no element in the markup. Answered A, 2026-12-22: an empty `span` with `aria-hidden="true"` |
| Q-8 | The `done` mark (`color.agent.done`, C-4) is 2.85:1 on the light surface, under the 3:1 of DS-2 | Answered (a), 2026-12-22: rule C-6. The state mark of a Badge is decoration. The word carries the state |
| Q-9 | K-3 gave a height of 21 px. The Small line of 21 px and the 1 px border give 23 px | A: keep 23 px and change K-3. B: a line height of 19 px inside the border, so the Badge is 21 px. Owner answer, 2026-12-22: option B, which replaces option A. The Badge is 21 px high with its border, and K-3 has this height |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| mark | anatomy | The small square in the colour of the tone, in front of the label of a Badge |
| label (changed definition) | anatomy | The visible text of a control or of a Badge |
