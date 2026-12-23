---
description: "The spec of the ChangePreview: a planned change of an agent as a diff, with a seal button Apply and a quiet button Discard."
tags: [spec]
timestamp: 2026-12-21T20:49:02Z
---

# ChangePreview

Bottom line: a ChangePreview shows a planned change of an agent as a diff, with a seal button Apply and a quiet button Discard. Nothing changes before the user chooses Apply. After the decision, the buttons go and a word tells the decision.

## Purpose

- The user sees what an agent plans to change, and decides before the change happens (A-1).
- A page puts it in a message of an agent, before the work. The `InlineDiff` shows a change after the work.
- The ChangePreview is one native `section` element with an `h3` heading. The `section` has `aria-labelledby` with the id of the heading.
- The ChangePreview makes a unique id for the heading. A parity test does not compare the id.
- With the prop `agentLine`, it shows an [AgentLine](AgentLine.md) above the title. The state of the line follows the decision of the user: waiting for input before it, done after it (AgentLine Q-4).
- It shows the file name and the lines of the change. A sign in front of each line says if it is removed or added. A removed line is on the error wash with a line through it, and an added line is on the done wash. Colour is never the only sign (A-5).
- Apply is the one seal button. Discard is a quiet button (A-5, K-1). Each is a [Button](Button.md). Its `value` is the action that the behaviour `previewDecisions` reads as `data-value`: `apply` or `discard`. See [SQ-4](README.md#questions-to-the-owner).
- A page shows one ChangePreview at a time. A page with a ChangePreview and an `InlineDiff` shows only one of them. So the page has one seal button (P-2, A-5, owner answer 2026-12-22). See [InlineDiff](InlineDiff.md) Q-5.
- The ChangePreview does not change a file. It sends the events of the section "Props". The page does the change.
- The ChangePreview writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to Apply, then to Discard. Enter and Space come from the native `button`. After a decision, the focus moves to the heading.
- Screen reader: it reads the heading, then the lines. It reads the word of each changed line, from `removedText` or `addedText`, before the text of the line. It does not read the sign.
- Apply and Discard point to the heading with `aria-describedby`.
- In print, the 2 buttons do not show, because a page on paper has no action. The heading, the lines and the word of the decision show.
- The ChangePreview holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| line of the agent | An [AgentLine](AgentLine.md) with the word for the role, the state and the time, from the prop `agentLine`. It is optional |
| title | The heading of the change, from the prop `title`, in H4 of T-2 (Q-4) |
| file | The file name, in the mono font (A-5). It is optional: a title can name the file (Q-7) |
| header | The group of the title and the file name, 8 px apart (K-6) |
| diff line | One line of the change, in the mono font (T-1, A-5). Its `change` is `same`, `added` or `removed`. A removed line is on the error wash of C-4 and has a line through its code. The line leaves the sign free, so the sign stays clear (A-5). An added line is on the done wash of C-4. A same line is muted (A-5). A long line wraps (Q-2, Q-5) |
| box | The box of the lines: `color.page`, a 1 px line in `color.line` and corners of 8 px. A change with no line has no box |
| swatch | The small square in front of a colour value in a diff line, in the colour of the value (A-6). It is an `svg` with `aria-hidden="true"`. The section [Colour values](#colour-values) tells which text is a colour value |
| sign | The character in front of a diff line: `-` for a removed line, `+` for an added line. A line with `change: "same"` has no sign text. Its column is 2 characters wide, so it grows with the text (WCAG 1.4.4) |
| apply | The seal button that applies the change, with a check icon of 16 px (A-5, M-1) |
| discard | The quiet button that discards the change (A-5) |
| word of the decision | The word after a decision, from `acceptedText` or `rejectedText`. Small role, `color.muted` (Q-3) |
| status region | The visually hidden region with `role="status"` that reads one message after each decision |

- The ChangePreview has no slot. Each text comes from a prop. It draws its own lines ([Q-1](#questions-to-the-owner)).
- The card has a padding of 21 px, corners of 13 px, a fill and no border (A-5, K-6). In print, the surface is the paper, so the card has a 1 px edge in `color.line` inside its size (C-8, K-6, L-4).

The markup of the lines:

- The lines are one `ol` element, in the order of the prop `lines`. Each diff line is one `li` element.
- In each `li`, the sign and a space are a `span` with `aria-hidden="true"`. The sign has a column of 2 characters, so the text of each line starts at the same place. In a removed or an added line, a visually hidden `span` holds the word of `removedText` or `addedText` (InlineDiff ID-Q8 A). A `code` element holds the text of the line.
- Apply and Discard give the id of the heading to the Button with the prop `describedBy`.
- The heading has `tabindex="-1"`, so the behaviour can move the focus to it after a decision. Tab does not stop on it.
- The list `ol` has `role="list"`, because Safari removes the list role from a list with no list marks. The role keeps the list for a screen reader.
- The buttons are hidden until the behaviour `previewDecisions` of core binds (JS-1). With no script, the card shows the change and no button. JS-1 accepts this gap.
- The page can refuse a decision. Astro: the page calls `preventDefault()` on the event. A held Enter or Space does not send the event again.

After a decision ([Q-3](#questions-to-the-owner) option A):

1. The behaviour sends the event. If the page refuses it, nothing changes and the focus stays on the button.
2. The behaviour sets `data-decision` on the card to `accepted` or `rejected`, and hides the buttons. It sets the state of the AgentLine to done, with the word of `agentLine.stateLabels.done`.
3. The word of the decision shows. The title does not change, so the heading keeps its name.
4. The focus moves to the heading.
5. The status region reads the word of the decision once. It is in the card from the start, and it is empty until the decision.

- A card with a `decision` renders the word and no button.
- Colour alone never shows the decision. A word shows it.
- If a page removes the card, the page moves the focus to the next control and reads its own message.

## Colour values

A diff line shows a swatch before each colour value in its text (A-6). The InlineDiff does the same. The behaviour `colourValues` of core finds the values. `splitColours` splits a line into parts, and the parts together are the same text.

| Text | Swatch |
|---|---|
| `rgb()`, `rgba()`, `hsl()`, `hsla()` or `oklch()` with 3 numbers in their range, and an alpha as an option | Yes. The commas of the old form are allowed in `rgb()` and `hsl()` |
| A function with `var()`, `calc()`, `from`, `none`, an unknown unit or a number out of its range | No |
| A hex value with 3, 4, 6 or 8 digits after a key of a colour: `--name`, `$value`, a name with "color" or "colour", or a name with a word such as `background`, `fill`, `border` or `shadow` | Yes |
| A hex value with 6 digits that has a figure and a letter, such as `#BD4D00` | Yes, also in a sentence |
| A hex value with 8 digits that has a figure and a letter | Only after a key |
| One letter again and again, only zeros, or the same 2 digits 3 times, such as `#fff`, `#000` and the grey `#171717` | Yes |
| Any other hex value, such as `#123`, `#add` or `#e2e` | No |

- A text that points to something else never has a swatch:
  - a value after a word such as "Fixes", "issue", "PR" or "commit";
  - a number in brackets after a word, such as "Change the border (#123)";
  - a link: `href`, `url()` or `](#add)`;
  - an id selector: `#add {`, `#add:hover` or `querySelector('#add')`;
  - an HTML entity, and a hex value in a longer word or address.
- In a comment, a key before the comment does not count. So `color: red; /* see #123 */` has no swatch.
- No swatch is better than a wrong one. So a short grey such as `#333` after a key that names no colour has none.
- The text of a line is not trusted. The parser writes each value again from its numbers, as `#rrggbb`, `#rrggbbaa`, `rgb()`, `hsl()` or `oklch()`. Only this new text goes to the attribute `fill` of the `svg`. The component writes no `style` attribute, so a strict Content Security Policy (CSP) allows the swatch.
- One `span` with `data-ui-colour` and no wrap holds the swatch and the start of the value: a full hex value, or the name of a function and its bracket. So a line break never comes between them, and a long function can still wrap.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `agentLine` | `{ label, stateLabels, time }`, optional | None: no line of the agent shows | The texts of the [AgentLine](AgentLine.md) above the title |
| `agentLine.label` | `string`, required | None | The word that says the writer is an agent, such as "Agent" |
| `agentLine.stateLabels` | `{ "waiting-for-input", done }`, required | None | The word of each of the 2 states |
| `agentLine.time` | `string`, optional | None: no time shows | The run time, such as "12.4 s" |
| `title` | `string`, required | None | The heading of the change. See [Q-6](#questions-to-the-owner) |
| `file` | `string`, optional | None: no file name shows | The file name |
| `lines` | A list of `{ change, text }` | None, required | The lines of the change, in their order. An empty list is allowed |
| `lines[].change` | `same`, `added` or `removed` | None, required | The change of the line. It sets the sign |
| `lines[].text` | `string`, required | None | The text of the line, with no sign. An empty text is an empty line |
| `applyLabel` | `string`, required | None | The label of the seal button |
| `discardLabel` | `string`, required | None | The label of the quiet button |
| `decision` | `accepted` or `rejected`, optional | None: the card waits | The decision of the user. A card with a decision shows its word and no button |
| `acceptedText` | `string`, required | None | The word after Apply, such as "Applied". The status region reads it |
| `rejectedText` | `string`, required | None | The word after Discard, such as "Discarded". The status region reads it |
| `removedText` | `string`, required | None | The visually hidden word of a removed line, such as "Removed" |
| `addedText` | `string`, required | None | The visually hidden word of an added line, such as "Added" |

- The core contract of the ChangePreview gives these props. The contract wins. When it changes, this spec changes to match it.
- The core contract has `title` (owner answer to Q-6, 2026-12-22). It gives the names of the 2 events in `changePreviewEvents`, and `changePreviewProblems` lists each empty text prop, also an empty `file`.
- The values of `decision` are the `decisions` of the [InlineDiff](InlineDiff.md) contract.

| Event | Payload | When |
|---|---|---|
| `apply` | None | The user chooses Apply. The event can be cancelled |
| `discard` | None | The user chooses Discard. The event can be cancelled |

Each event is a DOM `CustomEvent`. Svelte and React also have a callback prop for it. See [Events](README.md#events).

## States

| State | When it applies | Look and rule |
|---|---|---|
| pending | The card has no `decision` | Both buttons show (A-1, A-5) |
| accepted | The user chose Apply, or `decision` is `accepted` | No button. The word of `acceptedText` shows (A-1, DS-1) |
| rejected | The user chose Discard, or `decision` is `rejected` | No button. The word of `rejectedText` shows (A-1, DS-1) |
| hover | The pointer is over a button | The hover of the Button (K-2) |
| focus-visible | A button has the keyboard focus | The focus ring of the Button (L-4, K-2) |
| disabled | Only if the owner adds the prop to the Button | 40% opacity, no pointer (K-2). See [Button](Button.md) Q-3 |

- The card has 2 of the 4 agent states, in its AgentLine: waiting for input while the card is pending, and done after the decision. The page shows the `AgentState` of the task.
- The terms pending, accepted and rejected are approved terms of the InlineDiff (owner answer 2026-12-22).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | A-5, K-6, C-2 | The fill of the card |
| `space.5` | `--ui-space-5` | 21 px | A-5, K-6, L-1 | The padding of the card |
| `space.3`, `space.4` | `--ui-space-3`, `--ui-space-4` | 8 px, 13 px | L-1, L-3, K-1, K-6 | 8 px: the gap between the buttons (K-1), and between the title and the file name (K-6). 13 px: the gap between the line of the agent, the header, the lines, the buttons and the word (K-6), and the side padding of a line with the 1 px edge in it |
| `color.page` | `--ui-color-page` | The page ground | C-1, C-2 | The fill of the box, as in the design guide |
| `color.agent.error-wash`, `color.agent.done-wash` | `--ui-color-agent-error-wash`, `--ui-color-agent-done-wash` | The 2 washes of C-4 | C-4, A-5 | The ground of a removed line and of an added line (Q-2) |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of the box. L-5 gives 8 px to a code block |
| `radius.large` | `--ui-radius-large` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-4 | The title, the file name, the removed and the added lines, and the line through a removed line |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1, A-5 | The file name and each line |
| `type.code.*` | `--ui-type-code-*` | The code role of T-2 | T-2 | The file name and each line |
| `type.h4.*` | `--ui-type-h4-*` | The H4 role of T-2 | T-2 | The title (Q-4) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The title, the word of the decision and the buttons |
| `color.muted`, `type.small.*` | `--ui-color-muted`, `--ui-type-small-*` | The muted ink, the Small role of T-2 | C-1, C-2, T-2, A-5 | The word of the decision. The muted ink is also the colour of a same line |
| `focus.width`, `focus.offset`, `color.focus` | `--ui-focus-width`, `--ui-focus-offset`, `--ui-color-focus` | 2 px, 2 px, the focus colour | L-4, K-2 | The focus ring of the heading when the behaviour moves the focus to it |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px, ink in print | C-8, K-6, L-4 | The edge of the box, and the edge of the card in print |
| `color.muted`, `color.page`, `color.track` | `--ui-color-muted`, `--ui-color-page`, `--ui-color-track` | The edge, and the 2 colours of the check pattern | A-6, C-1, C-2 | The swatch. Its fill is the colour value of the line, not a token |
| `space.4`, `space.2` | `--ui-space-4`, `--ui-space-2` | 13 px and 5 px | A-6, L-1 | The size of the swatch, and the space to its value |
| `color.seal`, `color.on-seal` | `--ui-color-seal`, `--ui-color-on-seal` | The seal and the text on it | C-3, K-1, A-5 | The button Apply |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1 | The button Discard |

- A same line has no fill of its own. The sign and the line through also tell a removed line and an added line apart, so the wash is not the only cue (Q-2).
- The card has no border on the screen (A-5, K-6). In print it has a 1 px edge (C-8). The ChangePreview has no motion token. The buttons keep the fade of K-2.
- The seal button is for the one most important button (A-5). It is not a state colour.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `section` with `aria-labelledby` and an `h3` heading. The lines are in one `ol` list. The native `button` of the Button for each choice, with `aria-describedby` that points to the heading (WCAG 2.4.6). The sign and the line through a removed line say removed or added, so colour is never the only sign. A screen reader reads the hidden word of each changed line, not the sign. The status region reads the decision (WCAG 4.1.3) |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). Text on the quiet fill on the surface or the card: 14.04 to 1 in light mode and 12.46 to 1 in dark mode (C-5). The second pair covers Discard. `color.text` on the error wash and on the done wash: 13.59 and 14.58 to 1 in light mode, 12.94 and 11.62 to 1 in dark mode (C-4). `color.muted` on `color.page`, for a same line: 6.09 to 1 in light mode and 5.54 to 1 in dark mode (C-5). `color.muted`, for the edge of a swatch, on the error wash and on the done wash: 4.69 and 5.03 to 1 in light mode, 4.36 and 3.92 to 1 in dark mode (A-6). `color.on-seal` on `color.seal`: 4.97 to 1 in light mode and 5.44 to 1 in dark mode (C-5). `color.muted`, for the word of the decision, on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, hover, focus-visible, disabled, focus ring, Button and fixture. The terms diff line, sign, pending, accepted, rejected, word of the decision and status region are terms of the InlineDiff that the owner approved (2026-12-22) |
| DS-5 | Each button and the heading show a 2 px outline in `color.focus`, 2 px outside the edge, on `:focus-visible` (L-4, K-2). Never remove the outline |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The gap of 8 px keeps the targets apart (K-1) |
| DS-7 | The ChangePreview has no transition of its own. The buttons keep the fade of 150 ms of K-2, and reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `file: "src/report.ts"`, 4 lines: `same`, `removed`, `added`, `same`, `applyLabel: "Apply"`, `discardLabel: "Discard"` | A change with Apply and Discard |
| `long` | `file: "src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts"`, 12 lines of more than 80 characters, `applyLabel: "Apply the change"`, `discardLabel: "Discard the change"` | A long file name and long lines. A long line wraps (Q-5) |
| `accepted` | 2 lines, `decision: "accepted"` | The word "Applied" and no button |
| `rejected` | 2 lines, `decision: "rejected"` | The word "Discarded" and no button |
| `colours` | `file: "src/tokens.css"`, 8 lines that change `--seal` from `#C23B22` to `#BD4D00` and `--quiet` from an alpha of 0.07 to 11% | A swatch before each colour value, 2 of them with alpha, and none before `#123` (A-6) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `add-only` | The props of `default` with no `agentLine`, with only lines that have `change: "added"` | A change that only adds lines, and a card with no line of the agent |

- Each fixture sets `agentLine` with the label "Agent", the words "Waiting for input" and "Done", and the time "12.4 s".
- The labels of the fixtures are neutral words: "Apply", "Discard", "Apply the change" and "Discard the change". Each fixture has the words "Applied", "Discarded", "Removed" and "Added".
- Each fixture of the contract sets a `title`: "Count only the open orders". The title of `long` is long, and `colours` has "Give the seal its own hue".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-1 says the ChangePreview shows a diff. The `InlineDiff` also shows a diff, with its own seal button | Owner answer, 2026-12-22: option A. The ChangePreview draws its own lines from its props |
| Q-2 | To confirm. No rule gives the colour of a removed line and an added line. K-5 says a row with an error has no wash. See [InlineDiff](InlineDiff.md) Q-2 | Built as the design guide, to confirm, in place of option A of 2026-12-22: a removed line has the error wash and an added line has the done wash, as A-5 says. Each keeps its sign, and a removed line keeps the line through it |
| Q-3 | Closed. A-1 does not say what the card shows after Apply or Discard | Owner answer, 2026-12-22: option A. The buttons go and a word shows, from a prop. The focus moves to the heading, and a status region reads the word |
| Q-4 | Closed. No rule gives the type role of the title in a card | Owner answer, 2026-12-22: option A. The title is H4 of T-2 (`type.h4.*`) |
| Q-5 | Closed. No rule says what a long line does | Owner answer, 2026-12-22: option A. The line wraps |
| Q-6 | Closed. The core contract has no `title`. Does the spec keep the prop? | Owner answer, 2026-12-22: the spec keeps `title`, and the core contract adds it |
| Q-7 | To confirm. The design guide shows a card with no file name. Is `file` required? | Built as the design guide, to confirm: a required prop that the design guide does not need is optional. So `file` is optional |
| Q-8 | To confirm. The owner asked to see the colour and not only its code (2026-12-22). Where does the swatch stand, and which shape does it have? | A (built now, recommended): a square of 13 px with a muted edge, before the value. B: round, before the value. C: square, after the value. D: round, after the value |
| Q-9 | Closed. In the design guide, a same line starts under the sign, 2 characters before the code of the other lines | Coordinator answer, 2026-12-22: option A, a difference from the design guide that stays. Each line of code starts at the same place, after the sign column of 2 characters, so its indent is right. The source of the design guide has these 2 characters as spaces, but HTML drops them |
