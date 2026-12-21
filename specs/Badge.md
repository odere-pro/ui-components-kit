---
description: "The spec of the Badge: a short state label with a square mark in the colour of its tone."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Badge

Bottom line: a Badge shows a short word, such as the result of a test, with a small square mark in the colour of its tone.

## Purpose

- The user sees the result of a row at a glance. The word says the result, and the colour of the tone is a second cue.
- A page uses it in a table row, in a list item or next to a heading.
- The Badge shows the text of the prop `label` in one native `span` element.
- The Badge writes the tone to the attribute `data-tone`. With no `tone` prop, the tone is `neutral`.
- The Badge writes no `style` attribute and no inline event handler.
- The Badge is not a control. It has no keyboard use, and the Tab key passes over it.
- A screen reader reads the label only. The mark is decoration and has no text.
- The Badge has no live region. If a page changes the tone while the user reads, the page gives the status message.

## Anatomy

| Part | Definition |
|---|---|
| mark | The 5 × 5 px square in front of the label, in the colour of the tone (K-3). See [Proposed terms](#proposed-terms) |
| label | The visible text of the Badge, from the prop `label` |

- The Badge has no slot. The text comes from the prop `label` only.
- The mark comes first, then the label (K-3: "Mark to word").

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The text of the Badge |
| `tone` | `pass`, `fail`, `warn` or `neutral` | `neutral` | The state colour of the Badge |

- No prop is renamed. The import source uses the names `label` and `tone`, and both are terms of the vocabulary.

## States

The Badge has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state. The tone is a prop, not a state.

## Tokens

The component style reads only these `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot ([vocabulary.md](../docs/standard/vocabulary.md)).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.control.small` | `--ui-size-control-small` | 21 px | K-3, L-3 | The height of the Badge, with its border |
| `space.3` | `--ui-space-3` | 8 px | K-3, L-1, L-3 | Padding P at the start and at the end |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-3 | The border, inside the height. In CSS the padding is `--ui-space-3` minus `--ui-border-width`: 7 px |
| `space.2` | `--ui-space-2` | 5 px | K-3, L-1, L-3 | The gap from the mark to the label: 1 step in |
| No path: [Q-5](#questions-to-the-owner) | None | 5 × 5 px | K-3 | The size of the mark |
| None | None | Square, no radius | K-3 | The corners of the mark |
| `radius.small` | `--ui-radius-small` | 5 px | K-3, L-5 | The corners of the Badge, with the continuous corner of L-5 |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The label. A label does not use a monospace |
| `type.small` or `type.label` | `--ui-type-small-*` or `--ui-type-label-*` | 13 px, line height 21 px. Weight, letter spacing and case: [Q-1](#questions-to-the-owner) | T-2, K-3 | The label |
| `color.pass`, `color.fail`, `color.warn`, `color.neutral` | `--ui-color-pass`, `--ui-color-fail`, `--ui-color-warn`, `--ui-color-neutral` | No rule: [SQ-1](README.md#questions-to-the-owner) | K-3 | The mark, in the colour of the tone. SQ-1 also gives the text colour |
| No path: [Q-2](#questions-to-the-owner) | None | No rule | L-4 | The fill or the visible border of the Badge |

- The height sets the block size of the Badge: P × φ² = 21 px (K-3, L-3). Padding P is the inline padding.
- The label is centred in the Badge (K-3).
- The border is always there (L-4, K-3). If the Badge has a fill, the border is transparent (L-4).
- The Badge has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `span` element holds the Badge, with no role. The word of the label carries the tone, so colour is never the only sign. The screen reader reads the label only. If the mark is an element, it has `aria-hidden="true"`. The Tab key passes over the Badge |
| DS-2 | Test each tone in the light mode and in the dark mode. The text on the Badge ground needs 4.5:1, because 13 px is not large text. The mark on the Badge ground needs 3:1. The ground is the fill of Q-2, or `color.bg` and `color.surface` with no fill. A visible border in `color.line` is decoration, so it has no need (L-4, C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". Until Q-5 gives a path, do not write a raw 5 px for the mark |
| DS-4 | The spec uses the terms of the vocabulary. The term `mark` is a proposal, and the definition of `label` needs a change. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The Badge is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The Badge has no target size. L-3 lists the Badge in the row of the small control for its sizes only |
| DS-7 | The Badge has no transition and no animation, so reduced motion (M-5) has nothing to stop |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Pass", tone: "pass" }` | The first story: the tone `pass` |
| `pass` | `{ label: "Pass", tone: "pass" }` | The tone `pass` |
| `fail` | `{ label: "Fail", tone: "fail" }` | The tone `fail` |
| `warn` | `{ label: "Review", tone: "warn" }` | The tone `warn` |
| `neutral` | `{ label: "Skip" }` | The default tone `neutral`, with no `tone` prop |
| `long` | `{ label: "Review by a second person before the next run", tone: "warn" }` | A long label. [Q-3](#questions-to-the-owner) gives its look |

- The fixture names are the names of the import source, so a story has the same id in each library.
- The import source writes the labels in capitals. These fixtures write them in sentence case. If Q-1 picks the Label role, the style sets the uppercase.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-1 | No rule gives the colours of the 4 tones, of the mark or of the text | See [SQ-1](README.md#questions-to-the-owner) |
| Q-1 | K-3 gives text of 13 px. T-2 has 2 roles of 13 px, and K-3 does not say which | A: Small, weight 400, letter spacing 0, the case of the prop. B: Label, weight 500, letter spacing 0.08em, uppercase from the style |
| Q-2 | L-4 gives a fill or a visible border, not both. No rule says which for a Badge | A: the quiet fill of K-1 (`color.fill.quiet`) and a transparent border. B: no fill, and a visible border in the line colour of L-4 (`color.line`). C: the wash of C-4 for each tone (`color.wash.*`) and a transparent border. C goes with option A of SQ-1 |
| Q-3 | K-3 gives a height of 21 px. No rule says what a long label does | A: the label stays on one line, and the Badge grows in width only. B: the label wraps with the line height of 21 px of T-2, and the Badge grows in height |
| Q-4 | K-3 gives a square mark. The principle of colour and contrast says that a Badge has an icon and a word | A: the square mark of K-3, and the example of the principle changes. B: a state icon of M-2 (check, warning, error or info) at 16 px (M-1) in place of the mark |
| Q-5 | K-3 gives a mark of 5 × 5 px. The token paths of the specs give no path for it | A: `space.2` of L-1, 5 px. B: a separate path that the token package names |
| Q-6 | No rule says if the tone `neutral` shows a mark | A: a mark in the colour of `color.neutral` (SQ-1). B: no mark, and the word alone |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| mark | anatomy | The small square in the colour of the tone, in front of the label of a Badge |
| label (changed definition) | anatomy | The visible text of a control or of a Badge |
