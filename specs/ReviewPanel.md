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
- Each file of an open review is a quiet button (K-1, Q-6). The button of the file in view has `aria-current="true"` and the ink fill of a `plain` Button that is turned on (K-1). This is the state `current` (Q-9). A file button sends the event `showFile` with its file. The page then puts the `InlineDiff` of that file in the slot `changes`.
- The changes are `InlineDiff` components in the slot `changes`. After the user accepts a change, the page asks nothing more. The ReviewPanel opens no `dialog`.
- The page shows one file at a time: the slot `changes` holds one `InlineDiff`. Each `InlineDiff` keeps its seal button "Accept all". So the page has one seal button (P-2, A-5, Q-1). The user moves to another file with its file button (Q-6).
- A commit closes the review. The user chooses the commit button, and the ReviewPanel sends the event `commit`. If the page does not refuse the event, the ReviewPanel closes. A page that must wait for its commit refuses the event, then closes the panel when the commit is done: Astro calls `closeReviewPanel` of the behaviour `reviewFlow`, and Svelte and React set the prop `closed`.
- The commit button is a quiet button (K-1).
- In print, the commit button does not show, because a page on paper has no action. The file buttons show, because they hold the file names and the counts of the lines.
- A closed ReviewPanel shows the text of `closedLabel`. It does not render the slot `changes` or the commit button.
- The ReviewPanel does not change a file. It sends 2 events of its own: `showFile` and `commit`. Each `InlineDiff` sends its events to the page.
- The ReviewPanel writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the file buttons, then the buttons of the changes in their order, then to the commit button. The panel is not a control. After a file button, the focus stays on it.
- Focus: when the page opens the panel, the focus moves to the panel heading. When the page removes the panel, the page returns the focus to the review button of the `TaskCard`.
- Screen reader: it reads the heading, the files, then the changes. The element with `role="status"` is always in the DOM. It is empty while the review is open.
- When the review closes, the ReviewPanel first moves the focus to its heading, if the focus was in the panel, because the commit button is not rendered. Then, on the next frame, the text of `closedLabel` fills the `role="status"` element, so a screen reader reads the heading and then the closed text. When the focus is in another part of the page, the focus stays there.
- The heading has `tabindex="-1"`, so a script can move the focus to it. Tab does not stop on it.
- The ReviewPanel holds no fixed text. Each text comes from a prop or a slot.

## Anatomy

| Part | Definition |
|---|---|
| title | The heading of the review, from the prop `task`. A long title wraps with the line height of its type role (T-2, Q-3), and the ReviewPanel grows in height (Q-4) |
| files | The list of the changed files, from the prop `files`. Each file name is in the mono font (T-1). In an open review, each file is a quiet file button |
| changes | The slot with the `InlineDiff` of one changed file at a time (Q-1) |
| commit | The quiet button that commits the changes, with the prop `commitLabel` (K-1) |
| closed text | The text that replaces the changes after the commit, from the prop `closedLabel`. It is in the element with `role="status"` |

- The padding is 21 px and the corners are 13 px (A-5, K-6).
- The ReviewPanel has no fill of its own for the changes. The `InlineDiff` gives its own look.
- The slot `changes` has one form in each library. Astro: the named slot `changes`. Svelte: the snippet `changes`. React: the prop `changes`, a React node.
- The ReviewPanel does not render the slot `changes` and the commit button when `closed` is `true`.
- The files are one `ul` element with `role="list"`, before the slot `changes`. Each `li` holds the file name in a `code` element, then `+` and the count of added lines, then `-` and the count of removed lines.
- The signs `+` and `-` have `aria-hidden="true"`. A visually hidden word from `addedText` or `removedText` comes before each count, as in the lines of the `InlineDiff` (InlineDiff Q-8). A screen reader reads "src/report.ts Added 4 Removed 1".
- In an open review, each `li` holds a file button with `hidden` and the same text in a `span`. The behaviour `reviewFlow` shows the buttons and hides the texts when it binds (JS-1). With no script, the user sees the files as text.
- Each button is a [Button](Button.md). The behaviour `reviewFlow` reads its `value` as `data-value`: the file name for a file button, and `commit` for the commit button. The place of the button tells the 2 kinds apart, so a file with the name `commit` is still a file.
- A file button has the props `current` and `hidden`. Its slot `labelContent` holds the file name and the counts, and its `label` holds the same words as plain text: "src/report.ts Added 4 Removed 1".
- The ink fill of the file in view stays in the ReviewPanel style, because the Button does not style `aria-current`.
- A file name that is too long for one line wraps in its button (Q-8). The button has 3 px (`space.1`) of padding at the top and the bottom, so the text does not touch its edge. A button with one line stays 34 px high.
- The status region holds no text in an open review. Then it takes no place in the layout of the card.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `task` | `string`, required | None | The task of the review. It is the text of the heading |
| `files` | A list of `{ file, added, removed }` | None, required | The changed files of the task, in their order. The list has 1 file or more |
| `files[].file` | `string`, required | None | The file name |
| `files[].added` | `number`, required | None | The count of added lines in the file |
| `files[].removed` | `number`, required | None | The count of removed lines in the file |
| `currentFile` | `string` | The first file | The file whose changes are in the slot `changes`. It is one of `files[].file` |
| `closed` | `boolean` | `false` | A commit closed the review |
| `commitLabel` | `string`, required | None | The label of the quiet commit button |
| `addedText` | `string`, required | None | The spoken word before the count of added lines of a file, such as "Added". It is visually hidden |
| `removedText` | `string`, required | None | The spoken word before the count of removed lines of a file, such as "Removed". It is visually hidden |
| `closedLabel` | `string`, required | None | The text that fills the `role="status"` element when `closed` is `true`. See [Q-5](#questions-to-the-owner) |

| Event | Payload | When |
|---|---|---|
| `showFile` | `{ file }` | The user chooses a file button. The event can be cancelled |
| `commit` | None | The user chooses the commit button. The event can be cancelled |

Each event is a DOM `CustomEvent`. Svelte and React also have a callback prop for it. See [Events](README.md#events).

- The core contract of the ReviewPanel gives these props. The contract wins. When it changes, this spec changes to match it.
- The core contract has `closedLabel` (owner answer to Q-5, 2026-12-22) and `currentFile` (Q-6). It gives the names of the 2 events in `reviewPanelEvents`, and `reviewPanelProblems` lists an empty text, an empty list of files, a `currentFile` that is not in `files`, and a file name that is empty or shows more than once. It also lists a count that is not a whole number of 0 or more.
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
| `space.4` | `--ui-space-4` | 13 px | K-6, L-1 | The gap between the heading, the files, the changes, the commit button and the closed text (Q-7) |
| `space.3` | `--ui-space-3` | 8 px | K-1, L-3 | The gap between the file buttons, and between the name and the counts of a file |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The commit button and the file buttons, quiet buttons (Q-1, Q-6) |
| `color.text`, `color.page` | `--ui-color-text`, `--ui-color-page` | Ink, and the page colour | K-1, C-2 | The ink fill and its text, for the button of the file in view, as a pressed Button. In forced colours, the fill and the text have the system colours of a selected text, the edge is `ButtonBorder` and the focus ring is `CanvasText` |
| `radius.large` | `--ui-radius-large` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The text of `closedLabel` |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The title and the closed text |
| `font.mono`, `type.code.*` | `--ui-font-mono`, `--ui-type-code-*` | Fragment Mono, the code role of T-2 | T-1, T-2 | The file names of the files list |
| `focus.width`, `focus.offset`, `color.focus` | `--ui-focus-width`, `--ui-focus-offset`, `--ui-color-focus` | 2 px, 2 px, the focus colour | L-4, K-2 | The focus ring of the heading when the behaviour moves the focus to it |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px, ink in print | C-8, K-6, L-4 | The edge of the card in print |
| `type.h4.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the closed text (Q-3) |

- The card has no border on the screen (A-5, K-6). In print, the surface is the paper, so the card has a 1 px edge inside its size (C-8). The ReviewPanel has no motion token.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `section` with `aria-labelledby` and an `h3` heading. The heading has `tabindex="-1"`. The files are a `ul` list. The file buttons and the commit button are Buttons, so each is a native `button` element. The button of the file in view has `aria-current="true"` for a screen reader. Its ink fill and its page-colour text are the visible sign (K-1, C-8, WCAG 1.4.1). The ink fill has 14.09:1 to the quiet fill of the other file buttons in light mode. The story checks 3:1 or more to the quiet fill and to the surface in each mode (WCAG 1.4.11). The panel has no ARIA role of its own. The element with `role="status"` is always rendered, and the closed text fills it. The ReviewPanel opens no `dialog`, so it never traps the focus |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). Text on the quiet fill on the surface, for the commit button and the file buttons: 14.04 to 1 in light mode and 12.46 to 1 in dark mode (C-5). `color.page` on `color.text`, for the button of the file in view: 17.66 to 1 in light mode and 16.44 to 1 in dark mode (C-5). The text needs 4.5:1. The pairs of the `InlineDiff` are in its spec |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, fixture and the names of the other specs. The names `changes`, `files`, `commit` and `closed text` of the anatomy are not new terms: they name a slot and the parts of this component. The states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The panel has no focus ring. The buttons inside it show their own ring, and the heading shows the ring when the behaviour moves the focus to it (L-4, K-2) |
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
| `commit` | As `default`. The test accepts all changes and presses the commit button | The closed panel after the commit, with the focus on the title |

- Each fixture has `closedLabel: "Committed"`, `addedText: "Added"` and `removedText: "Removed"`.
- The story `Single` builds the case `single`, and the story `Commit` builds the case `commit`.

The InlineDiff components in the slot:

- InlineDiff A: `file: "src/report.ts"`, the `texts` of the InlineDiff fixtures (see [InlineDiff](InlineDiff.md), section "Fixtures").
- InlineDiff A has 1 hunk: `{ id: "h1", lines: [{ change: "removed", text: "  return orders.length;" }, { change: "added", text: "  return orders.filter(isOpen).length;" }] }`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-5 gives one seal button for the most important button. Each `InlineDiff` has its own seal button "Accept all". A ReviewPanel with 2 files has 2 | Owner answer, 2026-12-22: option B. Each `InlineDiff` keeps its seal button, and the page shows one file at a time. The commit button is quiet (K-1) |
| Q-2 | Closed. A-1 does not say where the ReviewPanel opens from the quiet button of the `TaskCard` | Owner answer, 2026-12-22: option A. It replaces the list of tasks in the main column. The page does this |
| Q-3 | Closed. No rule gives the type role of the title and the closed text | Owner answer, 2026-12-22: option A. The title is H4 of T-2 (`type.h4.*`), and the closed text is Small (`type.small.*`) |
| Q-4 | Closed. No rule says what a long title does | Owner answer, 2026-12-22: option A. The title wraps with the line height of its type role (T-2), and the ReviewPanel grows in height |
| Q-5 | Closed. The core contract has no `closedLabel`. Does the spec keep the prop? | Owner answer, 2026-12-22: the spec keeps `closedLabel`, and the core contract adds it |
| Q-6 | Closed. Q-1 shows one file at a time. No rule says how the user moves to another file | Owner answer, 2026-12-22: option B. Each file of the files list is a quiet button (K-1) that sends the event `showFile` with its file |
| Q-7 | Closed. No rule gives the gap between the heading, the files, the changes and the commit button | Owner answer, 2026-12-22: option A. 13 px (`space.4`), between blocks of a card (K-6) |
| Q-8 | Closed. No rule says what a file button does when its file name is too long for one line | Owner answer, 2026-12-22: option B. The name wraps, as the title does (Q-4), and the button has 3 px (`space.1`) of padding at the top and the bottom |
| Q-9 | Closed. The approved state `current` named only a Link to the page that the user reads | Owner answer, 2026-12-22: option A. `current` also names the item of a set that is in view, so the file button of the file in view has `aria-current="true"` |
| Q-10 | Closed. A screen reader may not hear that the changes in the slot changed after a file button | Owner answer, 2026-12-22: option A. The page announces the new file in its own `role="status"` element when the new `InlineDiff` is ready |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| open | state | A ReviewPanel whose review no commit has closed. It shows its changes |
| closed | state | A ReviewPanel whose review a commit has closed. It shows the closed text |
