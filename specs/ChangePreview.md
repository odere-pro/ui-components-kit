---
description: "The spec of the ChangePreview: a planned change of an agent as a diff, with a seal button Apply and a quiet button Discard."
tags: [spec]
timestamp: 2026-12-21T20:49:02Z
---

# ChangePreview

Bottom line: a ChangePreview shows a planned change of an agent as a diff, with a seal button Apply and a quiet button Discard. Nothing changes before the user chooses Apply.

## Purpose

- The user sees what an agent plans to change, and decides before the change happens (A-1).
- A page puts it in a message of an agent, before the work. The `InlineDiff` shows a change after the work.
- The ChangePreview is one native `section` element with an `h3` heading. The `section` has `aria-labelledby` with the id of the heading.
- The ChangePreview makes a unique id for the heading. A parity test does not compare the id.
- It shows the file name and the lines of the change. A sign in front of each line says if it is removed or added. A line through the text of a removed line is a second cue. Colour is never the only sign.
- Apply is the one seal button. Discard is a quiet button (A-5, K-1). Both are `Button` components. See [Button](Button.md) and [SQ-4](README.md#questions-to-the-owner).
- A page with a ChangePreview and an `InlineDiff` shows only one of them. So the view has one seal button (P-2, A-5). See [InlineDiff](InlineDiff.md) Q-5.
- The ChangePreview does not change a file. It sends the events of the section "Props". The page does the change.
- The ChangePreview writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to Apply, then to Discard. Enter and Space come from the native `button`.
- Screen reader: it reads the heading, then the lines. It reads the sign of each line before the text of the line.
- Apply and Discard point to the heading with `aria-describedby`.
- The ChangePreview holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| title | The heading of the change, from the prop `title`. [Q-4](#questions-to-the-owner) asks for its type role |
| file | The file name, in the mono font (A-5) |
| diff line | One line of the change, in the mono font (T-1, A-5). Its `change` is `same`, `added` or `removed`. A removed line and an added line have the quiet fill of K-1. The text of a removed line has a line through it. A long line wraps (Q-2, Q-5) |
| sign | The character in front of a diff line: `-` for a removed line, `+` for an added line. A line with `change: "same"` has no sign text |
| apply | The seal button that applies the change (A-5) |
| discard | The quiet button that discards the change (A-5) |

- The ChangePreview has no slot. Each text comes from a prop. [Q-1](#questions-to-the-owner) asks if the diff may be a slot.
- The card has a padding of 21 px, corners of 13 px, a fill and no border (A-5, K-6).

The markup of the lines:

- The lines are one `ol` element, in the order of the prop `lines`. Each diff line is one `li` element.
- In each `li`, the sign is a `span`. A `code` element holds the text of the line.
- The sign is not hidden from a screen reader. The contract has no prop for a text that says removed or added.
- The Button spec has no prop for `aria-describedby`. The Button must pass it on to its native `button`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The heading of the change. The core contract adds it. See [Q-6](#questions-to-the-owner) |
| `file` | `string`, required | None | The file name |
| `lines` | A list of `{ change, text }` | None, required | The lines of the change, in their order. An empty list is allowed |
| `lines[].change` | `same`, `added` or `removed` | None, required | The change of the line. It sets the sign |
| `lines[].text` | `string`, required | None | The text of the line, with no sign |
| `applyLabel` | `string`, required | None | The label of the seal button |
| `discardLabel` | `string`, required | None | The label of the quiet button |

- The core contract of the ChangePreview gives these props. The contract wins. When it changes, this spec changes to match it.
- The core contract adds `title` (owner answer to Q-6, 2026-12-22).
- The ChangePreview has no prop for the decision of the user. If [Q-3](#questions-to-the-owner) gives option A, the prop is `decision`, as in [InlineDiff](InlineDiff.md). Its values are `accepted` and `rejected`.

| Event | Payload | When |
|---|---|---|
| `apply` | None | The user chooses Apply |
| `discard` | None | The user chooses Discard |

Astro: a DOM `CustomEvent` that bubbles. Svelte: a callback prop `on<event>`. React: a callback prop `on<Event>`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| pending | Always, until the page changes the card | Both buttons show (A-1, A-5) |
| hover | The pointer is over a button | The hover of the Button (K-2) |
| focus-visible | A button has the keyboard focus | The focus ring of the Button (L-4, K-2) |
| disabled | Only if the owner adds the prop to the Button | 40% opacity, no pointer (K-2). See [Button](Button.md) Q-3 |

- The 4 agent states do not apply. The page shows the `AgentState` of the task.
- [Q-3](#questions-to-the-owner) asks what the card shows after Apply or Discard.
- The states pending, accepted and rejected are proposals. See [Proposed terms](#proposed-terms).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | A-5, K-6, C-2 | The fill of the card |
| `space.5` | `--ui-space-5` | 21 px | A-5, K-6, L-1 | The padding of the card |
| `space.3`, `space.4` | `--ui-space-3`, `--ui-space-4` | 8 px, 13 px | L-1, L-3, K-1, K-6 | The gap between the buttons (K-1), and the gap between the file name, the lines and the buttons (K-6) |
| `radius.large` | `--ui-radius-large` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title, the lines and the line through a removed text |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1, A-5 | The file name and each line |
| `type.code.*` | `--ui-type-code-*` | The code role of T-2 | T-2 | The file name and each line |
| `type.h4.*` | `--ui-type-h4-*` | The H4 role of T-2 | T-2 | The title. [Q-4](#questions-to-the-owner) |
| `color.seal`, `color.on-seal` | `--ui-color-seal`, `--ui-color-on-seal` | The seal and the text on it | C-3, K-1, A-5 | The button Apply |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The button Discard, and the removed and the added lines (Q-2) |

- A same line has no fill of its own. The removed and the added lines have the same fill. The sign and the line through tell them apart (Q-2).
- The card has no border (A-5, K-6). The ChangePreview has no motion token. The buttons keep the fade of K-2.
- The seal button is for the one most important button (A-5). It is not a state colour.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `section` with `aria-labelledby` and an `h3` heading. The lines are in one `ol` list. The native `button` of the Button for each choice, with `aria-describedby` that points to the heading (WCAG 2.4.6). The sign and the line through a removed text say removed or added, so colour is never the only sign. A screen reader reads the sign. It does not read the line through |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). Text on the quiet fill on the surface or the card: 14.04 to 1 in light mode and 12.46 to 1 in dark mode (C-5). These pairs cover Discard and the removed and the added lines. `color.on-seal` on `color.seal`: 4.97 to 1 in light mode and 5.44 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, hover, focus-visible, disabled, focus ring, Button and fixture. The terms diff line, sign, pending, accepted and rejected are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Each button shows a 2 px outline in `color.focus`, 2 px outside its edge, on `:focus-visible` (L-4, K-2). Never remove the outline |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The gap of 8 px keeps the targets apart (K-1) |
| DS-7 | The ChangePreview has no transition of its own. The buttons keep the fade of 150 ms of K-2, and reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `file: "src/report.ts"`, 4 lines: `same`, `removed`, `added`, `same`, `applyLabel: "Apply"`, `discardLabel: "Discard"` | A change with Apply and Discard |
| `long` | `file: "src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts"`, 12 lines of more than 80 characters, `applyLabel: "Apply the change"`, `discardLabel: "Discard the change"` | A long file name and long lines. A long line wraps (Q-5) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `add-only` | The props of `default`, with only lines that have `change: "added"` | A change that only adds lines |

- The labels of the fixtures are neutral words: "Apply", "Discard", "Apply the change" and "Discard the change".
- The fixtures of the contract set no `title`. A story sets it until the core contract adds it (Q-6).

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-1 says the ChangePreview shows a diff. The `InlineDiff` also shows a diff, with its own seal button | A: the ChangePreview draws its own lines from the props above. B: it has a slot `diff` for an `InlineDiff` with no seal button of its own |
| Q-2 | Closed. No rule gives the colour of a removed line and an added line. K-5 says a row with an error has no wash. See [InlineDiff](InlineDiff.md) Q-2 | Owner answer, 2026-12-22: option A. The removed and the added lines both have the quiet fill of K-1 (`color.fill.quiet`). The sign and a line through the removed text tell them apart |
| Q-3 | A-1 does not say what the card shows after Apply or Discard. Each option needs 2 things. The focus moves to the card heading. One message is read | A: the buttons go and a word shows, from a prop. B: the page removes the card |
| Q-4 | No rule gives the type role of the title in a card | A: H4 of T-2. B: Body of T-2 |
| Q-5 | Closed. No rule says what a long line does | Owner answer, 2026-12-22: option A. The line wraps |
| Q-6 | Closed. The core contract has no `title`. Does the spec keep the prop? | Owner answer, 2026-12-22: the spec keeps `title`, and the core contract adds it |

## Proposed terms

The terms diff line and sign are proposals of [InlineDiff](InlineDiff.md). The ChangePreview shares these state terms with it:

| Term | Group | Definition |
|---|---|---|
| pending | state | A hunk or a planned change that waits for the decision of the user |
| accepted | state | A hunk that the user accepted, or a planned change that the user applied |
| rejected | state | A hunk that the user rejected, or a planned change that the user discarded |
