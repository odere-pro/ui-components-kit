---
description: "The spec of the InlineDiff: the removed and the added lines of a change in their place, with a quiet Accept and Reject for each hunk, an Undo for each decided hunk and one seal button to accept all."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# InlineDiff

Bottom line: an InlineDiff shows the lines that an agent removed and added in their place. The user accepts or rejects each hunk, or accepts all with one seal button. Undo puts a decided hunk back, with no dialog first. A count tells how many parts the user reviewed.

## Purpose

- The user reviews a change of an agent where it sits, not in a separate view (A-1).
- A page uses it in a message of an agent, or in a `ReviewPanel`.
- The InlineDiff shows the file name, then each hunk. A hunk holds the lines of one change. A-1 calls a hunk a "part".
- Each pending hunk has 2 quiet buttons: Accept and Reject (A-1, A-5, K-1). The InlineDiff has one seal button, "Accept all" (A-5, K-1).
- Each decided hunk, accepted or rejected, has a quiet button Undo (A-1, K-1, Q-7). Undo puts the hunk back: the hunk waits for the user again. No dialog asks first. This is the example of the principle "Prefer undo to a warning" (owner answer, 2026-12-22).
- Each button is a [Button](Button.md). Its `value` is the action that the behaviour `diffDecisions` reads as `data-value`: `accept`, `reject`, `undo` or `acceptAll`. See [SQ-4](README.md#questions-to-the-owner).
- The InlineDiff does not change a file. It sends the events of the section "Props". The page does the change.
- A sign in front of each line says if it is removed or added. A removed line is on the error wash with a line through it, and an added line is on the done wash. Colour is never the only sign (A-5).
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
- Screen reader after Accept or Reject: the status region reads the word of the decision, `texts.accepted` or `texts.rejected`, then the count, for example "Accepted. 2 of 3 parts reviewed". Then it reads the button that has the focus: Undo, its word of the decision and the lines of the hunk.
- Screen reader after "Accept all": the status region reads `texts.allAccepted`, then the count.
- Screen reader after Undo: the status region reads `texts.undone`, then the count. Then it reads the button Accept and the lines of the hunk.
- The buttons are hidden until the behaviour `diffDecisions` binds, and its cleanup hides them again. After the bind, the behaviour watches the hunks. A hunk that the page adds later gets its buttons, and the seal button follows the hunks that wait. A page calls no update function.
- In print, the buttons do not show, because a page on paper has no action. The lines and the word of each decided hunk show.
- The behaviour writes the count again after each decision and each Undo, and when the page adds or removes a hunk. The count is not a live region: only the status region reads it, so a screen reader hears it once.
- The InlineDiff makes a unique base for the ids inside it. A parity test does not compare the ids.
- The InlineDiff holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| file | The file name, in the mono font, muted (A-5). It shows 1 time, in the line of the first hunk (Q-12) |
| line of a hunk | The line above the diff lines of a hunk. The file name is at the start side. Accept and Reject, or the word of the decision and Undo, are at the end side (A-5) |
| hunk | One group of changed lines. A pending hunk has its own Accept and Reject |
| box | The box of the diff lines of a hunk: `color.side`, a 1 px line in `color.line` and corners of 8 px |
| diff line | One line of a hunk, in the mono font (T-1, A-5). Its `change` is `same`, `added` or `removed`. A removed line is on the error wash of C-4 and has a line through its code. The line leaves the sign free, so the sign stays clear (A-5). An added line is on the done wash of C-4. A same line is muted (A-5). A long line wraps (Q-2, Q-3) |
| swatch | The small square in front of a colour value in a diff line, in the colour of the value (A-6). It is an `svg` with `aria-hidden="true"`. [ChangePreview](ChangePreview.md#colour-values) tells which text is a colour value |
| sign | The character in front of a diff line: `-` for a removed line, `+` for an added line. A line with `change: "same"` has no sign text. Its column is 2 characters wide, so it grows with the text (WCAG 1.4.4) |
| accept | The quiet button of a hunk that accepts it, with a check icon of 16 px (A-5, M-1) |
| reject | The quiet button of a hunk that rejects it, with a dismiss icon of 16 px (A-5, M-1) |
| word of the decision | The text of `texts.accepted` or `texts.rejected` in a hunk with a `decision`. It shows in place of Accept and Reject |
| undo | The quiet button of a decided hunk that puts the hunk back. It shows after the word of the decision, in place of Accept and Reject (K-1, Q-7) |
| status region | The visually hidden region with `role="status"` that reads one message after each decision |
| count | The number of the reviewed parts, from `texts.count`. Small role, muted. It sits under a 1 px line, at the start side (A-5) |
| accept all | The one seal button that accepts each hunk, with a check icon of 16 px. It sits under the same line, at the end side (A-5) |

The markup of a hunk:

- Each hunk is a `div` with no ARIA role.
- The lines of a hunk are one `ol` element with `role="list"`, in the order of `hunks[].lines`. Each diff line is one `li` element. The role keeps the list for a screen reader when the style removes the list marks.
- Each hunk has `tabindex="-1"`, so the focus can move to it when no button of the hunk is left.
- The word of the decision is outside the row of buttons. A page with no script shows the word, and hides only the buttons until the behaviour binds (JS-1).
- The id of the `ol` comes from the base of the InlineDiff and the `id` of the hunk.
- In each `li`, the sign and a space are a `span` with `aria-hidden="true"`. The sign has a column of 2 characters, so the text of each line starts at the same place. In a removed or an added line, a visually hidden `span` holds `texts.removed` or `texts.added` (Q-8). A `code` element holds the text of the line.
- The line of a hunk comes before its list, so the order for a keyboard and a screen reader is the order on the page. Accept and Reject are in it. Each has `aria-describedby` with the id of the `ol` of its hunk.
- The word of the decision and Undo are in the line of a decided hunk. The word is a `span` with an id. Undo has `aria-describedby` with the id of the word, then the id of the `ol` of its hunk. A screen reader reads the decision, then the lines that Undo puts back (WCAG 2.4.6, 4.1.2).
- Accept, Reject and Undo give these ids to the Button with the prop `describedBy`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `file` | `string`, required | None | The file name |
| `hunks` | A list of `{ id, lines, decision }` | None, required | The hunks of the change, in their order |
| `hunks[].id` | `string`, required | None | The id of the hunk. It is unique in the InlineDiff, and it can be a hunk header such as `@@ -1,4 +1,6 @@`: no id in the HTML uses it |
| `hunks[].lines` | A list of `{ change, text }`, required | None | The lines of the hunk, in their order |
| `hunks[].lines[].change` | `same`, `added` or `removed`, required | None | The change of the line. It sets the sign |
| `hunks[].lines[].text` | `string`, required | None | The text of the line, with no sign. An empty text is an empty line |
| `hunks[].decision` | `accepted` or `rejected` | None | The decision of the user. A hunk with no `decision` waits for the user |
| `reviewedBefore` | `number`, a whole number of 0 or more | 0 | The number of parts of the same change that the user reviewed before, and that the InlineDiff does not show. The count adds them to the 2 numbers (Q-13) |
| `texts` | `{ accept, reject, acceptAll, undo, accepted, rejected, allAccepted, undone, removed, added, count }` | None, required | The texts of the buttons, the words of the decisions, the messages of the status region, the hidden words of the lines and the count |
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
| `texts.count` | `string` | None: no count and no line above "Accept all" show | The count of the reviewed parts, for example "{reviewed} of {total} parts reviewed". It holds `{reviewed}` and `{total}`. Give it on each page: A-5 asks for the count |

- The core contract of the InlineDiff gives these props. The contract wins. When it changes, this spec changes to match it.
- The core contract gives the names of the 4 events in `inlineDiffEvents`, and `inlineDiffProblems` lists the props that the InlineDiff cannot show: no hunk, a hunk with no line, an empty `id` or 2 hunks with one `id`, an empty `file`, an empty text, a count with no `{reviewed}` or no `{total}`, or a `reviewedBefore` that is not a whole number of 0 or more.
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
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-4 | The removed and the added lines, and the line through a removed line |
| `color.agent.error-wash`, `color.agent.done-wash` | `--ui-color-agent-error-wash`, `--ui-color-agent-done-wash` | The 2 washes of C-4 | C-4, A-5 | The ground of a removed line and of an added line (Q-2) |
| `color.side` | `--ui-color-side` | The side ground | C-1, C-2 | The fill of the box (Q-14) |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The quiet buttons Accept, Reject and Undo |
| `color.muted`, `color.page`, `color.track` | `--ui-color-muted`, `--ui-color-page`, `--ui-color-track` | The edge, and the 2 colours of the check pattern | A-6, C-1, C-2 | The swatch. Its fill is the colour value of the line, not a token |
| `space.4`, `space.2` | `--ui-space-4`, `--ui-space-2` | 13 px and 5 px | A-6, L-1 | The size of the swatch, and the space to its value |
| `color.seal`, `color.on-seal` | `--ui-color-seal`, `--ui-color-on-seal` | The seal and the text on it | C-3, K-1, A-5 | The button "Accept all" |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of the box (Q-1). L-5 gives 8 px to a code block |
| `color.line` | `--ui-color-line` | The line colour | L-4, A-5 | The edge of the box (Q-1) and the line above the count |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-6 | The side padding of a diff line, with the 1 px edge in it (Q-6). The space between the line and the count. With `space.2`, the gap of 13 px between 2 hunks (Q-11) |
| `space.3` | `--ui-space-3` | 8 px | L-1, K-1 | The gap between the word of the decision and Undo, between the line of a hunk and its box, and between the last box and the line above the count (Q-11) |
| `space.2` | `--ui-space-2` | 5 px | L-1, A-5 | The gap between Accept and Reject (Q-11). The space that makes the gap between 2 hunks 13 px and not 8 px (Q-11) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The word of the decision and the buttons |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge of the box (Q-1) and the line above the count |
| `color.muted`, `type.small.*` | `--ui-color-muted`, `--ui-type-small-*` | The muted ink, the Small role of T-2 | C-1, C-2, T-2, A-5 | The file name, a same line, the count and the word of the decision (Q-4) |

- A same line has no fill of its own. The sign and the line through also tell a removed line and an added line apart, so the wash is not the only cue (Q-2).
- The InlineDiff has no motion token. No rule of M-3 gives it a transition.
- The seal button is for the one most important button (A-5). It is not a state colour.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `button` of the Button for each choice. Each hunk is a `div` with no ARIA role. Accept, Reject and Undo point to the lines of their hunk with `aria-describedby`, and Undo also to the word of the decision (WCAG 2.4.6). The focus moves to the control that takes the place of a removed button (WCAG 2.4.3). The status region reads one message for each decision (WCAG 4.1.3). The lines are in `ol` lists. The sign and the line through a removed line say removed or added, so colour is never the only sign. A screen reader reads the hidden word of each changed line, not the sign (Q-8) |
| DS-2 | `color.text` on `color.surface` and on `color.page`: 16.29 and 17.66 to 1 in light mode, 15.12 and 16.44 to 1 in dark mode (C-5). Text on the quiet fill: 15.28 and 14.04 to 1 in light mode, 13.70 and 12.46 to 1 in dark mode (C-5). These pairs cover the quiet buttons. `color.text` on the error wash and on the done wash: 13.59 and 14.58 to 1 in light mode, 12.94 and 11.62 to 1 in dark mode (C-4). `color.muted` on `color.side`, for a same line: 5.62 to 1 in light mode and 5.84 to 1 in dark mode (C-5). `color.muted`, for the edge of a swatch, on the error wash and on the done wash: 4.69 and 5.03 to 1 in light mode, 4.36 and 3.92 to 1 in dark mode (A-6). `color.on-seal` on `color.seal`: 4.97 to 1 in light mode and 5.44 to 1 in dark mode (C-5). `color.muted`, for the file name, the count and the word of the decision, on `color.page` and on `color.surface`: 6.09 and 5.62 to 1 in light mode, 5.54 and 5.10 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, hover, focus-visible, disabled, focus ring, Button, fixture, hunk, diff line, sign, undo, word of the decision, status region, pending, accepted, rejected and decided of `vocabulary.csv` (owner answer 2026-12-22). The prop names `allAccepted` and `undone` name the messages of the status region |
| DS-5 | Each button shows a 2 px outline in `color.focus`, 2 px outside its edge, on `:focus-visible` (L-4, K-2). Never remove the outline |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The gap of 5 px between Accept and Reject keeps the targets apart (A-5) |
| DS-7 | The InlineDiff has no transition of its own. The buttons keep the fade of 150 ms of K-2, and reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `file: "src/report.ts"`, 1 hunk `h1` with no `decision` and 2 lines: `removed`, `added` | A diff with one hunk, 2 quiet buttons and one seal button |
| `decided` | `file: "src/report.ts"`, hunk `h1` with 1 `added` line and `decision: "accepted"`, hunk `h2` with 1 `removed` line and `decision: "rejected"` | A hunk after Accept and a hunk after Reject, each with Undo (Q-4, Q-7) |
| `reviewedBefore` | `file: "README.md:14"`, 1 hunk `h3` with no `decision` and 3 lines: `same`, `removed`, `added`, `reviewedBefore: 2` | The last part of a change of 3 parts. The count is "2 of 3 parts reviewed" (Q-13) |
| `long` | `file: "src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts"`, 6 hunks `h1` to `h6` with no `decision`, each with a `removed` line and an `added` line | A long file name and many hunks. A long line wraps (Q-3) |
| `colours` | `file: "src/tokens.css"`, 2 hunks `h1` and `h2` with no `decision`, each with 3 lines. They change `--seal` from `#C23B22` to `#BD4D00` and `--quiet` from an alpha of 0.07 to 11% | A swatch before each colour value, 2 of them with alpha, and none before `#123` (A-6) |

- Each fixture has `texts: { accept: "Accept", reject: "Reject", acceptAll: "Accept all", undo: "Undo", accepted: "Accepted", rejected: "Rejected", allAccepted: "All changes accepted", undone: "Undone", removed: "Removed", added: "Added", count: "{reviewed} of {total} parts reviewed" }`.
- The fixture `decided` shows Undo on the hunks `h1` and `h2`. A story presses Enter on Undo and checks that the focus is on Accept of `h1` and that the status region reads "Undone" and the count.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gives the ground or the edge of a hunk | Owner answer, 2026-12-22: option B. No fill and a 1 px line in `color.line`, corners of 8 px and a padding of 13 px, as a code block (L-4, L-5). With Q-12, the box holds only the lines. Q-14 asks for its fill |
| Q-2 | To confirm. No rule gives the colour of a removed line and an added line. K-5 says a row with an error has no wash | Built as the design guide, to confirm, in place of option A of 2026-12-22: a removed line has the error wash and an added line has the done wash, as A-5 says. Each keeps its sign, and a removed line keeps the line through it |
| Q-3 | Closed. No rule says what a long line does | Owner answer, 2026-12-22: option A. The line wraps |
| Q-4 | Closed. A-1 does not say what a hunk shows after Accept or Reject | Owner answer, 2026-12-22: option A. The word of the decision (Small, muted) and the button Undo show in place of Accept and Reject. The lines stay |
| Q-5 | Closed. A-5 gives one seal button for the most important button. A page with an InlineDiff and a `ChangePreview` has 2 | Owner answer, 2026-12-22: option A. The page shows only one of them, so it has one seal button (P-2, A-5) |
| Q-6 | Closed. No rule gives the padding of a code block. Option B of Q-1 needs it | Owner answer, 2026-12-22: option A. 13 px (`space.4`), the padding P of a control (L-3). It is the side padding of each line, so the washes go to the edge of the box |
| Q-7 | Closed. The owner answer on Undo names an accepted hunk. No rule says if a rejected hunk has Undo | Owner answer, 2026-12-22: option A. Each hunk with a `decision`, accepted or rejected, has Undo |
| Q-8 | Closed. A screen reader may skip the signs `-` and `+` (WCAG 1.3.1) | Owner answer, 2026-12-22: option A. The contract adds `texts.removed` and `texts.added`, read as visually hidden text in each changed line |
| Q-9 | Closed. Accept, Reject and Undo of each hunk have the same name | Owner answer, 2026-12-22: option B. The description of each button tells the hunks apart. A hunk has no group name |
| Q-10 | Closed. Undo: text only, or an icon and text (M-1)? | Owner answer, 2026-12-22: option A. Text only. A-5 gives an icon to Accept, Reject and "Accept all", not to Undo |
| Q-11 | To confirm. The gap between the file name, the hunks and "Accept all" | Built as the design guide, to confirm: 13 px between 2 hunks (K-6). The line of a hunk, its box and the line above the count are 8 px apart, and Accept and Reject are 5 px apart, as in the design guide |
| Q-12 | To confirm. Where do the buttons of a hunk sit when the file has 2 or more hunks? | Built as the design guide, to confirm: each hunk has its own buttons in a line above its lines. The file name shows 1 time, in the line of the first hunk |
| Q-13 | The design guide shows 1 part and the count "2 of 3 parts reviewed". No rule says how the count knows the other parts | A (built now): the optional prop `reviewedBefore` gives the parts that the page no longer shows. The page renders the InlineDiff again with the parts that are left. It does not take a hunk out of the document, because the first hunk also holds the file name. B: the InlineDiff counts only the hunks that it shows |
| Q-14 | No rule names the fill of the box. The design guide uses the ground of a field, and the token package has no such role | A (built now): `color.side`, which has the same value in the classic theme. B: a new token for the ground of a field |
| Q-15 | To confirm. The owner asked to see the colour and not only its code (2026-12-22). Where does the swatch stand, and which shape does it have? | A (built now, recommended): a square of 13 px with a muted edge, before the value. B: round, before the value. C: square, after the value. D: round, after the value |
| Q-16 | Closed. In the design guide, a same line starts under the sign, 2 characters before the code of the other lines | Coordinator answer, 2026-12-22: option A, a difference from the design guide that stays. Each line of code starts at the same place, after the sign column of 2 characters, so its indent is right. The source of the design guide has these 2 characters as spaces, but HTML drops them |
