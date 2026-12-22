---
description: "The spec of the WorkSummary: one closed line of counts of an agent, with a button that opens its ProgressLog."
tags: [spec]
timestamp: 2026-12-21T20:49:01Z
---

# WorkSummary

Bottom line: a WorkSummary is one closed line of counts: the files read, the files changed, the commands and the run time. The line opens the `ProgressLog`.

## Purpose

- The user sees how much work an agent did in one line, and opens the steps only when needed (A-1).
- A page puts it under the message of an agent, above its `ProgressLog`.
- The WorkSummary is one native `button` element with `type="button"`.
- The button sets `aria-expanded` from the prop `open`. It has no `aria-controls`, because the contract has no prop for the id of the log.
- The WorkSummary never changes `aria-expanded` itself. A click sends the event `toggle`.
- The page owns the prop `open`. It sets the prop after the event `toggle`, and it opens the `ProgressLog`.
- The name of the button comes from its content, so the name holds the visible text (WCAG 2.5.3).
- Each item is one `span` that holds the text of one count. The items show in the order of A-1: files read, files changed, commands, then the run time.
- A space joins the items in the content, so the name of the button has a space between each 2 items (WCAG 1.3.1).
- Each text of the prop `texts` holds `{count}`. The WorkSummary puts the count in its place.
- The run time shows the text of the prop `duration`. The page formats it.
- A chevron icon at 16 px shows if the log is open (M-1, M-2).
- The WorkSummary writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the button. The Enter key and the Space key activate it. These are the native keys of `button`.
- Screen reader: it reads the name: the text of each item. Then it reads the role "button" and its expanded state.
- The WorkSummary holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| summary | The one line: all items on one line, with no wrap. [Q-3](#questions-to-the-owner) |
| item | One `span` with the text of one count, such as "6 files read", or the run time |
| value | The count that the WorkSummary puts in place of `{count}`, or the run time, in its own `span` in the item. All text of the WorkSummary is in the sans font (T-1, A-5, Q-1) |
| icon | The chevron icon `chevron_down` at 16 px. It shows if the log is open |

- The WorkSummary has no slot. Each text comes from a prop.
- The line is 34 px high (K-1, L-3). Its 1 px border is transparent (K-1, L-4).
- At rest, the line has the quiet fill of K-1: ink at 7% (Q-8).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `filesRead` | `number`, required | None | The count of the files that the agent read |
| `filesChanged` | `number`, required | None | The count of the files that the agent changed |
| `commands` | `number`, required | None | The count of the commands that the agent ran |
| `duration` | `string`, required | None | The run time of the agent, such as "1 min 20 s". The page formats it |
| `open` | `boolean` | `false` | The `ProgressLog` under the line is open. The page sets it. It sets `aria-expanded` |
| `texts` | `{ filesRead, filesChanged, commands }`, required | None | The text of each count. Each text holds the words and the place of the count, so the gap between them is a space of the text. See [Q-6](#questions-to-the-owner) and [Q-9](#questions-to-the-owner) |
| `texts.filesRead` | `string`, required | None | The text of the files read, such as "{count} files read". `{count}` takes the value of `filesRead` |
| `texts.filesChanged` | `string`, required | None | The text of the files changed, such as "{count} files changed". `{count}` takes the value of `filesChanged` |
| `texts.commands` | `string`, required | None | The text of the commands, such as "{count} commands". `{count}` takes the value of `commands` |

| Event | Payload | When |
|---|---|---|
| `toggle` | `{ open: boolean }`: the opposite of the prop `open` | The user activates the button |

Astro: a DOM `CustomEvent` that bubbles. Svelte: a callback prop `on<event>`. React: a callback prop `on<Event>`.

- The props follow the contract of `packages/core`. The contract wins.
- The contract has no prop for the id of the `ProgressLog`. So the button has no `aria-controls`.
- Q-6 gives a gap of 5 px between the words and the value of an item. Each text of `texts` holds both, with a space of the text between them. [Q-9](#questions-to-the-owner) asks if an item keeps one text, or gets a separate text and value.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | `open` is `false` | The line with the icon that points down (A-1, M-2) |
| open | `open` is `true` | The same line, with the icon in its open look. [Q-4](#questions-to-the-owner) |
| hover | The pointer is on the line | [Q-2](#questions-to-the-owner) gives its look |
| focus-visible | The button has the keyboard focus | The focus ring of L-4 and K-2: 2 px in `color.focus`, 2 px outside the edge |

- "closed" and "open" are not states of the vocabulary. They are proposals: see [Proposed terms](#proposed-terms).
- The fixture `default` shows the closed line. The fixture `open` shows the open line. No fixture has the name `closed`.
- The 4 agent states do not apply. The page shows the `AgentState` of the task.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `height.control` | `--ui-height-control` | 34 px | K-1, L-3 | The height of the line |
| `border.width` | `--ui-border-width` | 1 px, transparent | K-1, L-4 | The border of the button, inside the 34 px |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | All text: the words and the value of each item (Q-1) |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The line. [Q-5](#questions-to-the-owner) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The values |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, M-1 | The words of each item other than the value, and the icon |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% | K-1 | The fill of the line at rest (Q-8) |
| `color.focus` | `--ui-color-focus` | The focus colour | L-4, K-2 | The focus ring |
| `focus.width`, `focus.offset` | `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4, K-2 | The focus ring |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The chevron icon |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | The gap between the icon and the text |
| `space.2` | `--ui-space-2` | 5 px | L-3 | The gap between the words and the value of an item: 2 steps in of a control (Q-6) |
| No path: [Q-7](#questions-to-the-owner) | None | Open: Q-7 | K-1, K-6 | The gap between the items |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% | K-2 | The hover fill, only if Q-2 gives option B |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the hover fill, only if Q-2 gives option B |

- The line has the quiet fill at rest (Q-8). It has no visible border: its border is transparent (K-1, L-4).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `button` with `type="button"` and `aria-expanded`. It has no `aria-controls`, because the contract has no prop for the id of the log. Its name comes from its content: the text of each item, with a space between each 2 items. So the name holds the visible text (WCAG 2.5.3). The counts and the run time are text, so colour is never the only sign. The chevron icon has `aria-hidden="true"`, because the native expanded state says it |
| DS-2 | `color.text` on `color.page` and on `color.surface` needs 4.5:1, because 13 px is not large text: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.page`: 6.09 to 1 in light mode and 5.54 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). The line has the quiet fill (Q-8). `color.text` on the quiet fill: 15.28 and 14.04 to 1 in light mode, 13.70 and 12.46 to 1 in dark mode (C-5, B1). The test must compute `color.muted` on the quiet fill, and both inks on the hover fill if Q-2 gives option B |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, hover, focus-visible, focus ring, fixture and ProgressLog. The names `summary`, `item` and `value` of the anatomy and the states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | On `:focus-visible` the button shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline |
| DS-6 | The line is 34 px high and takes the width of its content or more (K-1, L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | If Q-2 gives option B, the hover fill fades in 150 ms (M-3), and reduced motion stops it (M-5). The icon changes with no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `filesRead: 6`, `filesChanged: 2`, `commands: 3`, `duration: "1 min 20 s"`, `texts`: `{ filesRead: "{count} files read", filesChanged: "{count} files changed", commands: "{count} commands" }` | A closed line |
| `open` | The same as `default`, with `open: true` | An open line |
| `empty` | The same as `default`, with `filesRead: 0`, `filesChanged: 0`, `commands: 0`, `duration: "2 s"` | A line with each count at 0 |
| `long` | `filesRead: 1240`, `filesChanged: 318`, `commands: 96`, `duration: "1 h 12 min 5 s"`, `texts`: `{ filesRead: "{count} files that the agent read", filesChanged: "{count} files that the agent changed", commands: "{count} commands that the agent ran in the terminal" }` | A long line. [Q-3](#questions-to-the-owner) gives its look |

- The texts of the fixtures are neutral words, such as "{count} files read".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-5 names mono for file names, commands and code. A count is none of these | Owner answer, 2026-12-22: option B. All text of the WorkSummary is in the sans font (`font.sans`, T-1) |
| Q-2 | Q-8 gives the line at rest the quiet fill of K-1. M-3 fades the fill of a row or a button on hover. No rule says if the line takes the hover of a quiet button (K-2) | A: no hover look. B: the quiet fill of K-2 (`color.fill.quiet-hover`), 150 ms |
| Q-3 | No rule says what a line does when it is wider than its parent | A: the line wraps to 2 rows and the row height grows. This option changes A-1. B: the items end with an ellipsis, one line. It needs a way to read the full text (WCAG 1.4.10) |
| Q-4 | No rule gives the open look of the icon | A: the chevron turns 180 degrees. B: the icon changes to `chevron_right` |
| Q-5 | No rule gives the type role of the line | A: Small of T-2. B: Body of T-2, 16 px |
| Q-6 | Closed. No rule gives the gap between the label and the value of an item | Owner answer, 2026-12-22: option A. 5 px (`space.2`), 2 steps in of a control (L-3). [Q-9](#questions-to-the-owner) asks the contract question |
| Q-7 | No rule gives the gap between the items | A: 8 px (`space.3`), as the gap between buttons (K-1). B: 13 px (`space.4`), as the gap between blocks of a card (K-6) |
| Q-8 | Closed. A-5 gives no fill rule for a WorkSummary. K-1 gives the quiet fill to each button other than the seal button | Owner answer, 2026-12-22: option B. The line at rest has the quiet fill of K-1 (`color.fill.quiet`), ink at 7% |
| Q-9 | The contract puts each count and its words in one text, so an item has no label part and no value part. Q-6 gives a gap between them | A: follow the contract: one text for each item. The gap of Q-6 is a space of the text, and the value part goes. B: 2 texts, a label and a value, with the gap of Q-6. The contract changes |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| summary | anatomy | The one closed line of a WorkSummary |
| item | anatomy | The text of one count, or the run time, in a WorkSummary |
| value | anatomy | The count or the run time of an item in a WorkSummary |
| open | state | A ProgressLog or an entry of it that shows its content. A WorkSummary is open when its ProgressLog is open |
| closed | state | A ProgressLog or an entry of it that does not show its content. A WorkSummary is closed when its ProgressLog is closed |

- The definitions of the agent states in the vocabulary also say "open state" and "closed state". The proposals open and closed give these words a second use.
