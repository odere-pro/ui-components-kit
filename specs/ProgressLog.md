---
description: "The spec of the ProgressLog: a closed log of the steps of an agent, under its message and apart from the conversation, where each step opens to show its detail."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# ProgressLog

Bottom line: a ProgressLog is a closed log under the message of an agent. It lists each step in one row, and a row opens to show the detail of the step.

## Purpose

- The user reads the work of an agent apart from the conversation, and opens a step only when needed (A-1).
- A page puts it under the message of an agent, under its `WorkSummary`. The page opens the log with the prop `open`.
- The markup is `ol > li > details > summary`. Each entry is one `li` with one native `details` element.
- The `ol` takes its name from the prop `label`, with `aria-label`.
- The `summary` of an entry is its row. It shows, in order, the icon of the state, the word of the state, the title of the step, its command and its run time (A-5). The word shows in the states error and waiting for input, because these 2 can need the user. In the states working and done it is visually hidden text. One space sits between each 2 texts, so they stay apart for a screen reader.
- The log is closed at the start. The prop `open` opens it. A closed log shows nothing: the `ol` has the attribute `hidden` (Q-7).
- An entry is closed at the start. No prop opens an entry.
- The user opens and closes an entry with the native `details`. The ProgressLog does not write this change back to a prop.
- An open entry shows its detail: the `ToolCallCard` of the `call` of the step. A step with no `call` has no detail. [Q-1](#questions-to-the-owner) gives how the detail comes in.
- The icon and the word of a row come from the `state` of its step. The `AgentState` of the step is in its `ToolCallCard`. The `AgentState` has no role.
- A page that must announce a change of state sets its own `role="status"`, outside any `summary` (WCAG 4.1.3).
- The step that is working shows its title in the muted ink, with one pass of a light band in the text colour (A-2, M-3, OQ-15). The `AgentState` of the `ToolCallCard` in an open entry does not run its own band. So a step has one band, also when the user opens its entry. With reduced motion (M-5), in print and in forced colours the title is plain ink.
- The ProgressLog writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the summary of each entry. The Enter key and the Space key open and close the entry. These are the native keys of `summary`.
- Screen reader: the list has the name from the prop `label`. Each summary reads the word of its state, then its title, its command and its run time, such as "Done Read the report src/report.ts 0:04". The native element gives the expanded state of each entry.
- No row is a live region, because no part of a row has a live role.
- The ProgressLog holds no fixed text. Each text comes from a prop or a slot.

## Anatomy

| Part | Definition |
|---|---|
| log | The native `ol` element, with `role="list"` and `aria-label` from the prop `label`. It holds the entries |
| entry | One `li` of the log. It holds one native `details` element for one step of the agent |
| row | The `summary` of an entry: the icon, the title, the command and the time |
| icon | The icon of the state at 16 px, in the muted ink (M-1, A-5): `bot` for working, `checkmark` for done, `error_circle` for error and `question_circle` for waiting for input ([Q-14](#questions-to-the-owner)) |
| state | The word of the state, after the icon. In the states error and waiting for input it shows in the text colour, at 13 px and on 1 line (A-2, C-4). In the states working and done it is visually hidden text |
| title | The text of the step. In a closed entry it is one line that ends with "…" when it is too long. It is 89 px wide or more, so a long state word or a long command leaves space for it. In an open entry it wraps, so the user reads all of it (Q-6) |
| command | The command, the file or the folder of the step in a native `code` element, in Fragment Mono and the muted ink (A-5). It takes half of the row at most, and is cut and wraps as the title |
| time | The run time of the step at the end side, in the muted ink with tabular figures. It is 34 px wide or more, so the times line up |
| detail | The content that shows when an entry is open. [Q-1](#questions-to-the-owner) gives how it comes in |

- The row of a closed entry is 34 px high (A-1, K-7, `size.row.compact`), plus the line of 1 px. This is a minimum height, not a fixed height, so text with more space still fits (WCAG 1.4.12).
- The log has no fill and no border around it (A-5). Each entry has a line of 1 px in the line colour at its end (Q-8). In an open entry, the line is under the detail, so the detail stays with its row.
- No mark shows that a row opens (Q-9). The row is a native `summary` with the pointer cursor, a fill on hover and the focus ring, so the user can find it.
- In print, a long title and a long command wrap, because paper has no entry to open.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the log. It goes to the `aria-label` of the `ol` |
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state of the whole log |
| `open` | `boolean` | `false` | The log is open. When it is `false`, the `ol` has the attribute `hidden` |
| `steps` | A list of `{ id, title, state, command, duration, call }` | None, required | One item for each step of the agent. The list can be empty while the agent has no step yet |
| `steps[].id` | `string`, required | None | The id of the step |
| `steps[].title` | `string`, required | None | The text of the step in its row |
| `steps[].state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state of the step. It gives the icon and the word of the row |
| `steps[].command` | `string` | No value | The command, the file or the folder of the step in its row, such as `git mv` or `docs/` |
| `steps[].duration` | `string` | No value | The run time of the step, such as "0:04". The page formats it |
| `steps[].call` | `{ tool, input, output }` | No value | The tool call of the step. An open entry shows it as its detail. See [Q-1](#questions-to-the-owner) |
| `steps[].call.tool` | `string`, required | None | The name of the tool, such as `read_file` |
| `steps[].call.input` | `string`, required | None | The input of the tool call, such as a file path |
| `steps[].call.output` | `string` | No value | The output of the tool call, such as "42 lines" |
| `steps[].call.outputIsCode` | `boolean` | `false` | The output is code. It goes to the `ToolCallCard` |
| `stateLabels` | `{ working, waiting-for-input, error, done }`, required | None | The word of each agent state, such as "Done". It is the word of each row, and it goes to each `ToolCallCard` |
| `callLabels` | `{ input, output }`, required | None | The labels of the input block and the output block of each `ToolCallCard` |

- The props follow the contract of `packages/core`. The contract wins.
- The code name of the state waiting for input is `waiting-for-input`. See Q-2 of the [AgentState](AgentState.md#questions-to-the-owner) spec.
- The prop `label` here names the log for a screen reader. See the changed definition of label in [Proposed terms](#proposed-terms).
- The link between a `WorkSummary` and the log is the job of the page. The page sets the prop `open` of the log after the event `summaryToggle` of the WorkSummary.
- The WorkSummary has no `aria-controls`, because no contract has a prop for the id of the log.
- No prop opens an entry at the start.
- The user toggle of a `details` is native. The ProgressLog does not write it back to a prop.
- The prop `stateLabels` gives the word of each state, and the prop `callLabels` the labels of the blocks. A page gives them in its own language.
- `progressLogProblems` of the core package refuses an empty `label`, an empty word in `stateLabels`, an empty label in `callLabels`, and a step with an empty `id`, `title` or state. In a call it refuses an empty `tool` or `input`.
- The ProgressLog sends no event.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The log is closed, or an entry is closed | A closed log shows nothing: the `ol` has the attribute `hidden` (A-1, Q-7). A closed entry shows its row only, 34 px high, with no fill and a line of 1 px under it (A-1, A-5, K-7) |
| open | The log is open, or an entry is open | An open log shows its rows, with each entry closed at the start. The row of an open entry shows its full title. The detail shows under its row. [Q-3](#questions-to-the-owner) gives its edge |
| hover | The pointer is over a row | The quiet fill, with the title, the command and the time in the text colour (C-6). It fades in 150 ms (M-3). See [Q-13](#questions-to-the-owner) |
| focus-visible | The summary has the keyboard focus | The focus ring of L-4 and K-2: 2 px in `color.focus`, 2 px outside the edge |

- Each entry also has the 4 agent states, as the icon and the word of its row (A-2, A-5). The prop `state` holds the agent state of the whole log.
- "closed" and "open" are not states of the vocabulary. They are proposals: see [Proposed terms](#proposed-terms).
- The fixture `default` shows the closed log. The fixture `open` shows the open log. No fixture has the name `closed`.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.compact` | `--ui-size-row-compact` | 34 px | A-1, K-7 | The minimum height of a row |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The state word, the title and the time |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1, A-5 | The command |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The state word, the command and the time |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400, letter spacing 0 | K-7, T-2 | The step text: Body, 16 px, as the text of a table row (Q-4) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-4 | The title, the state word, the light band of the working title, and all text of a row on hover |
| `color.focus` | `--ui-color-focus` | The focus colour | L-4, K-2 | The focus ring |
| `focus.width`, `focus.offset` | `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4, K-2 | The focus ring |
| `space.3` | `--ui-space-3` | 8 px | M-1, L-3 | The gap between the icon and the step text: an icon sits 1 step in from its text. The gap between the title, the command and the time. The space above the detail of an open entry (Q-12) |
| `space.4` | `--ui-space-4` | 13 px | L-1 | The space under the detail of an open entry. A row has no padding on its inline sides ([Q-5](#questions-to-the-owner)) |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon of the state. No token yet (SQ-6): the icon carries its own size |
| `space.5` | `--ui-space-5` | 21 px | L-1 | The indent of the detail of an open entry (Q-3) |
| `space.6` | `--ui-space-6` | 34 px | L-1 | The minimum width of the time |
| `space.8` | `--ui-space-8` | 89 px | L-1 | The minimum width of the title |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px in the line colour | A-5 | The line at the end of each entry (Q-8) |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% | M-3, C-6 | The fill of a row on hover (Q-13) |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the hover fill |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The icon, the command, the time and the working title: 5.10:1 or more on the page and the surface (C-5) |
| `duration.working`, `easing.working` | `--ui-duration-working`, `--ui-easing-working` | 2 s, linear | M-3 | The light band of the working step |

- The log has no fill of its own and no border around it (A-5).
- The row of an entry has square corners, as a compact table row (K-7, L-5).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `ol`, `li`, `details` and `summary` elements. The `ol` has `aria-label` from the prop `label`. The `ol` also has `role="list"`, because Safari with VoiceOver drops the list role of a list with `list-style: none`, and the user then does not hear the count of steps. This is an exception to the native-first rule (owner answer, 2026-12-22). A closed log has the attribute `hidden` on the `ol`, so a screen reader and the Tab key skip it. No part of a row has a live role. Each state has its own icon and its word next to it, so colour is never the only sign. The word shows in the states error and waiting for input, and is hidden text in the 2 others (A-2, A-5). The icon has `aria-hidden="true"`. The native element gives the expanded state |
| DS-2 | `color.text` on `color.page` and on `color.surface` needs 4.5:1: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). `color.muted` on the same 2 grounds: 6.09 and 5.62 to 1 in light mode, 5.54 and 5.10 to 1 in dark mode (C-5). On the hover fill, all text is `color.text`, and the icon is muted: it needs 3:1 (C-6). The line of an entry is decoration only and has no contrast need (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms working, waiting for input, error, done, label, slot, hover, focus-visible, focus ring, fixture, AgentState, ToolCallCard and WorkSummary. The names `log`, `entry`, `row`, `title`, `time` and `detail` of the anatomy and the states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | On `:focus-visible` the summary shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline |
| DS-6 | A row is 34 px high or more and takes the width of the log (A-1, K-7). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The light band of a working step stops under reduced motion, and its title is ink (M-5). Reduced motion also stops the hover fade of 150 ms. An entry opens with no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `stateLabels`: the 4 words of the vocabulary, `callLabels: { input: "Input", output: "Output" }`, `label: "2 steps"`, `state: "working"`, `steps`: `{ id: "s1", title: "Read the report", state: "done", command: "src/report.ts", duration: "0:04", call: { tool: "read_file", input: "src/report.ts", output: "42 lines" } }`, `{ id: "s2", title: "Count the open orders", state: "working", command: "data/orders.csv", duration: "0:09" }` | The closed log: the `ol` has the attribute `hidden`, so nothing shows (Q-7) |
| `open` | The same as `default`, with `open: true`. The step `s2` has `call: { tool: "count_rows", input: "data/orders.csv" }`, with no output yet | The open log with each entry closed, and the light band on the last step. The story opens the working step to show its card with no second band |
| `working` | The same as `default` | The log while the agent works. The log is closed, so nothing shows. See [Q-10](#questions-to-the-owner) |
| `waitingForInput` | The `stateLabels` and `callLabels` of `default`, `label: "2 steps"`, `state: "waiting-for-input"`, `open: true`, `steps`: `{ id: "s1", title: "Read the report", state: "done", command: "src/report.ts", duration: "0:04", call: { tool: "read_file", input: "src/report.ts", output: "42 lines" } }`, `{ id: "s2", title: "Ask which week to count", state: "waiting-for-input" }` | A log that waits for an answer of a person |
| `error` | The `stateLabels` and `callLabels` of `default`, `label: "2 steps"`, `state: "error"`, `open: true`, `steps`: `{ id: "s1", title: "Read the report", state: "done", command: "src/report.ts", duration: "0:04", call: { tool: "read_file", input: "src/report.ts", output: "42 lines" } }`, `{ id: "s2", title: "Open the order list", state: "error", command: "data/orders.csv", duration: "0:01", call: { tool: "read_file", input: "data/orders.csv" } }` | A log whose last step failed, with its icon and word |
| `done` | The same as `default`, with `state: "done"` on the log and on the step `s2` | A log whose steps are all done. The log is closed, so nothing shows. See [Q-10](#questions-to-the-owner) |
| `long` | The `stateLabels` and `callLabels` of `default`, `label: "12 steps"`, `state: "working"`, `open: true`, `steps`: 12 items `{ id: "s1", title: "Step 1 with a long title that tells what the agent does now", state: "done", command: "src/reports/week-1.ts", duration: "0:01" }` to `s12`. The step `s12` has `state: "working"` | Many steps with long titles. Each title ends with "…" until the user opens its entry (Q-6) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `eachStateNarrow` | The props of `open`, with 4 steps, one for each state. Each step has a long title, a command and a time. The parent is 320 px wide | The icon, the word, the title, the command and the time in one row of 34 px |
| `tool-call` | The same as `open`. A test clicks the summary of the entry `s1` to open it. Its detail is a `ToolCallCard` with its fixture `default` | An open entry whose detail is a `ToolCallCard`. [Q-1](#questions-to-the-owner) gives how the card comes in |

- The step titles of the fixtures are neutral, such as "Read the report".
- In a story, the detail of a step with no `call` is a neutral line of text.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-1 says a row opens to show its `ToolCallCard`. The vocabulary has this term, and [ToolCallCard](ToolCallCard.md) is its spec. No rule says how the ProgressLog gets the card. With option A, the form of a slot for each step in each library is also open | Owner answer, 2026-12-22: option B. The ProgressLog takes the props of a `ToolCallCard` for each step from `call` and draws it. The contract gives `stateLabels` and `callLabels` |
| Q-2 | Closed. A-5 gives the log no fill. M-3 fades the fill of a row on hover. No rule gives the hover look of a row with no fill | Owner answer, 2026-12-22: option A, no hover look. The row then had a chevron. Q-13 asks again, because Q-9 removes the chevron |
| Q-3 | Closed. No rule gives the edge of an open step | Owner answer, 2026-12-22: option A. No edge. The detail is indented by 21 px (`space.5`), with 13 px (`space.4`) under it |
| Q-4 | Closed. K-7 gives text of 16 px for a table row. T-2 has no role for a log row | Owner answer, 2026-12-22: option A. The text of a log row is Body of T-2 (`type.body.*`), 16 px, as K-7 |
| Q-5 | Closed. No rule gives the padding of a log row on its inline sides. K-7 gives 13 px between the columns of a compact row | Owner answer, 2026-12-22: option B. No padding on the inline sides, so the log lines up with the message |
| Q-6 | To confirm. No rule said what a long step text does in a row of 34 px | Built as the design guide, to confirm (A-5): a long title ends with "…", and the open row shows the full title. This replaces option B, a row that grows |
| Q-7 | Closed. A closed log still shows its rows, so the toggle of a `WorkSummary` opens nothing. No rule says what a closed log shows | Owner answer, 2026-12-22: option A. A closed log shows nothing: the `ol` has the attribute `hidden` |
| Q-8 | Closed. K-7 gives a compact row of 33 px plus a 1 px line. A-5 gave the log no border | Owner answer, 2026-12-22 (A-1, A-5): each row is 34 px, plus a line of 1 px in the line colour under it. This replaces option B, no line |
| Q-9 | To confirm. The first build showed a chevron in each row. The design guide shows the icon of the state and no mark that the row opens | Built as the design guide, to confirm (A-5): the icon of the state, and the row opens with no chevron. This replaces `chevron_down` |
| Q-10 | Closed. Q-7 hides a closed log. The core contract fixtures `working` and `done` have no `open`, so they show nothing | Owner answer, 2026-12-22: option B. The fixtures stay closed, and a test checks the attribute `hidden` |
| Q-11 | Closed. Q-3 A indents the detail by 21 px (`space.5`). The step text starts 24 px in: the icon of 16 px and the gap of 8 px. 24 px is not a step of L-1 | Owner answer, 2026-12-22: option A. 21 px (`space.5`), a step of L-1 |
| Q-12 | Closed. The detail started at the edge of its row, so the focus ring of the row was drawn over the first line of the `ToolCallCard`. The ring ends 4 px under the row (L-4). No rule gives the space above the detail | Owner answer, 2026-12-22: 8 px (`space.3`) above the detail |
| Q-13 | Open. A row has no chevron (Q-9), so the user needs another sign that it opens. Q-2 gave no hover look. No rule gives one | Option A, built until the owner answers: the quiet fill (`color.fill.quiet`), as the fill of a row in M-3, with the title, the command and the time in `color.text` (C-6). Option B: no fill, and an underline of the title |
| Q-14 | Open. A-5 gives a row the icon of its state. The design guide shows only working (`bot`) and done (`checkmark`), and A-2 gives the error icon. No rule gives the icon of waiting for input | Option A, built until the owner answers: `question_circle`, the help icon of M-2. Option B: `chat`, the message icon of M-2 |
| Q-15 | Closed. A-2 and C-4 say that the state is always a word. A-5 gave a row only a hidden word, so a closed row with an error showed the icon alone | A-2 and C-4 win: a row in the state error or waiting for input shows its word next to its icon. A row in the state working or done stays as the design guide draws it |

- Q-6 and Q-9 follow the design guide and replace an earlier owner answer. The owner confirms them. Q-13 and Q-14 wait for an owner answer. Each other question has one, and the Astro build follows it.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| log | anatomy | The closed list of the steps of an agent in a ProgressLog |
| entry | anatomy | One item of a ProgressLog for one step of an agent, with a row and a detail |
| row | anatomy | The line of an entry that stays visible when the entry is closed |
| detail | anatomy | The content of an entry that shows only when the entry is open |
| open | state | A ProgressLog or an entry of it that shows its content. A WorkSummary is open when its ProgressLog is open |
| closed | state | A ProgressLog or an entry of it that does not show its content. A WorkSummary is closed when its ProgressLog is closed |
| label (changed definition) | anatomy | The visible or spoken text that names a component or a control, from a prop. |

- The term `step` of the vocabulary is one step of the type scale. So this spec names the part `entry`, and "step" means only a step of the agent.
- The definitions of the agent states in the vocabulary also say "open state" and "closed state". The proposals open and closed give these words a second use.
