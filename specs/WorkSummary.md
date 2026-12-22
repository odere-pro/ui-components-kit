---
description: "The spec of the WorkSummary: one line of counts of an agent, and a button that opens its ProgressLog."
tags: [spec]
timestamp: 2026-12-21T20:49:01Z
---

# WorkSummary

Bottom line: a WorkSummary is one line of counts: the files read, the files changed, the commands and the run time. The line is text. Its open button is the one control, and it opens the `ProgressLog`.

## Purpose

- The user sees how much work an agent did in one line, and opens the steps only when needed (A-1).
- A page puts it under the message of an agent, above its `ProgressLog`.
- The line is a summary, not a control (owner answer, 2026-12-22, [Q-10](#questions-to-the-owner)). It is a `div` of text. Only its open button is a control.
- The open button is one native `button` element with `type="button"`. It has the look of a quiet Button (K-1): 34 px high, the quiet fill, the chevron and a visible label from the prop `label`.
- The button sets `aria-expanded` from the prop `open`. It has no `aria-controls`, because the contract has no prop for the id of the log.
- The WorkSummary never changes `aria-expanded` itself. A click sends the event `summaryToggle`. The name is not `toggle`, because the native `details` element has an event `toggle` that does not bubble (owner answer, 2026-12-22). The core behaviour `summary` (`bindSummaries`) sends it, so each library sends the same event.
- The page owns the prop `open`. It sets the prop after the event `summaryToggle`, and it opens the `ProgressLog`. A page with no handler of `summaryToggle` has a button that does nothing, so the handler is required. A page that adds a WorkSummary after the first load calls `summary.bindSummaries` on the new part.
- The name of the button is its visible label, so the name holds the visible text (WCAG 2.5.3).
- Each item is one `span` that holds the text of one count. The items show in the order of A-1: files read, files changed, commands, then the run time.
- A space joins the items, and a space comes before the button, so the text reads with a space between each 2 parts (WCAG 1.3.1).
- Each text of the prop `texts` holds `{count}`. The WorkSummary puts the count in its place.
- The run time shows the text of the prop `duration`. The page formats it.
- A chevron icon at 16 px in the button shows if the log is open (M-1, M-2).
- In print, the open button does not show, because a page on paper has no action. The items show.
- The WorkSummary writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the button. The Enter key and the Space key activate it. These are the native keys of `button`. A held Enter or Space does not send `summaryToggle` again.
- Screen reader: it reads the items as text, then the button: its label, the role "button" and its expanded state.
- The WorkSummary holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| summary | The `div` with the items and the open button. A line wider than its parent wraps ([Q-3](#questions-to-the-owner)) |
| item | One `span` with the text of one count, such as "6 files read", or the run time |
| value | The count that the WorkSummary puts in place of `{count}`. It is part of the text of its item, with no `span` of its own ([Q-9](#questions-to-the-owner)). All text of the WorkSummary is in the sans font (T-1, A-5, Q-1) |
| button | The open button: a quiet Button (K-1) with the icon and the label |
| icon | The chevron icon `chevron_down` at 16 px in the button. It shows if the log is open |
| label | The visible text of the button, from the prop `label` |

- The WorkSummary has no slot. Each text comes from a prop.
- The line has no fill and no border, so it does not look pressable. The quiet fill of Q-8 is on the open button, the one control (Q-10).
- The button takes the style of the quiet Button: `.ui-button` of `button.css`. Its height, padding, corner, fill, hover, focus ring and fade are those of [Button](Button.md).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `filesRead` | `number`, required | None | The count of the files that the agent read |
| `filesChanged` | `number`, required | None | The count of the files that the agent changed |
| `commands` | `number`, required | None | The count of the commands that the agent ran |
| `duration` | `string`, required | None | The run time of the agent, such as "1 min 20 s". The page formats it |
| `label` | `string`, required | None | The visible label of the open button, such as "Steps" ([Q-10](#questions-to-the-owner)) |
| `open` | `boolean` | `false` | The `ProgressLog` under the line is open. The page sets it. It sets `aria-expanded` of the button |
| `texts` | `{ filesRead, filesChanged, commands }`, required | None | The text of each count. Each text holds the words and the place of the count, so the gap between them is a space of the text. See [Q-6](#questions-to-the-owner) and [Q-9](#questions-to-the-owner) |
| `texts.filesRead` | `string`, required | None | The text of the files read, such as "{count} files read". `{count}` takes the value of `filesRead` |
| `texts.filesChanged` | `string`, required | None | The text of the files changed, such as "{count} files changed". `{count}` takes the value of `filesChanged` |
| `texts.commands` | `string`, required | None | The text of the commands, such as "{count} commands". `{count}` takes the value of `commands` |

| Event | Payload | When |
|---|---|---|
| `summaryToggle` | `{ open: boolean }`: the opposite of the prop `open` | The user activates the button |

Each event is a DOM `CustomEvent`. Svelte and React also have a callback prop for it. See [Events](README.md#events).

- The props follow the contract of `packages/core`. The contract wins. `workSummaryProblems` refuses an empty `label`.
- The contract has no prop for the id of the `ProgressLog`. So the button has no `aria-controls`.
- Q-6 gives a gap of 5 px between the words and the value of an item. With [Q-9](#questions-to-the-owner), the item is one text, so that gap is the space character of the text.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | `open` is `false` | The chevron of the button points down (A-1, M-2) |
| open | `open` is `true` | The chevron turns 180 degrees ([Q-4](#questions-to-the-owner)) |
| hover | The pointer is on the button | The quiet hover fill of K-2, 150 ms ([Q-2](#questions-to-the-owner)) |
| focus-visible | The button has the keyboard focus | The focus ring of L-4 and K-2: 2 px in `color.focus`, 2 px outside the edge |

- "closed" and "open" are not states of the vocabulary. They are proposals: see [Proposed terms](#proposed-terms).
- The fixture `default` shows the closed line. The fixture `open` shows the open line. No fixture has the name `closed`.
- The 4 agent states do not apply. The page shows the `AgentState` of the task.

## Tokens

The component style reads only `--ui-*` variables. The button reads the tokens of [Button](Button.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | All text: the words and the value of each item (Q-1) |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The items (Q-5) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | All text of the line: the words and the values |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | The gap between the items, and between the items and the button ([Q-7](#questions-to-the-owner)) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `div` of text and one native `button` with `type="button"` and `aria-expanded`. The button has no `aria-controls`, because the contract has no prop for the id of the log. Its name is its visible label (WCAG 2.5.3). The counts and the run time are text, so colour is never the only sign. The chevron icon has `aria-hidden="true"`, because the native expanded state says it |
| DS-2 | The items are `color.text` on the page or the surface: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). The text needs 4.5:1, because 13 px is not large text. The button has the contrast pairs of the quiet Button: `color.text` on the quiet fill is 15.28 and 14.04 to 1 in light mode, 13.70 and 12.46 to 1 in dark mode (C-5, B1, C-6). The chevron is `color.muted`, a non-text part that needs 3:1 (WCAG 1.4.11): 4.20:1 or more on the quiet fill (C-6). The story test checks each mode with axe |
| DS-3 | The style uses only the variables of the section "Tokens" and of `button.css` |
| DS-4 | The spec uses the terms label, slot, hover, focus-visible, focus ring, fixture, Button and ProgressLog. The names `summary`, `item`, `value` and `button` of the anatomy and the states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | On `:focus-visible` the button shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline |
| DS-6 | The button is 34 px high, `height.control` (K-1, L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The line is text and has no target size |
| DS-7 | The hover fill of the button fades in 150 ms (M-3), and reduced motion stops it (M-5). The icon changes with no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `filesRead: 6`, `filesChanged: 2`, `commands: 3`, `duration: "1 min 20 s"`, `label: "Steps"`, `texts`: `{ filesRead: "{count} files read", filesChanged: "{count} files changed", commands: "{count} commands" }` | A closed line |
| `open` | The same as `default`, with `open: true` | An open line |
| `empty` | The same as `default`, with `filesRead: 0`, `filesChanged: 0`, `commands: 0`, `duration: "2 s"` | A line with each count at 0 |
| `long` | `filesRead: 1240`, `filesChanged: 318`, `commands: 96`, `duration: "1 h 12 min 5 s"`, `label: "Show the steps of the agent"`, `texts`: `{ filesRead: "{count} files that the agent read", filesChanged: "{count} files that the agent changed", commands: "{count} commands that the agent ran in the terminal" }` | A long line. [Q-3](#questions-to-the-owner) gives its look |

- The texts of the fixtures are neutral words, such as "{count} files read".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-5 names mono for file names, commands and code. A count is none of these | Owner answer, 2026-12-22: option B. All text of the WorkSummary is in the sans font (`font.sans`, T-1) |
| Q-2 | Closed. Q-8 gives the line at rest the quiet fill of K-1. M-3 fades the fill of a row or a button on hover. No rule says if the line takes the hover of a quiet button (K-2) | Owner answer, 2026-12-22: option B. The quiet hover fill of K-2 (`color.fill.quiet-hover`), 150 ms |
| Q-3 | Closed. No rule says what a line does when it is wider than its parent | Owner answer, 2026-12-22: option A. The line wraps to 2 rows, and the row height grows |
| Q-4 | Closed. No rule gives the open look of the icon | Owner answer, 2026-12-22: option A. The chevron turns 180 degrees |
| Q-5 | Closed. No rule gives the type role of the line | Owner answer, 2026-12-22: option A (TY-1). Small of T-2 |
| Q-6 | Closed. No rule gives the gap between the label and the value of an item | Owner answer, 2026-12-22: option A. 5 px (`space.2`), 2 steps in of a control (L-3). [Q-9](#questions-to-the-owner) keeps one text for each item |
| Q-7 | Closed. No rule gives the gap between the items | Owner answer, 2026-12-22: option A. 8 px (`space.3`), as the gap between buttons (K-1) |
| Q-8 | Closed. A-5 gives no fill rule for a WorkSummary. K-1 gives the quiet fill to each button other than the seal button | Owner answer, 2026-12-22: option B. The quiet fill of K-1 (`color.fill.quiet`), ink at 7%. With Q-10 A, it is on the open button, the one control |
| Q-9 | Closed. The contract puts each count and its words in one text, so an item has no label part and no value part. Q-6 gives a gap between them | Owner answer, 2026-12-22: option A. One text for each item, as the contract gives. The gap of Q-6 is a space of the text |
| Q-10 | Closed. The owner answer of 2026-12-22 says that the line is a summary, not a control, and that only its open button is a control. The contract had one `button` for the whole line | Owner answer, 2026-12-22, round 2: option A. The line is text, and a separate quiet button of 34 px opens the log. The contract has the prop `label` for its visible text |

- Each question of this spec has an owner answer. The Astro build follows them.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| summary | anatomy | The line of a WorkSummary: its items and its open button |
| button | anatomy | The open button of a WorkSummary, a quiet Button |
| item | anatomy | The text of one count, or the run time, in a WorkSummary |
| value | anatomy | The count or the run time of an item in a WorkSummary |
| open | state | A ProgressLog or an entry of it that shows its content. A WorkSummary is open when its ProgressLog is open |
| closed | state | A ProgressLog or an entry of it that does not show its content. A WorkSummary is closed when its ProgressLog is closed |

- The definitions of the agent states in the vocabulary also say "open state" and "closed state". The proposals open and closed give these words a second use.
