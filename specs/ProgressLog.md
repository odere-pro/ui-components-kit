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
- The `summary` of an entry is its row. It shows, in order, the icon, the title of the step, then its `AgentState`. One space sits between the title and the `AgentState`, so the 2 texts stay apart for a screen reader.
- The log is closed at the start. The prop `open` opens it. A closed log shows nothing: the `ol` has the attribute `hidden` (Q-7).
- An entry is closed at the start. No prop opens an entry.
- The user opens and closes an entry with the native `details`. The ProgressLog does not write this change back to a prop.
- An open entry shows its detail: the `ToolCallCard` of the `call` of the step. A step with no `call` has no detail. [Q-1](#questions-to-the-owner) gives how the detail comes in.
- Each row passes the `state` of its step to an `AgentState`. The `AgentState` has no role.
- A page that must announce a change of state sets its own `role="status"`, outside any `summary` (WCAG 4.1.3).
- The step that is working shows the light band over its title, one pass for each step (A-2, M-3, OQ-15). The `AgentState` of the row and the `AgentState` of the `ToolCallCard` in an open entry do not run their own band. So a step has one band, also when the user opens its entry. In print and in forced colours the title is plain ink.
- The ProgressLog writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the summary of each entry. The Enter key and the Space key open and close the entry. These are the native keys of `summary`.
- Screen reader: the list has the name from the prop `label`. Each summary reads its text and its state in words. The native element gives the expanded state of each entry.
- No row is a live region, because the `AgentState` has no role.
- The ProgressLog holds no fixed text. Each text comes from a prop or a slot.

## Anatomy

| Part | Definition |
|---|---|
| log | The native `ol` element, with `role="list"` and `aria-label` from the prop `label`. It holds the entries |
| entry | One `li` of the log. It holds one native `details` element for one step of the agent |
| row | The `summary` of an entry: the step text, its `AgentState` and the icon |
| icon | The icon at 16 px that shows if the entry is open, in the colour of the step text (M-1). [Q-9](#questions-to-the-owner) gives its name and its open look |
| detail | The content that shows when an entry is open. [Q-1](#questions-to-the-owner) gives how it comes in |

- The row is at least 34 px high (A-1, K-7, `size.row.compact`). This is a minimum height, not a fixed height, so text with more space still fits (WCAG 1.4.12).
- The log has no fill and no border (A-5). No line sits between the rows ([Q-8](#questions-to-the-owner)).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the log. It goes to the `aria-label` of the `ol` |
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state of the whole log |
| `open` | `boolean` | `false` | The log is open. When it is `false`, the `ol` has the attribute `hidden` |
| `steps` | A list of `{ id, title, state, call }` | None, required | One item for each step of the agent |
| `steps[].id` | `string`, required | None | The id of the step |
| `steps[].title` | `string`, required | None | The text of the step in its row |
| `steps[].state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state of the step. It goes to the `AgentState` of the row |
| `steps[].call` | `{ tool, input, output }` | No value | The tool call of the step. An open entry shows it as its detail. See [Q-1](#questions-to-the-owner) |
| `steps[].call.tool` | `string`, required | None | The name of the tool, such as `read_file` |
| `steps[].call.input` | `string`, required | None | The input of the tool call, such as a file path |
| `steps[].call.output` | `string` | No value | The output of the tool call, such as "42 lines" |
| `steps[].call.outputIsCode` | `boolean` | `false` | The output is code. It goes to the `ToolCallCard` |
| `stateLabels` | `{ working, waiting-for-input, error, done }`, required | None | The word of each agent state, such as "Done". It goes to the `AgentState` of each row and to each `ToolCallCard` |
| `callLabels` | `{ input, output }`, required | None | The labels of the input block and the output block of each `ToolCallCard` |

- The props follow the contract of `packages/core`. The contract wins.
- The code name of the state waiting for input is `waiting-for-input`. See Q-2 of the [AgentState](AgentState.md#questions-to-the-owner) spec.
- The prop `label` here names the log for a screen reader. See the changed definition of label in [Proposed terms](#proposed-terms).
- The link between a `WorkSummary` and the log is the job of the page. The page sets the prop `open` of the log after the event `summaryToggle` of the WorkSummary.
- The WorkSummary has no `aria-controls`, because no contract has a prop for the id of the log.
- No prop opens an entry at the start.
- The user toggle of a `details` is native. The ProgressLog does not write it back to a prop.
- The prop `stateLabels` gives the word of each state, and the prop `callLabels` the labels of the blocks. A page gives them in its own language.
- `progressLogProblems` of the core package refuses an empty `label`, an empty word in `stateLabels` and an empty label in `callLabels`.
- The ProgressLog sends no event.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The log is closed, or an entry is closed | A closed log shows nothing: the `ol` has the attribute `hidden` (A-1, Q-7). A closed entry shows its row only, at least 34 px high, with no fill and no border (A-1, A-5, K-7) |
| open | The log is open, or an entry is open | An open log shows its rows, with each entry closed at the start. The detail of an open entry shows under its row. [Q-3](#questions-to-the-owner) gives its edge |
| hover | The pointer is over a row | [Q-2](#questions-to-the-owner) gives its look |
| focus-visible | The summary has the keyboard focus | The focus ring of L-4 and K-2: 2 px in `color.focus`, 2 px outside the edge |

- Each entry also has the 4 agent states, through its `AgentState` (A-2). The prop `state` holds the agent state of the whole log.
- "closed" and "open" are not states of the vocabulary. They are proposals: see [Proposed terms](#proposed-terms).
- The fixture `default` shows the closed log. The fixture `open` shows the open log. No fixture has the name `closed`.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.row.compact` | `--ui-size-row-compact` | 34 px | A-1, K-7 | The minimum height of a row |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The step text |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400, letter spacing 0 | K-7, T-2 | The step text: Body, 16 px, as the text of a table row (Q-4) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, M-1 | The step text and the icon |
| `color.focus` | `--ui-color-focus` | The focus colour | L-4, K-2 | The focus ring |
| `focus.width`, `focus.offset` | `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4, K-2 | The focus ring |
| `space.3` | `--ui-space-3` | 8 px | M-1, L-3 | The gap between the icon and the step text: an icon sits 1 step in from its text. The space above the detail of an open entry (Q-12) |
| `space.4` | `--ui-space-4` | 13 px | K-7 | The gap between the step text and the state: the gap between the columns of a compact row. A row has no padding on its inline sides ([Q-5](#questions-to-the-owner)) |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon that shows if an entry is open. [Q-9](#questions-to-the-owner) gives its name. No token yet (SQ-6): the icon carries its own size |
| `space.5` | `--ui-space-5` | 21 px | L-1 | The indent of the detail of an open entry (Q-3) |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The lightest point of the light band of the working step: 5.10:1 or more on the page and the surface (C-5) |
| `duration.working`, `easing.working` | `--ui-duration-working`, `--ui-easing-working` | 2 s, linear | M-3 | The light band of the working step |

- The log has no fill token and no border token (A-5).
- The row of an entry has square corners, as a compact table row (K-7, L-5).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `ol`, `li`, `details` and `summary` elements. The `ol` has `aria-label` from the prop `label`. The `ol` also has `role="list"`, because Safari with VoiceOver drops the list role of a list with `list-style: none`, and the user then does not hear the count of steps. This is an exception to the native-first rule (owner answer, 2026-12-22). A closed log has the attribute `hidden` on the `ol`, so a screen reader and the Tab key skip it. The `AgentState` of each row has no role, so no row is a live region. The `AgentState` gives each step its state in words, so colour is never the only sign (A-2). The icon has `aria-hidden="true"`. The native element gives the expanded state |
| DS-2 | `color.text` on `color.page` and on `color.surface` needs 4.5:1: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). The log has no fill, so the text sits on the ground of the message. The line of Q-8 is decoration only and has no contrast need (C-5). The pairs of the `AgentState` are in its spec |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms working, waiting for input, error, done, label, slot, hover, focus-visible, focus ring, fixture, AgentState, ToolCallCard and WorkSummary. The names `log`, `entry`, `row` and `detail` of the anatomy and the states open and closed are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | On `:focus-visible` the summary shows a 2 px outline in `color.focus`, 2 px outside its edge (L-4, K-2). Never remove the outline |
| DS-6 | A row is at least 34 px high and takes the width of the log (A-1, K-7). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The light band of a working step stops under reduced motion (M-5). If Q-2 gives a hover fade of 150 ms, reduced motion stops it. An entry opens with no transition, and the icon changes with no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `stateLabels`: the 4 words of the vocabulary, `callLabels: { input: "Input", output: "Output" }`, `label: "2 steps"`, `state: "working"`, `steps`: `{ id: "s1", title: "Read the report", state: "done", call: { tool: "read_file", input: "src/report.ts", output: "42 lines" } }`, `{ id: "s2", title: "Count the open orders", state: "working" }` | The closed log: the `ol` has the attribute `hidden`, so nothing shows (Q-7) |
| `open` | The same as `default`, with `open: true`. The step `s2` has `call: { tool: "count_rows", input: "data/orders.csv" }`, with no output yet | The open log with each entry closed, and the light band on the last step. The story opens the working step to show its card with no second band |
| `working` | The same as `default` | The log while the agent works. The log is closed, so nothing shows. See [Q-10](#questions-to-the-owner) |
| `waitingForInput` | The `stateLabels` and `callLabels` of `default`, `label: "2 steps"`, `state: "waiting-for-input"`, `open: true`, `steps`: `{ id: "s1", title: "Read the report", state: "done", call: { tool: "read_file", input: "src/report.ts", output: "42 lines" } }`, `{ id: "s2", title: "Ask which week to count", state: "waiting-for-input" }` | A log that waits for an answer of a person |
| `error` | The `stateLabels` and `callLabels` of `default`, `label: "2 steps"`, `state: "error"`, `open: true`, `steps`: `{ id: "s1", title: "Read the report", state: "done", call: { tool: "read_file", input: "src/report.ts", output: "42 lines" } }`, `{ id: "s2", title: "Open the order list", state: "error", call: { tool: "read_file", input: "data/orders.csv" } }` | A log whose last step failed, with its icon and word |
| `done` | The same as `default`, with `state: "done"` on the log and on the step `s2` | A log whose steps are all done. The log is closed, so nothing shows. See [Q-10](#questions-to-the-owner) |
| `long` | The `stateLabels` and `callLabels` of `default`, `label: "12 steps"`, `state: "working"`, `open: true`, `steps`: 12 items `{ id: "s1", title: "Step 1 with a long title that tells what the agent does now", state: "done" }` to `s12`. The step `s12` has `state: "working"` | Many steps with long titles. [Q-6](#questions-to-the-owner) gives the look of a long title |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `tool-call` | The same as `open`. A test clicks the summary of the entry `s1` to open it. Its detail is a `ToolCallCard` with its fixture `default` | An open entry whose detail is a `ToolCallCard`. [Q-1](#questions-to-the-owner) gives how the card comes in |

- The step titles of the fixtures are neutral, such as "Read the report".
- In a story, the detail of a step with no `call` is a neutral line of text.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-1 says a row opens to show its `ToolCallCard`. The vocabulary has this term, and [ToolCallCard](ToolCallCard.md) is its spec. No rule says how the ProgressLog gets the card. With option A, the form of a slot for each step in each library is also open | Owner answer, 2026-12-22: option B. The ProgressLog takes the props of a `ToolCallCard` for each step from `call` and draws it. The contract gives `stateLabels` and `callLabels` |
| Q-2 | Closed. A-5 gives the log no fill. M-3 fades the fill of a row on hover. No rule gives the hover look of a row with no fill | Owner answer, 2026-12-22: option A. No hover look |
| Q-3 | Closed. No rule gives the edge of an open step | Owner answer, 2026-12-22: option A. No edge. The detail is indented by 21 px (`space.5`), with 13 px (`space.4`) under it |
| Q-4 | Closed. K-7 gives text of 16 px for a table row. T-2 has no role for a log row | Owner answer, 2026-12-22: option A. The text of a log row is Body of T-2 (`type.body.*`), 16 px, as K-7 |
| Q-5 | Closed. No rule gives the padding of a log row on its inline sides. K-7 gives 13 px between the columns of a compact row | Owner answer, 2026-12-22: option B. No padding on the inline sides, so the log lines up with the message |
| Q-6 | Closed. No rule says what a long step text does in a row of 34 px | Owner answer, 2026-12-22: option B. The row grows in height |
| Q-7 | Closed. A closed log still shows its rows, so the toggle of a `WorkSummary` opens nothing. No rule says what a closed log shows | Owner answer, 2026-12-22: option A. A closed log shows nothing: the `ol` has the attribute `hidden` |
| Q-8 | Closed. K-7 gives a compact row of 33 px plus a 1 px line. A-5 gives the log no border. No rule says if a line sits between the rows of a log | Owner answer, 2026-12-22: option B. No line between the rows |
| Q-9 | Closed. The tokens give an icon that shows if an entry is open, but no rule gives its name or its open look | Owner answer, 2026-12-22: option A. `chevron_down` (M-2), turned 180 degrees when the entry is open |
| Q-10 | Closed. Q-7 hides a closed log. The core contract fixtures `working` and `done` have no `open`, so they show nothing | Owner answer, 2026-12-22: option B. The fixtures stay closed, and a test checks the attribute `hidden` |
| Q-11 | Closed. Q-3 A indents the detail by 21 px (`space.5`). The step text starts 24 px in: the icon of 16 px and the gap of 8 px. 24 px is not a step of L-1 | Owner answer, 2026-12-22: option A. 21 px (`space.5`), a step of L-1 |
| Q-12 | Closed. The detail started at the edge of its row, so the focus ring of the row was drawn over the first line of the `ToolCallCard`. The ring ends 4 px under the row (L-4). No rule gives the space above the detail | Owner answer, 2026-12-22: 8 px (`space.3`) above the detail |

- Each question of this spec has an owner answer. The Astro build follows them.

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
