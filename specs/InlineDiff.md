---
description: "The spec of the InlineDiff: the removed and the added lines of a change in their place, with a quiet Accept and Reject for each hunk, an Undo for each decided hunk and one seal button to accept all."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# InlineDiff

Bottom line: an InlineDiff shows the lines that an agent removed and added in their place. The user accepts or rejects each hunk, or accepts all with one seal button. Undo puts a decided hunk back, with no dialog first.

## Purpose

- The user reviews a change of an agent where it sits, not in a separate view (A-1).
- A page uses it in a message of an agent, or in a `ReviewPanel`.
- The InlineDiff shows the file name, then each hunk. A hunk holds the lines of one change. A-1 calls a hunk a "part".
- Each pending hunk has 2 quiet buttons: Accept and Reject (A-1, A-5, K-1). The InlineDiff has one seal button, "Accept all" (A-5, K-1).
- Each decided hunk, accepted or rejected, has a quiet button Undo (A-1, K-1, Q-7). Undo puts the hunk back: the hunk waits for the user again. No dialog asks first. This is the example of the principle "Prefer undo to a warning" (owner answer, 2026-12-22).
- Each button is a [Button](Button.md). Its `value` is the action that the behaviour `diffDecisions` reads as `data-value`: `accept`, `reject`, `undo` or `acceptAll`. See [SQ-4](README.md#questions-to-the-owner).
- The InlineDiff does not change a file. It sends the events of the section "Props". The page does the change.
- A sign in front of each line says if it is removed or added. A line through the text of a removed line is a second cue. Colour is never the only sign.
- A page shows one InlineDiff at a time. A page with an InlineDiff and a `ChangePreview` shows only one of them. So the page has one seal button (P-2, A-5, Q-5, owner answer 2026-12-22).
- A `ReviewPanel` shows one InlineDiff at a time, and each InlineDiff keeps its seal button. See [ReviewPanel](ReviewPanel.md) Q-1.
- The InlineDiff writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the buttons in the order of the hunks. Enter and Space come from the native `button`. A held Enter or Space does not repeat a decision, because the focus moves to a new button after each one.
- A hunk that has the focus shows the focus ring of L-4 on `:focus-visible`.
- The page can refuse a decision. Astro: the page calls `preventDefault()` on the event. Svelte and React: the page does not change the prop `decision`. Then nothing changes.
- If the page does not refuse it, the hunk shows its new state. Then the focus moves and the status region reads one message. The status message is the main message of the decision.
- Focus after Accept or Reject: the focus moves to the button Undo of the same hunk, the control that takes the place of the button that the user chose. Tab then goes on to the next hunk. If the markup of a hunk has no Undo button, the focus moves to Accept of the next pending hunk. If no hunk waits, the focus moves to the hunk, which has `tabindex="-1"`.
- Focus after Undo: the focus moves to the button Accept of the same hunk. The button Undo is gone, so the focus never stays on a removed button. This applies to a pointer click and to a key.
- Focus after "Accept all": the seal button is disabled, so the focus moves to the button Undo of the first hunk that "Accept all" accepted.
- After Undo the seal button is enabled again.
- Screen reader: it reads the word of each changed line, `texts.removed` or `texts.added`, before the text of the line (Q-8). It does not read the sign.
- The InlineDiff has one status region (`role="status"`). It is in the DOM from the start and is empty until the first decision. It is visually hidden: the hunk shows the word of its decision.
- Screen reader after Accept or Reject: the status region reads the word of the decision, `texts.accepted` or `texts.rejected`. Then it reads the button that has the focus: Undo, its word of the decision and the lines of the hunk.
- Screen reader after "Accept all": the status region reads `texts.allAccepted`.
- Screen reader after Undo: the status region reads `texts.undone`. Then it reads the button Accept and the lines of the hunk.
- The buttons are hidden until the behaviour `diffDecisions` binds, and its cleanup hides them again. After the bind, the behaviour watches the hunks. A hunk that the page adds later gets its buttons, and the seal button follows the hunks that wait. A page calls no update function.
- In print, the buttons do not show, because a page on paper has no action. The lines and the word of each decided hunk show.
- The InlineDiff makes a unique base for the ids inside it. A parity test does not compare the ids.
- The InlineDiff holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| file | The file name, in the mono font (A-5) |
| hunk | One group of changed lines. A pending hunk has its own Accept and Reject |
| diff line | One line of a hunk, in the mono font (T-1, A-5). Its `change` is `same`, `added` or `removed`. A removed line and an added line have the quiet fill of K-1. The text of a removed line has a line through it. A long line wraps (Q-2, Q-3) |
| sign | The character in front of a diff line: `-` for a removed line, `+` for an added line. A line with `change: "same"` has no sign text |
| accept | The quiet button of a hunk that accepts it |
| reject | The quiet button of a hunk that rejects it |
| word of the decision | The text of `texts.accepted` or `texts.rejected` in a hunk with a `decision`. It shows in place of Accept and Reject |
| undo | The quiet button of a decided hunk that puts the hunk back. It shows after the word of the decision, in place of Accept and Reject (K-1, Q-7) |
| status region | The visually hidden region with `role="status"` that reads one message after each decision |
| accept all | The one seal button that accepts each hunk (A-5) |

The markup of a hunk:

- Each hunk is a `div` with no ARIA role.
- The lines of a hunk are one `ol` element with `role="list"`, in the order of `hunks[].lines`. Each diff line is one `li` element. The role keeps the list for a screen reader when the style removes the list marks.
- Each hunk has `tabindex="-1"`, so the focus can move to it when no button of the hunk is left.
- The word of the decision is outside the row of buttons. A page with no script shows the word, and hides only the buttons until the behaviour binds (JS-1).
- The id of the `ol` comes from the base of the InlineDiff and the `id` of the hunk.
- In each `li`, the sign is a `span` with `aria-hidden="true"`. In a removed or an added line, a visually hidden `span` holds `texts.removed` or `texts.added` (Q-8). A `code` element holds the text of the line.
- Accept and Reject come after the list. Each has `aria-describedby` with the id of the `ol` of its hunk.
- The word of the decision and Undo come after the list of a decided hunk. The word is a `span` with an id. Undo has `aria-describedby` with the id of the word, then the id of the `ol` of its hunk. A screen reader reads the decision, then the lines that Undo puts back (WCAG 2.4.6, 4.1.2).
- Accept, Reject and Undo give these ids to the Button with the prop `describedBy`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `file` | `string`, required | None | The file name |
| `hunks` | A list of `{ id, lines, decision }` | None, required | The hunks of the change, in their order |
| `hunks[].id` | `string`, required | None | The id of the hunk. It is unique in the InlineDiff, and it can be a hunk header such as `@@ -1,4 +1,6 @@`: no id in the HTML uses it |
| `hunks[].lines` | A list of `{ change, text }`, required | None | The lines of the hunk, in their order |
| `hunks[].lines[].change` | `same`, `added` or `removed`, required | None | The change of the line. It sets the sign |
| `hunks[].lines[].text` | `string`, required | None | The text of the line, with no sign |
| `hunks[].decision` | `accepted` or `rejected` | None | The decision of the user. A hunk with no `decision` waits for the user |
| `texts` | `{ accept, reject, acceptAll, undo, accepted, rejected, allAccepted, undone, removed, added }` | None, required | The texts of the buttons, the words of the decisions, the messages of the status region and the hidden words of the lines |
| `texts.accept` | `string`, required | None | The label of the button Accept |
| `texts.reject` | `string`, required | None | The label of the button Reject |
| `texts.acceptAll` | `string`, required | None | The label of the seal button |
| `texts.undo` | `string`, required | None | The label of the button Undo |
| `texts.accepted` | `string`, required | None | The word of the decision of an accepted hunk, and the message after Accept |
| `texts.rejected` | `string`, required | None | The word of the decision of a rejected hunk, and the message after Reject |
| `texts.allAccepted` | `string`, required | None | The message after "Accept all" |
| `texts.undone` | `string`, required | None | The message after Undo |
| `texts.removed` | `string`, required | None | The visually hidden word of a removed line (Q-8) |
| `texts.added` | `string`, required | None | The visually hidden word of an added line (Q-8) |

- The core contract of the InlineDiff gives these props. The contract wins. When it changes, this spec changes to match it.
- The core contract gives the names of the 4 events in `inlineDiffEvents`, and `inlineDiffProblems` lists the props that the InlineDiff cannot show: no hunk, 2 hunks with one `id`, an empty `file`, or an empty text.
- The values of `decision` are the approved terms accepted and rejected. [Q-4](#questions-to-the-owner) gives their look.

| Event | Payload | When |
|---|---|---|
| `accept` | `{ id }` of the hunk | The user chooses Accept of a hunk |
| `reject` | `{ id }` of the hunk | The user chooses Reject of a hunk |
| `acceptAll` | None | The user chooses "Accept all" |
| `undo` | `{ id }` of the hunk | The user chooses Undo of a decided hunk. The hunk waits again, and the page removes the `decision` of the hunk |

Each event is a DOM `CustomEvent`. Svelte and React also have a callback prop for it. See [Events](README.md#events).

## States

| State | When it applies | Look and rule |
|---|---|---|
| pending | The hunk has no `decision` | Both quiet buttons of the hunk show (A-5, K-1) |
| accepted | `decision` is `accepted` | The word of the decision and the quiet button Undo show in place of Accept and Reject. The lines stay (Q-4) |
| rejected | `decision` is `rejected` | The word of the decision and the quiet button Undo show in place of Accept and Reject. The lines stay (Q-4, Q-7) |
| hover | The pointer is over a button | The hover of the Button (K-2) |
| focus-visible | A button has the keyboard focus | The focus ring of the Button (L-4, K-2) |
| disabled | Each hunk has a `decision` | The seal button is disabled: 40% opacity, no pointer (K-2). After Undo, a hunk waits again, so the seal button is not disabled |

- The 4 agent states do not apply. The diff has no agent state of its own, and the page shows the `AgentState` of the task.
- The states pending, accepted, rejected and decided are approved terms (owner answer 2026-12-22).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1, A-5 | The file name and each line |
| `type.code.*` | `--ui-type-code-*` | The code role of T-2 | T-2 | The file name and each line |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The lines, the line through a removed text, and the file name |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The quiet buttons Accept, Reject and Undo, and the removed and the added lines (Q-2) |
| `color.seal`, `color.on-seal` | `--ui-color-seal`, `--ui-color-on-seal` | The seal and the text on it | C-3, K-1, A-5 | The button "Accept all" |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of a hunk (Q-1). L-5 gives 8 px to a code block |
| `color.line` | `--ui-color-line` | The line colour | L-4 | The edge of a hunk (Q-1) |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-6 | The padding of a hunk: the padding of a code block, the padding P of a control (Q-1, Q-6). The gap between the file name, the hunks and "Accept all" (Q-11) |
| `space.3` | `--ui-space-3` | 8 px | L-1, K-1 | The gap between the buttons, the width of the sign and the inline padding of a diff line |
| `space.2` | `--ui-space-2` | 5 px | L-3 | The gap between the sign and the text of a diff line, 2 steps in |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The word of the decision and the buttons |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge of a hunk (Q-1) |
| `color.muted`, `type.small.*` | `--ui-color-muted`, `--ui-type-small-*` | The muted ink, the Small role of T-2 | C-1, C-2, T-2 | The word of the decision (Q-4) |

- A same line has no fill of its own. The removed and the added lines have the same fill. The sign and the line through tell them apart (Q-2).
- The InlineDiff has no motion token. No rule of M-3 gives it a transition.
- The seal button is for the one most important button (A-5). It is not a state colour.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `button` of the Button for each choice. Each hunk is a `div` with no ARIA role. Accept, Reject and Undo point to the lines of their hunk with `aria-describedby`, and Undo also to the word of the decision (WCAG 2.4.6). The focus moves to the control that takes the place of a removed button (WCAG 2.4.3). The status region reads one message for each decision (WCAG 4.1.3). The lines are in `ol` lists. The sign and the line through a removed text say removed or added, so colour is never the only sign. A screen reader reads the hidden word of each changed line, not the sign (Q-8) |
| DS-2 | `color.text` on `color.surface` and on `color.page`: 16.29 and 17.66 to 1 in light mode, 15.12 and 16.44 to 1 in dark mode (C-5). Text on the quiet fill: 15.28 and 14.04 to 1 in light mode, 13.70 and 12.46 to 1 in dark mode (C-5). These pairs cover the quiet buttons and the removed and the added lines. `color.on-seal` on `color.seal`: 4.97 to 1 in light mode and 5.44 to 1 in dark mode (C-5). `color.muted`, for the word of the decision, on `color.page` and on `color.surface`: 6.09 and 5.62 to 1 in light mode, 5.54 and 5.10 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, hover, focus-visible, disabled, focus ring, Button, fixture, hunk, diff line, sign, undo, word of the decision, status region, pending, accepted, rejected and decided of `vocabulary.csv` (owner answer 2026-12-22). The prop names `allAccepted` and `undone` name the messages of the status region |
| DS-5 | Each button shows a 2 px outline in `color.focus`, 2 px outside its edge, on `:focus-visible` (L-4, K-2). Never remove the outline |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The gap of 8 px between the buttons keeps the targets apart (K-1) |
| DS-7 | The InlineDiff has no transition of its own. The buttons keep the fade of 150 ms of K-2, and reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `file: "src/report.ts"`, 1 hunk `h1` with no `decision` and 2 lines: `removed`, `added` | A diff with one hunk, 2 quiet buttons and one seal button |
| `decided` | `file: "src/report.ts"`, hunk `h1` with 1 `added` line and `decision: "accepted"`, hunk `h2` with 1 `removed` line and `decision: "rejected"` | A hunk after Accept and a hunk after Reject, each with Undo (Q-4, Q-7) |
| `long` | `file: "src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts"`, 6 hunks `h1` to `h6` with no `decision`, each with a `removed` line and an `added` line | A long file name and many hunks. A long line wraps (Q-3) |

- Each fixture has `texts: { accept: "Accept", reject: "Reject", acceptAll: "Accept all", undo: "Undo", accepted: "Accepted", rejected: "Rejected", allAccepted: "All changes accepted", undone: "Undone", removed: "Removed", added: "Added" }`.
- The fixture `decided` shows Undo on the hunks `h1` and `h2`. A story presses Enter on Undo and checks that the focus is on Accept of `h1` and that the status region reads "Undone".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gives the ground or the edge of a hunk | Owner answer, 2026-12-22: option B. No fill and a 1 px line in `color.line`, corners of 8 px and a padding of 13 px, as a code block (L-4, L-5) |
| Q-2 | Closed. No rule gives the colour of a removed line and an added line. K-5 says a row with an error has no wash | Owner answer, 2026-12-22: option A. The removed and the added lines both have the quiet fill of K-1 (`color.fill.quiet`). The sign and a line through the removed text tell them apart |
| Q-3 | Closed. No rule says what a long line does | Owner answer, 2026-12-22: option A. The line wraps |
| Q-4 | Closed. A-1 does not say what a hunk shows after Accept or Reject | Owner answer, 2026-12-22: option A. The word of the decision (Small, muted) and the button Undo show in place of Accept and Reject. The lines stay |
| Q-5 | Closed. A-5 gives one seal button for the most important button. A page with an InlineDiff and a `ChangePreview` has 2 | Owner answer, 2026-12-22: option A. The page shows only one of them, so it has one seal button (P-2, A-5) |
| Q-6 | Closed. No rule gives the padding of a code block. Option B of Q-1 needs it | Owner answer, 2026-12-22: option A. 13 px (`space.4`), the padding P of a control (L-3) |
| Q-7 | Closed. The owner answer on Undo names an accepted hunk. No rule says if a rejected hunk has Undo | Owner answer, 2026-12-22: option A. Each hunk with a `decision`, accepted or rejected, has Undo |
| Q-8 | Closed. A screen reader may skip the signs `-` and `+` (WCAG 1.3.1) | Owner answer, 2026-12-22: option A. The contract adds `texts.removed` and `texts.added`, read as visually hidden text in each changed line |
| Q-9 | Closed. Accept, Reject and Undo of each hunk have the same name | Owner answer, 2026-12-22: option B. The description of each button tells the hunks apart. A hunk has no group name |
| Q-10 | Closed. Undo: text only, or an icon and text (M-1)? | Owner answer, 2026-12-22: option A. Text only, as Accept and Reject |
| Q-11 | Closed. The gap between the file name, the hunks and "Accept all" | Owner answer, 2026-12-22: option A. 13 px (`space.4`), between blocks (K-6) |
