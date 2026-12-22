---
description: "The spec of the InlineDiff: the removed and the added lines of a change in their place, with a quiet Accept and Reject for each hunk and one seal button to accept all."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# InlineDiff

Bottom line: an InlineDiff shows the lines that an agent removed and added in their place. The user accepts or rejects each hunk, or accepts all with one seal button.

## Purpose

- The user reviews a change of an agent where it sits, not in a separate view (A-1).
- A page uses it in a message of an agent, or in a `ReviewPanel`.
- The InlineDiff shows the file name, then each hunk. A hunk holds removed lines and added lines. A-1 calls a hunk a "part".
- Each hunk has 2 quiet buttons: Accept and Reject (A-1, A-5, K-1). The InlineDiff has one seal button, "Accept all" (A-5, K-1).
- The buttons are `Button` components. See [Button](Button.md) and [SQ-4](README.md#questions-to-the-owner).
- The InlineDiff does not change a file. It sends the events of the section "Props". The page does the change.
- A sign in front of each line says if it is removed or added. Colour is never the only sign.
- The InlineDiff writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the buttons in the order of the hunks. Enter and Space come from the native `button`.
- Screen reader: each hunk is a group with a name from the page. It reads the text of `removedLabel` or `addedLabel` once before each list of lines.
- The InlineDiff holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| file | The file name, in the mono font (A-5) |
| hunk | One group of changed lines, with a name, its own Accept and Reject. See [Proposed terms](#proposed-terms) |
| diff line | One removed line or one added line, in the mono font (T-1, A-5). See [Proposed terms](#proposed-terms) |
| sign | The character in front of a diff line: `-` for a removed line, `+` for an added line. See [Proposed terms](#proposed-terms) |
| accept | The quiet button of a hunk that accepts it |
| reject | The quiet button of a hunk that rejects it |
| accept all | The one seal button that accepts each hunk (A-5) |

The markup of a hunk:

- Each hunk is a `div` with `role="group"` and `aria-labelledby="{id}-{hunk id}-name"`.
- The first child of a hunk is a `VisuallyHidden` element with the id `{id}-{hunk id}-name`. It holds the `name` of the hunk.
- The removed lines come first, then the added lines. A list with no line is not rendered.
- Before each list, a `VisuallyHidden` element holds the text of `removedLabel` or `addedLabel`. A screen reader reads it once for each list, not before each line.
- Each list is an `ol` element. Each diff line is one `li` element.
- In each `li`, the sign is a `span` with `aria-hidden="true"`. A `code` element holds the text of the line.
- Accept and Reject come after the lists. Each has `aria-describedby="{id}-{hunk id}-name"`.
- The Button spec has no prop for `aria-describedby`. The Button must pass it on to its native `button`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `id` | `string`, required | None | The base of each id inside the InlineDiff. The InlineDiff makes no id of its own. The page makes the value unique |
| `file` | `string`, required | None | The file name |
| `hunks` | A list of `{ id, name, removed, added, decision }` | None, required | `id` is unique in the InlineDiff. `name` is the name of the hunk, for example "Change 2 of 3". `removed` and `added` are lists of strings. `decision` is `pending`, `accepted` or `rejected` |
| `acceptLabel` | `string`, required | None | The label of the button Accept |
| `rejectLabel` | `string`, required | None | The label of the button Reject |
| `acceptAllLabel` | `string`, required | None | The label of the seal button |
| `removedLabel` | `string`, required | None | The text for a screen reader, once before each list of removed lines |
| `addedLabel` | `string`, required | None | The text for a screen reader, once before each list of added lines |

- No contract of the core package exists yet. When it merges, the contract wins and this spec changes to match it.
- The values of `decision` are proposed terms. See [Proposed terms](#proposed-terms). [Q-4](#questions-to-the-owner) gives the look of `accepted` and `rejected`.

| Event | Payload | When |
|---|---|---|
| `accept` | `{ id }` of the hunk | The user chooses Accept of a hunk |
| `reject` | `{ id }` of the hunk | The user chooses Reject of a hunk |
| `acceptAll` | None | The user chooses "Accept all" |

Astro: a DOM `CustomEvent` that bubbles. Svelte: a callback prop `on<event>`. React: a callback prop `on<Event>`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| pending | `decision` is `pending` | Both quiet buttons of the hunk show (A-5, K-1) |
| accepted | `decision` is `accepted` | [Q-4](#questions-to-the-owner) gives the look |
| rejected | `decision` is `rejected` | [Q-4](#questions-to-the-owner) gives the look |
| hover | The pointer is over a button | The hover of the Button (K-2) |
| focus-visible | A button has the keyboard focus | The focus ring of the Button (L-4, K-2) |
| disabled | No hunk has the decision `pending` | The seal button is disabled: 40% opacity, no pointer (K-2) |

- The 4 agent states do not apply. The diff has no agent state of its own, and the page shows the `AgentState` of the task.
- The states pending, accepted and rejected are proposals. See [Proposed terms](#proposed-terms).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1, A-5 | The file name and each line |
| `type.code` | `--ui-type-code-*` | The code role of T-2 | T-2 | The file name and each line |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The lines and the file name |
| `color.surface` | `--ui-color-surface` | The card ground | C-1, C-2 | The ground of a hunk, only if Q-1 gives option A |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The quiet buttons, and the removed lines if Q-2 gives option A |
| `color.seal`, `color.on-seal` | `--ui-color-seal`, `--ui-color-on-seal` | The seal and the text on it | C-3, K-1, A-5 | The button "Accept all" |
| `color.agent.done-wash`, `color.agent.error-wash` | `--ui-color-agent-done-wash` and `--ui-color-agent-error-wash` | The washes of C-4 | C-4, K-5 | The added and the removed lines, only if Q-2 gives option B |
| `radius.card` | `--ui-radius-card` | 13 px | L-5, K-6 | The corners of a hunk, only if Q-1 gives option A |
| `space.5` | `--ui-space-5` | 21 px | L-3, K-6 | The padding of a hunk, only if Q-1 gives option A |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of a hunk, only if Q-1 gives option B. L-5 gives 8 px to a code block |
| `color.line` | `--ui-color-line` | The line colour | L-4 | The edge of a hunk, only if Q-1 gives option B |
| `space.3` | `--ui-space-3` | 8 px | L-1, K-1 | The gap between the buttons |

- With option B of Q-1, no rule gives the padding of a hunk. See [Q-6](#questions-to-the-owner).
- The InlineDiff has no motion token. No rule of M-3 gives it a transition.
- The seal button is for the one most important button (A-5). It is not a state colour.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `button` of the Button for each choice. Each hunk is a `div` with `role="group"`, named by its `name`. Accept and Reject point to that name with `aria-describedby` (WCAG 2.4.6). The lines are in `ol` lists. The sign and the text of `removedLabel` or `addedLabel` say removed or added, so colour is never the only sign. The sign has `aria-hidden="true"` |
| DS-2 | `color.text` on `color.surface` and on `color.page`: 16.29 and 17.66 to 1 in light mode, 15.12 and 16.44 to 1 in dark mode (C-5). Text on the quiet fill: 15.28 and 14.04 to 1 in light mode, 13.70 and 12.46 to 1 in dark mode (C-5). `color.on-seal` on `color.seal`: 4.97 to 1 in light mode and 5.44 to 1 in dark mode (C-5). Ink on the washes: 13.59 to 14.58 to 1 in light mode and 11.62 to 12.94 to 1 in dark mode (C-4). The test must compute the pairs of the lines on each wash if Q-2 gives option B |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, hover, focus-visible, disabled, focus ring, Button, VisuallyHidden and fixture. The terms hunk, diff line, sign, pending, accepted and rejected are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Each button shows a 2 px outline in `color.focus`, 2 px outside its edge, on `:focus-visible` (L-4, K-2). Never remove the outline |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The gap of 8 px between the buttons keeps the targets apart (K-1) |
| DS-7 | The InlineDiff has no transition of its own. The buttons keep the fade of 150 ms of K-2, and reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `id: "diff-1"`, `file: "src/example.ts"`, 2 hunks with `decision: "pending"` and the names "Change 1 of 2" and "Change 2 of 2" | A diff with 2 hunks, 2 quiet buttons for each hunk and one seal button |
| `single` | The same, with 1 hunk named "Change 1 of 1" | A diff with one hunk |
| `accepted` | The same as `default`, with `decision: "accepted"` on the first hunk | A hunk after Accept. [Q-4](#questions-to-the-owner) |
| `long` | 1 hunk with an added line of 120 characters | A long line. [Q-3](#questions-to-the-owner) gives its look |

- The labels of the fixtures are neutral words: "Accept", "Reject", "Accept all", "Removed" and "Added".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the ground or the edge of a hunk | A: the surface ground of a card, no border (K-6). B: no fill and a 1 px line in `color.line`, as a code block (L-4) |
| Q-2 | No rule gives the colour of a removed line and an added line. K-5 says a row with an error has no wash | A: the quiet fill of K-1 for both, the sign and a line through the removed text tell them apart. B: the wash of `done` for the added lines and the wash of `error` for the removed lines. This breaks K-5 for the removed lines. This option changes K-5 and C-4 |
| Q-3 | No rule says what a long line does | A: the line wraps. B: the hunk scrolls along its inline axis. The scroll area needs `tabindex="0"`, a name and the focus ring |
| Q-4 | A-1 does not say what a hunk shows after Accept or Reject. Each option needs 2 things. The focus moves to the next hunk. One message is read through a live region (`role="status"`) that is in the DOM from the start | A: the hunk shows the buttons as disabled, with the word of the decision from a prop. B: the hunk collapses to one line with the word. C: the page removes the hunk |
| Q-5 | A-5 gives one seal button for the most important button. A page with an InlineDiff and a `ChangePreview` has 2 | A: the page shows only one of them. B: "Accept all" is a quiet button when a seal button is in view (P-2). This option changes A-1 and A-5 |
| Q-6 | No rule gives the padding of a code block. Option B of Q-1 needs it | A: 13 px, the padding P of a control (L-3). B: 8 px, 2 steps in of a card (L-3, K-6) |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| hunk | anatomy | One group of changed lines of an InlineDiff, with its own Accept and Reject. A-1 calls it a part |
| diff line | anatomy | One removed line or one added line of an InlineDiff or a ChangePreview |
| sign | anatomy | The character in front of a diff line that says if the line is removed or added |
| pending | state | A hunk or a planned change that waits for the decision of the user |
| accepted | state | A hunk that the user accepted, or a planned change that the user applied |
| rejected | state | A hunk that the user rejected, or a planned change that the user discarded |
