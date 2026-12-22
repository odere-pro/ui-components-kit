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
- The button sets `aria-expanded` from the prop `expanded`. It sets `aria-controls` from the prop `controls`. With no `controls`, the button has no `aria-controls`.
- The WorkSummary never changes `aria-expanded` itself. A click sends the event `toggle`.
- The page owns the prop `expanded`. It sets the prop after the event `toggle`, and it opens the `ProgressLog`.
- The text of the prop `label` is in a `VisuallyHidden` before the items. It is not an `aria-label`.
- So the name of the button comes from its content, and the name holds the visible text (WCAG 2.5.3).
- Each item is one `span` that holds its label and its value, each in a `span`. The items show in the order of the prop `items`.
- A chevron icon at 16 px shows if the log is open (M-1, M-2).
- The WorkSummary writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the button. The Enter key and the Space key activate it. These are the native keys of `button`.
- Screen reader: it reads the name: the text of `label`, then the label and the value of each item. Then it reads the role "button" and its expanded state.
- The WorkSummary holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| label | The text of the prop `label`, in a `VisuallyHidden` before the items. It is not visible |
| summary | The one line: all items on one line, with no wrap. [Q-3](#questions-to-the-owner) |
| item | One `span` with a label and its value, such as the label of the files read and their count |
| value | The count or the run time of an item, in a `span`, in the sans font (T-1, A-5). [Q-1](#questions-to-the-owner) |
| icon | The chevron icon `chevron_down` at 16 px. It shows if the log is open |

- The WorkSummary has no slot. Each text comes from a prop.
- The line is 34 px high (K-1, L-3). Its 1 px border is transparent (K-1, L-4).
- [Q-8](#questions-to-the-owner) gives the fill of the line at rest.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The text that starts the name of the button. It is in a `VisuallyHidden` before the items |
| `items` | A list of `{ id, label, value }` | None, required | One item for each count. A-1 gives 4: files read, files changed, commands and run time. `value` is a string, so the page formats the run time |
| `expanded` | `boolean` | `false` | The `ProgressLog` that it controls is open. The page sets it. It sets `aria-expanded` |
| `controls` | `string` | No value | The id of the `ProgressLog`. It sets `aria-controls`. With no value, the button has no `aria-controls` |

| Event | Payload | When |
|---|---|---|
| `toggle` | `{ expanded: boolean }`: the opposite of the prop `expanded` | The user activates the button |

Astro: a DOM `CustomEvent` that bubbles. Svelte: a callback prop `on<event>`. React: a callback prop `on<Event>`.

- No contract of the core package exists yet. When it merges, the contract wins and this spec changes to match it.
- The prop `label` here starts the name of the button. See the changed definition of label in [Proposed terms](#proposed-terms).

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | `expanded` is `false` | The line with the icon that points down (A-1, M-2) |
| open | `expanded` is `true` | The same line, with the icon in its open look. [Q-4](#questions-to-the-owner) |
| hover | The pointer is on the line | [Q-2](#questions-to-the-owner) gives its look |
| focus-visible | The button has the keyboard focus | The focus ring of L-4 and K-2: 2 px in `color.focus`, 2 px outside the edge |

- "closed" and "open" are not states of the vocabulary. They are proposals: see [Proposed terms](#proposed-terms).
- The fixture `default` shows the closed line. The fixture `open` shows the open line. No fixture has the name `closed`.
- The 4 agent states do not apply. The page shows the `AgentState` of the task.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.control.medium` | `--ui-size-control-medium` | 34 px | K-1, L-3 | The height of the line |
| `border.width` | `--ui-border-width` | 1 px, transparent | K-1, L-4 | The border of the button, inside the 34 px |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | The labels and the values |
| `type.small` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The line. [Q-5](#questions-to-the-owner) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The values |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, M-1 | The labels and the icon |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% | K-1 | The fill at rest, only if Q-8 gives option B |
| `color.focus` | `--ui-color-focus` | The focus colour | L-4, K-2 | The focus ring |
| `focus.width`, `focus.offset` | `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4, K-2 | The focus ring |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The chevron icon |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | The gap between the icon and the text |
| No path: [Q-6](#questions-to-the-owner) | None | Open: Q-6 | L-3, K-1 | The gap between the label and the value of an item |
| No path: [Q-7](#questions-to-the-owner) | None | Open: Q-7 | K-1, K-6 | The gap between the items |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% | K-2 | The hover fill, only if Q-2 gives option B |
| `motion.hover` | `--ui-motion-hover` | 150 ms | M-3 | The fade of the hover fill, only if Q-2 gives option B |

- [Q-8](#questions-to-the-owner) gives the fill at rest. The line has no visible border: its border is transparent (K-1, L-4).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `button` with `type="button"` and `aria-expanded`. It has `aria-controls` only when `controls` has a value. Its name comes from its content: the `VisuallyHidden` text of `label`, then the items. So the name holds the visible text (WCAG 2.5.3). The labels and the values are text, so colour is never the only sign. The chevron icon has `aria-hidden="true"`, because the native expanded state says it |
| DS-2 | `color.text` on `color.page` and on `color.surface` needs 4.5:1, because 13 px is not large text: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.page`: 6.09 to 1 in light mode and 5.54 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). If Q-8 gives option B, `color.text` on the quiet fill: 15.28 and 14.04 to 1 in light mode, 13.70 and 12.46 to 1 in dark mode (C-5, B1). The test must compute `color.muted` on the quiet fill, and both inks on the hover fill if Q-2 gives option B |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, hover, focus-visible, focus ring, fixture, VisuallyHidden and ProgressLog. The names `summary`, `item` and `value` of the anatomy and the states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | On `:focus-visible` the button shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline |
| DS-6 | The line is 34 px high and takes the width of its content or more (K-1, L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | If Q-2 gives option B, the hover fill fades in 150 ms (M-3), and reduced motion stops it (M-5). The icon changes with no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "Work of the agent"`, `controls: "log-1"`, `items`: `{ id: "read", label: "Files read", value: "12" }`, `{ id: "changed", label: "Files changed", value: "3" }`, `{ id: "commands", label: "Commands", value: "5" }`, `{ id: "time", label: "Run time", value: "2 min" }` | A closed line |
| `open` | The same as `default`, with `expanded: true` | An open line |
| `short` | The same as `default`, with the items `read` and `changed` only | A line with 2 counts |
| `long` | 4 items with labels of 30 characters | A long line. [Q-3](#questions-to-the-owner) gives its look |

- The labels of the fixtures are neutral words, such as "Files read" and "Commands".

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-5 names mono for file names, commands and code. A count is none of these | A: the values in mono, the labels in the sans font. This option changes A-5. B: all text in the sans font |
| Q-2 | No rule gives the fill of the line at rest: see Q-8. M-3 fades the fill of a row or a button on hover. K-2 gives the hover of a quiet button, but no rule gives the hover of a button with no fill | A: no hover look. B: the quiet fill of K-2 (`color.fill.quiet-hover`), 150 ms |
| Q-3 | No rule says what a line does when it is wider than its parent | A: the line wraps to 2 rows and the row height grows. This option changes A-1. B: the items end with an ellipsis, one line. It needs a way to read the full text (WCAG 1.4.10) |
| Q-4 | No rule gives the open look of the icon | A: the chevron turns 180 degrees. B: the icon changes to `chevron_right` |
| Q-5 | No rule gives the type role of the line | A: Small of T-2. B: Body of T-2, 16 px |
| Q-6 | No rule gives the gap between the label and the value of an item | A: 5 px (`space.2`), 2 steps in of a control (L-3). B: 8 px (`space.3`), 1 step in of a control, as icon to text (L-3, K-1) |
| Q-7 | No rule gives the gap between the items | A: 8 px (`space.3`), as the gap between buttons (K-1). B: 13 px (`space.4`), as the gap between blocks of a card (K-6) |
| Q-8 | A-5 gives no fill rule for a WorkSummary. K-1 gives the quiet fill to each button other than the seal button | A: no fill at rest. This option changes K-1. B: the quiet fill of K-1 (`color.fill.quiet`), ink at 7% |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| summary | anatomy | The one closed line of a WorkSummary |
| item | anatomy | One label and its value in a WorkSummary |
| value | anatomy | The count or the run time of an item in a WorkSummary |
| open | state | A ProgressLog or an entry of it that shows its content. A WorkSummary is open when its ProgressLog is open |
| closed | state | A ProgressLog or an entry of it that does not show its content. A WorkSummary is closed when its ProgressLog is closed |
| label (changed definition) | anatomy | The visible or spoken text that names a component or a control, from a prop. |

- The definitions of the agent states in the vocabulary also say "open state" and "closed state". The proposals open and closed give these words a second use.
