---
description: "The spec of the ReviewPanel: the one review of a task, where the user accepts each change once and a commit closes the review."
tags: [spec]
timestamp: 2026-12-21T20:49:03Z
---

# ReviewPanel

Bottom line: a ReviewPanel is the one review of a task. The user reviews each change once, and no dialog asks again. A commit closes the open review.

## Purpose

- The user reviews the changes of one task in one place, and accepts each change once (A-1).
- A page opens it from the quiet button of a `TaskCard`. The page makes one ReviewPanel for each task.
- The ReviewPanel is one native `section` element with an `h3` heading. The heading shows the `task`. The `section` has `aria-labelledby` with the id of the heading.
- The ReviewPanel makes a unique id for the heading. A parity test does not compare the id.
- It lists the changed files of the task. Each file shows its name, the count of added lines and the count of removed lines.
- The changes are `InlineDiff` components in the slot `changes`. After the user accepts a change, the page asks nothing more. The ReviewPanel opens no `dialog`.
- The page shows one file at a time: the slot `changes` holds one `InlineDiff`. Each `InlineDiff` keeps its seal button "Accept all". So the view has one seal button (P-2, A-5, Q-1). [Q-6](#questions-to-the-owner) asks how the user moves to another file.
- A commit closes the review. The user chooses the commit button, and the ReviewPanel sends the event `commit`. The page does the commit and sets the prop `closed`.
- The commit button is a quiet button (K-1).
- A closed ReviewPanel shows the text of `closedLabel`. It does not render the slot `changes` or the commit button.
- The ReviewPanel does not change a file. It sends one event of its own: `commit`. Each `InlineDiff` sends its events to the page.
- The ReviewPanel writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the buttons of the changes in their order, then to the commit button. The panel is not a control.
- Focus: when the page opens the panel, the focus moves to the panel heading. When the page removes the panel, the page returns the focus to the review button of the `TaskCard`.
- Screen reader: it reads the heading, the files, then the changes. The element with `role="status"` is always in the DOM. It is empty while the review is open.
- When `closed` changes to `true`, the text of `closedLabel` fills the `role="status"` element. Then the ReviewPanel moves the focus from the commit button to its heading, because the commit button is not rendered.
- The heading has `tabindex="-1"`, so a script can move the focus to it. Tab does not stop on it.
- The ReviewPanel holds no fixed text. Each text comes from a prop or a slot.

## Anatomy

| Part | Definition |
|---|---|
| title | The heading of the review, from the prop `task`. A long title wraps with the line height of its type role (T-2, Q-3), and the ReviewPanel grows in height (Q-4) |
| files | The list of the changed files, from the prop `files`. Each file name is in the mono font (T-1) |
| changes | The slot with the `InlineDiff` of one changed file at a time (Q-1) |
| commit | The quiet `Button` that commits the changes, with the prop `commitLabel` (K-1) |
| closed text | The text that replaces the changes after the commit, from the prop `closedLabel`. It is in the element with `role="status"` |

- The padding is 21 px and the corners are 13 px (A-5, K-6).
- The ReviewPanel has no fill of its own for the changes. The `InlineDiff` gives its own look.
- The slot `changes` has one form in each library. Astro: the named slot `changes`. Svelte: the snippet `changes`. React: the prop `changes`, a React node.
- The ReviewPanel does not render the slot `changes` and the commit button when `closed` is `true`.
- The files are one `ul` element, before the slot `changes`. Each `li` holds the file name, then `+` and the count of added lines, then `-` and the count of removed lines.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `task` | `string`, required | None | The task of the review. It is the text of the heading |
| `files` | A list of `{ file, added, removed }` | None, required | The changed files of the task, in their order |
| `files[].file` | `string`, required | None | The file name |
| `files[].added` | `number`, required | None | The count of added lines in the file |
| `files[].removed` | `number`, required | None | The count of removed lines in the file |
| `closed` | `boolean` | `false` | A commit closed the review |
| `commitLabel` | `string`, required | None | The label of the quiet commit button |
| `closedLabel` | `string`, required | None | The text that fills the `role="status"` element when `closed` is `true`. The core contract adds it. See [Q-5](#questions-to-the-owner) |

| Event | Payload | When |
|---|---|---|
| `commit` | None | The user chooses the commit button |

Astro: a DOM `CustomEvent` that bubbles. Svelte: a callback prop `on<event>`. React: a callback prop `on<Event>`.

- The core contract of the ReviewPanel gives these props. The contract wins. When it changes, this spec changes to match it.
- The core contract adds `closedLabel` (owner answer to Q-5, 2026-12-22).
- In React, `changes` is also a prop. See the section "Anatomy".

## States

| State | When it applies | Look and rule |
|---|---|---|
| open | `closed` is `false` | The title, the files, the changes and the commit button. The `role="status"` element is empty (A-1) |
| closed | `closed` is `true` | The title, the files and the text of `closedLabel`. The slot `changes` and the commit button are not rendered (A-1) |

- The states open and closed are not states of the vocabulary. See [Proposed terms](#proposed-terms).
- The fixture `closed` shows the state closed. The fixtures `default` and `long` show the state open.
- The ReviewPanel has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`. The buttons inside it have their own.
- The 4 agent states do not apply. The page shows the `AgentState` of the task in the `TaskCard`.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | A-5, K-6, C-2 | The fill of the card |
| `space.5` | `--ui-space-5` | 21 px | A-5, K-6, L-1 | The padding of the card |
| `space.4` | `--ui-space-4` | 13 px | K-6, L-1 | The gap between the changes. K-6 gives 13 px, 1 step in. [Q-7](#questions-to-the-owner) asks for the gap between the blocks |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The commit button, a quiet Button (Q-1) |
| `radius.large` | `--ui-radius-large` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The text of `closedLabel` |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The title and the closed text |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1 | The file names of the files list |
| `type.h4.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the closed text. [Q-3](#questions-to-the-owner) |

- The card has no border (A-5, K-6). The ReviewPanel has no motion token.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `section` with `aria-labelledby` and an `h3` heading. The heading has `tabindex="-1"`. The files are a `ul` list. The commit button is the native `button` of the Button. The panel has no ARIA role of its own. The element with `role="status"` is always rendered, and the closed text fills it. The ReviewPanel opens no `dialog`, so it never traps the focus |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). Text on the quiet fill on the surface, for the commit button: 14.04 to 1 in light mode and 12.46 to 1 in dark mode (C-5). The text needs 4.5:1. The pairs of the `InlineDiff` are in its spec |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, fixture and the names of the other specs. The names `changes`, `files`, `commit` and `closed text` of the anatomy are not new terms: they name a slot and the parts of this component. The states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The panel has no focus ring. The buttons inside it show their own ring (L-4, K-2) |
| DS-6 | Not a control. The panel has no target size. The buttons inside it are 34 px high (L-3, K-1) |
| DS-7 | The ReviewPanel has no transition. The change from open to closed is at once |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `task: "Count only the open orders"`, `files`: `src/report.ts` (4 added, 1 removed) and `src/report.test.ts` (12 added, 0 removed), `commitLabel: "Commit"`. The slot `changes` holds InlineDiff A | An open review of 2 files. The slot shows the first file only (Q-1) |
| `closed` | `task: "Count only the open orders"`, `files`: `src/report.ts` (4 added, 1 removed), `closed: true`, `commitLabel: "Commit"`. The slot `changes` holds InlineDiff A. The ReviewPanel does not render it | A review after the commit |
| `long` | `task: "Count only the open orders of each store and write the totals into the weekly report"`, 10 files with long names, `commitLabel: "Commit the changes"`. The slot `changes` holds InlineDiff A | A long title and a long list of files. The title wraps, and the panel grows in height (Q-4) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `single` | The props of `default`, with `files`: `src/report.ts` (4 added, 1 removed) only. The slot `changes` holds InlineDiff A | An open review of one file |

- Each story sets `closedLabel: "Committed"` until the core contract adds it (Q-5).

The InlineDiff components in the slot:

- InlineDiff A: `file: "src/report.ts"`, the `texts` of the InlineDiff fixtures (see [InlineDiff](InlineDiff.md), section "Fixtures").
- InlineDiff A has 1 hunk: `{ id: "h1", lines: [{ change: "removed", text: "  return orders.length;" }, { change: "added", text: "  return orders.filter(isOpen).length;" }] }`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-5 gives one seal button for the most important button. Each `InlineDiff` has its own seal button "Accept all". A ReviewPanel with 2 files has 2 | Owner answer, 2026-12-22: option B. Each `InlineDiff` keeps its seal button, and the page shows one file at a time. The commit button is quiet (K-1) |
| Q-2 | A-1 does not say where the ReviewPanel opens from the quiet button of the `TaskCard` | A: it replaces the list of tasks in the main column. B: it opens under its `TaskCard` |
| Q-3 | No rule gives the type role of the title and the closed text | A: H4 for the title, Small for the closed text. B: Body for both |
| Q-4 | Closed. No rule says what a long title does | Owner answer, 2026-12-22: option A. The title wraps with the line height of its type role (T-2), and the ReviewPanel grows in height |
| Q-5 | Closed. The core contract has no `closedLabel`. Does the spec keep the prop? | Owner answer, 2026-12-22: the spec keeps `closedLabel`, and the core contract adds it |
| Q-6 | Q-1 shows one file at a time. No rule says how the user moves to another file | A: the page shows the next file when each hunk of the file in view has a decision. The ReviewPanel needs no new prop. B: each file of the files list is a quiet Button (K-1) that sends an event with its file. The core contract adds the event |
| Q-7 | No rule gives the gap between the heading, the files, the changes and the commit button | A: 13 px (`space.4`), between blocks of a card (K-6). B: 21 px (`space.5`), the padding of a card (K-6) |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| open | state | A ReviewPanel whose review no commit has closed. It shows its changes |
| closed | state | A ReviewPanel whose review a commit has closed. It shows the closed text |
