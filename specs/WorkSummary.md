---
description: "The spec of the WorkSummary: one line of counts of an agent, and the control that opens its ProgressLog."
tags: [spec]
timestamp: 2026-12-21T20:49:01Z
---

# WorkSummary

Bottom line: a WorkSummary is one muted line of counts: the run time, the files read, the files changed and the commands. The whole line is one control, and it opens the `ProgressLog`.

## Purpose

- The user sees how much work an agent did in one line, and opens the steps only when needed (A-1).
- A page puts it under the message of an agent, above its `ProgressLog`.
- The whole line is the control (A-5, as the design guide shows, [Q-10](#questions-to-the-owner)). It is one native `button` element with `type="button"`.
- The closed line has no fill and no border. The open line has the ink fill (K-1, Q-12). It is 34 px high and as wide as its parent.
- The line sets `aria-expanded` from the prop `open`. It has no `aria-controls`, because the contract has no prop for the id of the log.
- The WorkSummary never changes `aria-expanded` itself. A click sends the event `summaryToggle`. The name is not `toggle`, because the native `details` element has an event `toggle` that does not bubble (owner answer, 2026-12-22). The core behaviour `summary` (`bindSummaries`) sends it, so each library sends the same event.
- The page owns the prop `open`. It sets the prop after the event `summaryToggle`, and it opens the `ProgressLog`. A page with no handler of `summaryToggle` has a control that does nothing, so the handler is required. A page that adds a WorkSummary after the first load calls `summary.bindSummaries` on the new part.
- The name of the control is its visible text, then the text of the prop `label` if it is set (WCAG 2.5.3). The label is visually hidden. It can tell what the line opens, such as "Steps".
- The items show in the order of A-5: the run time, files read, files changed, then commands. All items are the text of one `span`.
- A middle dot divides 2 items (A-5). The dot has `aria-hidden="true"`, with a space on each side, so the text reads with a space between each 2 items (WCAG 1.3.1).
- Each text of the prop `texts` holds `{count}`. The WorkSummary puts the count in its place.
- The run time shows the text of the prop `duration`. The page formats it.
- A chevron icon at 16 px at the start of the line shows if the log is open (A-5, M-1, M-2).
- In print, the line shows without its chevron, because a page on paper has no action.
- The WorkSummary writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the line. The Enter key and the Space key activate it. These are the native keys of `button`. A held Enter or Space does not send `summaryToggle` again.
- Screen reader: it reads the items and the label as the name, then the role "button" and the expanded state.
- The WorkSummary holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| summary | The native `button` with the icon and the items. A line wider than its parent wraps ([Q-3](#questions-to-the-owner)) |
| item | The text of the run time or of one count, such as "6 files read" |
| value | The count that the WorkSummary puts in place of `{count}`. It is part of the text of its item, with no `span` of its own ([Q-9](#questions-to-the-owner)). All text of the WorkSummary is in the sans font (T-1, Q-1) |
| dot | The middle dot between 2 items (A-5) |
| icon | The chevron icon `chevron_right` at 16 px, before the items. It turns 90 degrees when the log is open, so it points down |
| label | The hidden text at the end of the name, from the prop `label` |

- The WorkSummary has no slot. Each text comes from a prop.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `filesRead` | `number`, required | None | The count of the files that the agent read |
| `filesChanged` | `number`, required | None | The count of the files that the agent changed |
| `commands` | `number`, required | None | The count of the commands that the agent ran |
| `duration` | `string`, required | None | The run time of the agent, such as "1 min 20 s". The page formats it |
| `label` | `string` | No value | The visually hidden text at the end of the name, such as "Steps" ([Q-10](#questions-to-the-owner)) |
| `open` | `boolean` | `false` | The `ProgressLog` under the line is open. The page sets it. It sets `aria-expanded` |
| `texts` | `{ filesRead, filesChanged, commands }`, required | None | The text of each count. Each text holds the words and the place of the count, so the gap between them is a space of the text. See [Q-6](#questions-to-the-owner) and [Q-9](#questions-to-the-owner) |
| `texts.filesRead` | `string`, required | None | The text of the files read, such as "{count} files read". `{count}` takes the value of `filesRead` |
| `texts.filesChanged` | `string`, required | None | The text of the files changed, such as "{count} files changed". `{count}` takes the value of `filesChanged` |
| `texts.commands` | `string`, required | None | The text of the commands, such as "{count} commands". `{count}` takes the value of `commands` |

| Event | Payload | When |
|---|---|---|
| `summaryToggle` | `{ open: boolean }`: the opposite of the prop `open` | The user activates the line |

Each event is a DOM `CustomEvent`. Svelte and React also have a callback prop for it. See [Events](README.md#events).

- The props follow the contract of `packages/core`. The contract wins. `workSummaryProblems` refuses an empty `duration` and a text with no `{count}`.
- The contract has no prop for the id of the `ProgressLog`. So the line has no `aria-controls`.
- Q-6 gives a gap of 5 px between the words and the value of an item. With [Q-9](#questions-to-the-owner), the item is one text, so that gap is the space character of the text.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | `open` is `false` | The chevron points to the right (A-1, M-2) |
| open | `open` is `true` | The chevron points down ([Q-4](#questions-to-the-owner)). The line has the ink fill. All its text, the dots and the chevron have `color.page`, also on hover (K-1, [Q-12](#questions-to-the-owner)) |
| hover | The pointer is on the closed line | The text and the chevron go to `color.text` in 150 ms (M-3). See [Q-11](#questions-to-the-owner) |
| focus-visible | The line has the keyboard focus | The focus ring of L-4 and K-2: 2 px in `color.focus`, 2 px outside the edge |

- "closed" and "open" are not states of the vocabulary. They are proposals: see [Proposed terms](#proposed-terms).
- The fixture `default` shows the closed line. The fixture `open` shows the open line. No fixture has the name `closed`.
- The 4 agent states do not apply. The page shows the `AgentState` of the task.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text of the line (Q-1) |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The items (Q-5) |
| `color.muted` | `--ui-color-muted` | The muted ink | A-5, C-1, C-2 | All text and the chevron |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | All text and the chevron on hover (Q-11). The ink fill of the open line (Q-12) |
| `color.page` | `--ui-color-page` | The page ground of each mode | K-1 | All text, the dots and the chevron on the ink fill (Q-12) |
| `space.4` | `--ui-space-4` | 13 px | L-3 | The padding at the 2 sides of the line, open and closed, so the text does not move (Q-12) |
| `height.control` | `--ui-height-control` | 34 px | K-1, L-3 | The height of the line |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of the ink fill and of the focus ring |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4, K-2 | The focus ring |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the hover colour |
| `space.3` | `--ui-space-3` | 8 px | M-1 | The gap between the chevron and the items |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `button` with `type="button"` and `aria-expanded`. It has no `aria-controls`, because the contract has no prop for the id of the log. Its name is its visible text, then the hidden label (WCAG 2.5.3). The counts and the run time are text, so colour is never the only sign. The chevron and the middle dots have `aria-hidden="true"` |
| DS-2 | The text is `color.muted` on the page or the surface: 6.09 and 5.62 to 1 in light mode, 5.54 and 5.10 to 1 in dark mode (C-5). The text needs 4.5:1, because 13 px is not large text. On hover it is `color.text`: 15.12 to 1 or more (C-5). On the ink fill it is `color.page`: 17.66 to 1 in light mode and 16.44 to 1 in dark mode (C-5). The story test checks each mode with axe |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, hover, focus-visible, focus ring, fixture and ProgressLog. The names `summary`, `item`, `value` and `dot` of the anatomy and the states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | On `:focus-visible` the line shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline |
| DS-6 | The line is 34 px high, `height.control` (K-1, L-3), and as wide as its parent. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The hover colour fades in 150 ms (M-3), and reduced motion stops it (M-5). The chevron turns with no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `filesRead: 6`, `filesChanged: 2`, `commands: 3`, `duration: "1 min 20 s"`, `label: "Steps"`, `texts`: `{ filesRead: "{count} files read", filesChanged: "{count} files changed", commands: "{count} commands" }` | A closed line |
| `open` | The same as `default`, with `open: true` | An open line with the ink fill (Q-12) |
| `empty` | The same as `default`, with `filesRead: 0`, `filesChanged: 0`, `commands: 0`, `duration: "2 s"` and no `label` | A line with each count at 0, whose name is only its visible text |
| `long` | `filesRead: 1240`, `filesChanged: 318`, `commands: 96`, `duration: "1 h 12 min 5 s"`, `label: "Show the steps of the agent"`, `texts`: `{ filesRead: "{count} files that the agent read", filesChanged: "{count} files that the agent changed", commands: "{count} commands that the agent ran in the terminal" }` | A long line. [Q-3](#questions-to-the-owner) gives its look |

- The texts of the fixtures are neutral words, such as "{count} files read".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-5 names mono for file names, commands and code. A count is none of these | Owner answer, 2026-12-22: option B. All text of the WorkSummary is in the sans font (`font.sans`, T-1) |
| Q-2 | Closed. No rule said if the line takes the hover of a quiet button (K-2) | Owner answer, 2026-12-22: option B, the quiet hover fill of the open button. Q-10 removes that button, so Q-11 asks again |
| Q-3 | Closed. No rule says what a line does when it is wider than its parent | Owner answer, 2026-12-22: option A. The line wraps to 2 rows, and the row height grows |
| Q-4 | To confirm. No rule gave the open look of the icon | Built as the design guide, to confirm: option A, the chevron turns 180 degrees. Round 3 (A-5) uses the look of the design guide: `chevron_right`, turned 90 degrees when the log is open |
| Q-5 | Closed. No rule gives the type role of the line | Owner answer, 2026-12-22: option A (TY-1). Small of T-2 |
| Q-6 | Closed. No rule gives the gap between the label and the value of an item | Owner answer, 2026-12-22: option A. 5 px (`space.2`), 2 steps in of a control (L-3). [Q-9](#questions-to-the-owner) keeps one text for each item |
| Q-7 | To confirm. No rule gave the gap between the items | Built as the design guide, to confirm (A-5): a middle dot between 2 items, with a space on each side. This replaces the gap of 8 px |
| Q-8 | To confirm. A-5 gave no fill rule for a WorkSummary | Built as the design guide, to confirm (A-5): one muted line. So it has no fill. This replaces the quiet fill of the open button |
| Q-9 | Closed. The contract puts each count and its words in one text, so an item has no label part and no value part. Q-6 gives a gap between them | Owner answer, 2026-12-22: option A. One text for each item, as the contract gives. The gap of Q-6 is a space of the text |
| Q-10 | Closed. The first contract had one `button` for the whole line. Round 2 made the line text, with a separate button of 34 px | Owner answer, 2026-12-22, "Keep whole line": the whole line is the control (A-5). This replaces the earlier answer that only the open button is a control. The prop `label` stays as optional hidden text |
| Q-11 | Open. The line has no fill (Q-8), and no rule gives its hover look | Option A, built until the owner answers: the text and the chevron go from `color.muted` to `color.text`. Option B: the quiet fill on hover, with the text in `color.text` (C-6) |
| Q-12 | Closed. The whole line is a toggle with `aria-expanded`. The answer of 2026-12-27, "all toggle buttons must have toggle state", gives it the ink fill. The line had no fill and no padding (Q-8), so an ink fill touches its text | Owner answer, 2026-12-27: "Ink fill". Option A, the ink fill on the full line, with a padding of 13 px at each side in the 2 states. The text of the line then starts 13 px in from the edge of the log. Option B, not picked: no fill, and the chevron stays the only sign. This replaces Q-8 for the open line only |

- Q-4, Q-7 and Q-8 follow the design guide and replace an earlier owner answer. The owner confirms them. Q-11 waits for an owner answer. Each other question has one, and the Astro build follows it.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| summary | anatomy | The line of a WorkSummary, which is its one control |
| item | anatomy | The text of one count, or the run time, in a WorkSummary |
| dot | anatomy | The middle dot between 2 items of a WorkSummary |
| value | anatomy | The count or the run time of an item in a WorkSummary |
| open | state | A ProgressLog or an entry of it that shows its content. A WorkSummary is open when its ProgressLog is open |
| closed | state | A ProgressLog or an entry of it that does not show its content. A WorkSummary is closed when its ProgressLog is closed |

- The definitions of the agent states in the vocabulary also say "open state" and "closed state". The proposals open and closed give these words a second use.
