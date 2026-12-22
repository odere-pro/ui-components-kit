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
- The ReviewPanel is one native `section` element with a heading. The `section` has `aria-labelledby="{id}-title"`, and the heading has the id `{id}-title`.
- The changes are `InlineDiff` components in the slot `changes`. After the user accepts a change, the page asks nothing more. The ReviewPanel opens no `dialog`.
- A commit closes the review. The page sets the prop `closed`. A closed ReviewPanel shows the text of `closedLabel` and does not render the slot `changes`.
- The ReviewPanel does not change a file. It sends no event of its own. Each `InlineDiff` sends its events to the page.
- The ReviewPanel writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the buttons of the changes in their order. The panel is not a control.
- Focus: when the page opens the panel, the focus moves to the panel heading. When the page removes the panel, the page returns the focus to the review button of the `TaskCard`.
- Screen reader: it reads the heading, then the changes. The element with `role="status"` is always in the DOM. It is empty while the review is open.
- When `closed` changes to `true`, the text of `closedLabel` fills the `role="status"` element. Then the ReviewPanel moves the focus to its heading.
- The heading has `tabindex="-1"`, so a script can move the focus to it. Tab does not stop on it.
- The ReviewPanel holds no fixed text. Each text comes from a prop or a slot.

## Anatomy

| Part | Definition |
|---|---|
| title | The heading of the review, from the prop `title`. Its id is `{id}-title` |
| changes | The slot with the `InlineDiff` of each changed file |
| closed text | The text that replaces the changes after the commit, from the prop `closedLabel`. It is in the element with `role="status"` |

- The padding is 21 px and the corners are 13 px (A-5, K-6).
- The ReviewPanel has no fill of its own for the changes. The `InlineDiff` gives its own look.
- The slot `changes` has one form in each library. Astro: the named slot `changes`. Svelte: the snippet `changes`. React: the prop `changes`, a React node.
- The ReviewPanel does not render the slot `changes` when `closed` is `true`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `id` | `string`, required | None | The base of the id of the heading: `{id}-title`. The ReviewPanel makes no id of its own. The page makes the value unique |
| `title` | `string`, required | None | The heading of the review |
| `level` | `2`, `3`, `4`, `5` or `6` | `3` | The level of the heading |
| `closed` | `boolean` | `false` | A commit closed the review |
| `closedLabel` | `string`, required | None | The text that fills the `role="status"` element when `closed` is `true` |

- No contract of the core package exists yet. When it merges, the contract wins and this spec changes to match it.
- A-1 gives the content. The prop names are proposals.
- In React, `changes` is also a prop. See the section "Anatomy".

## States

| State | When it applies | Look and rule |
|---|---|---|
| open | `closed` is `false` | The title and the changes. The `role="status"` element is empty (A-1) |
| closed | `closed` is `true` | The title and the text of `closedLabel`. The slot `changes` is not rendered (A-1) |

- The states open and closed are not states of the vocabulary. See [Proposed terms](#proposed-terms).
- The fixture `closed` shows the state closed. The fixtures `default`, `single` and `long` show the state open.
- The ReviewPanel has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`. The buttons inside it have their own.
- The 4 agent states do not apply. The page shows the `AgentState` of the task in the `TaskCard`.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | A-5, K-6, C-2 | The fill of the card |
| `space.5` | `--ui-space-5` | 21 px | A-5, K-6, L-1 | The padding of the card |
| `space.4` | `--ui-space-4` | 13 px | K-6, L-1 | The gap between the changes. K-6 gives 13 px, 1 step in |
| `radius.card` | `--ui-radius-card` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The text of `closedLabel` |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The title and the closed text |
| `type.h4`, `type.small` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the closed text. [Q-3](#questions-to-the-owner) |

- The card has no border (A-5, K-6). The ReviewPanel has no motion token.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `section` with `aria-labelledby="{id}-title"` and a heading of the level of the prop `level`. The heading has `tabindex="-1"`. The panel has no ARIA role of its own. The element with `role="status"` is always rendered, and the closed text fills it. The ReviewPanel opens no `dialog`, so it never traps the focus |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). The text needs 4.5:1. The pairs of the `InlineDiff` are in its spec |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, fixture and the names of the other specs. The names `changes` and `closed text` of the anatomy are not new terms: they name a slot and a part of this component. The states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The panel has no focus ring. The buttons inside it show their own ring (L-4, K-2) |
| DS-6 | Not a control. The panel has no target size. The buttons inside it are 34 px high (L-3, K-1) |
| DS-7 | The ReviewPanel has no transition. The change from open to closed is at once |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `id: "review-1"`, `title: "Review the task"`, `level: 3`, `closed: false`, `closedLabel: "Committed"`. The slot `changes` holds InlineDiff A, then InlineDiff B | An open review of 2 files |
| `single` | The props of `default`. The slot `changes` holds InlineDiff A only | An open review of one file |
| `closed` | The props of `default`, with `closed: true`. The slot `changes` is not rendered | A review after the commit |
| `long` | The props of `default`, with `title: "Review the task that moves each token of the core package into its own file and changes each component that reads one of them"` | A long title. [Q-4](#questions-to-the-owner) gives its look |

The InlineDiff components in the slot:

- InlineDiff A: `id: "diff-a"`, `file: "src/example.ts"`, `acceptLabel: "Accept"`, `rejectLabel: "Reject"`, `acceptAllLabel: "Accept all"`, `removedLabel: "Removed"`, `addedLabel: "Added"`.
- InlineDiff A has 1 hunk: `{ id: "h1", name: "Change 1 of 1", removed: ["const gap = 8;"], added: ["const gap = 13;"], decision: "pending" }`.
- InlineDiff B: the props of InlineDiff A, with `id: "diff-b"` and `file: "src/other.ts"`.
- InlineDiff B has 1 hunk: `{ id: "h1", name: "Change 1 of 1", removed: ["let count = 0;"], added: ["let count = 1;"], decision: "pending" }`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-5 gives one seal button for the most important button. Each `InlineDiff` has its own seal button "Accept all". A ReviewPanel with 2 files has 2 | A: the ReviewPanel has one seal button that accepts all changes, and each `InlineDiff` keeps quiet buttons only. This option changes A-1 and A-5. It needs a new `InlineDiff` prop that removes its seal button. B: each `InlineDiff` keeps its seal button, and the page shows one file at a time |
| Q-2 | A-1 does not say where the ReviewPanel opens from the quiet button of the `TaskCard` | A: it replaces the list of tasks in the main column. B: it opens under its `TaskCard` |
| Q-3 | No rule gives the type role of the title and the closed text | A: H4 for the title, Small for the closed text. B: Body for both |
| Q-4 | No rule says what a long title does | A: the title wraps. B: the title ends with an ellipsis. It needs a way to read the full text |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| open | state | A ReviewPanel whose review no commit has closed. It shows its changes |
| closed | state | A ReviewPanel whose review a commit has closed. It shows the closed text |
