---
description: "The spec of the TaskCard: a card that shows a task of an agent, its state, its age, its agent, its branch and the size of its diff, with a quiet button to open the review."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# TaskCard

Bottom line: a TaskCard is a card for one task of an agent. It shows the task, its `AgentState`, its age, its branch and the size of its diff.

## Purpose

- The user sees each task of an agent and its state in a list, and opens its review (A-1).
- A page uses it in a list of tasks, with one TaskCard for each task.
- The TaskCard is one native `article` element with an `h3` heading for the title.
- It holds an `AgentState` with the state of the task (A-2). The TaskCard passes `state` and `stateLabel` to it.
- A script changes the state on the page with `stateChange.setAgentState(places, { state, label })` of the core package. A `step` in the call changes nothing on a TaskCard. With a list of places, 1 call sets a TaskCard and an [AgentState](AgentState.md#the-state-from-a-script) of the same task, so the 2 never show different states. The rest of the card does not change.
- The TaskCard sets no live region. A page that must announce a change of state sets its own `role="status"`, as the [AgentState](AgentState.md) spec says (WCAG 4.1.3).
- The quiet button opens the `ReviewPanel` of the task. The TaskCard sends the event `review`. The page opens the panel.
- The quiet button is a `plain` [Button](Button.md) with the props `describedBy` and `hidden`. Its `value` is `review`, and the behaviour `taskReview` reads it as `data-value`.
- The behaviour `taskReview` of the core package shows the button when it binds (JS-1). With no script, the card shows no button. A held Enter or Space does not send `review` again.
- The quiet button has `aria-describedby` with the id of the heading, so a screen reader reads the task with the button (WCAG 2.4.6).
- The TaskCard makes a unique id for the heading.
- The TaskCard has no border (A-5, K-6). The wash of A-2 is the ground of the `AgentState` only (Q-1). The fill of the card is `color.surface` in each state.
- The `AgentState` draws the wash in the 3 states other than error (AgentState Q-1 A), so the card itself has none.
- In the state error, the card has no wash (A-2, K-5).
- The TaskCard writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the quiet button only. The card is not a control.
- Screen reader: it reads the state in words, the age, the heading, the agent, the branch, the size of the diff, and the button. This is the order of the look (WCAG 1.3.2).
- The agent, the branch and the diff size are a `dl` list. Each `dd` comes from its value props (WCAG 1.3.1).
- The text of each `dt` comes from the prop `texts` (Q-8). Each `dt` is visually hidden, because the icon of its line shows the same (Q-7). The word of the age is hidden text before the age.
- The TaskCard holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| title | The `h3` heading of the task, from the prop `title` |
| state | The `AgentState` of the task |
| age | The age of the task, from the prop `age` |
| agent | The bot icon and the name of the agent, from the prop `agent`, in a `span` (A-5). Only with a name |
| branch | The branch icon and the branch name, from the prop `branch`, in a native `code` element in Fragment Mono (A-5, Q-3) |
| diff size | The file icon and the size of the diff, from the props `added`, `removed` and `filesChanged`, such as "+42 −8 in 3 files" |
| review | The quiet button that opens the `ReviewPanel`, with the icon `chevron_right` at 16 px and the label from the prop `openLabel` |

- The TaskCard has no slot. Each text comes from a prop.
- In the diff size, the signs `+` and `−` have `aria-hidden="true"`. The second sign is a real minus sign (U+2212). A visually hidden word from `texts.added` or `texts.removed` comes before each count, as in the lines of the `InlineDiff` (InlineDiff Q-8). A screen reader reads "Diff size: Added 16 Removed 1 in 2 files".
- The number of files is optional. With no `filesChanged`, the line shows only the 2 counts.
- In print, the review button does not show, as the button of a CopyButton. The facts and the state show.
- The first row is a `header` with the `AgentState` at the start side and the age at the end side (A-5).
- The agent, the branch and the diff size are one `dl`, in this order, with a line for each. With no `agent`, the list starts with the branch. Each fact is a `div` that holds its `dt` and its `dd`. The `dd` holds the icon and the value.
- The DOM order is the order of the look (A-5, Q-6): the header, the `h3` title, the facts, then the button.
- When the header is too narrow, the age goes under the `AgentState`.
- A long title, a long name of an agent and a long branch name wrap (Q-5). No text is cut.
- The padding is 21 px and the corners are 13 px (A-5, K-6).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The task |
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state. It goes to the `AgentState` |
| `stateLabel` | `string`, required | None | The word of the state. It goes to the `AgentState` |
| `age` | `string`, required | None | The age of the task, such as "4 min". The page formats it |
| `agent` | `string` | No value | The name of the agent that does the task, such as "agent-2". It needs `texts.agent` |
| `branch` | `string`, required | None | The branch name, such as "open-orders" |
| `added` | `number`, required | None | The count of lines that the diff adds, such as 16 |
| `removed` | `number`, required | None | The count of lines that the diff removes, such as 1 |
| `filesChanged` | `number` | No value | The count of files that the diff changes, such as 2. It needs `texts.filesChanged` |
| `openLabel` | `string`, required | None | The label of the quiet button, such as "Open the review" |
| `texts` | `{ age, agent, branch, diffSize, added, removed, filesChanged }`, required | None | The hidden words of the facts, and the text of the number of files. See [Q-8](#questions-to-the-owner) |
| `texts.age` | `string`, required | None | The hidden word before the age, such as "Age" |
| `texts.agent` | `string` | No value | The hidden `dt` text of the agent, such as "Agent". Required with `agent` |
| `texts.branch` | `string`, required | None | The hidden `dt` text of the branch, such as "Branch" |
| `texts.diffSize` | `string`, required | None | The hidden `dt` text of the diff size, such as "Diff size" |
| `texts.added` | `string`, required | None | The spoken word before the count of added lines, such as "Added". It is visually hidden |
| `texts.removed` | `string`, required | None | The spoken word before the count of removed lines, such as "Removed". It is visually hidden |
| `texts.filesChanged` | `string` | No value | The text after the 2 counts, such as "in {count} files". `{count}` takes the value of `filesChanged`. The page picks the text for a count of 1 |

| Event | Payload | When |
|---|---|---|
| `review` | None | The user clicks the quiet button, or presses Enter or Space on it |

Each event is a DOM `CustomEvent`. Svelte and React also have a callback prop for it. See [Events](README.md#events).

- The prop names and the fixtures are the names of the contract of the core package.
- A-1 gives the content.
- The code name of the state waiting for input is `waiting-for-input`. See [AgentState](AgentState.md) Q-2.
- The core contract has `texts` (owner answer to Q-8, 2026-12-22). It gives the name of the event in `taskCardEvents`. `taskCardProblems` lists an empty text, a count that is not a whole number of 0 or more, a `filesChanged` with no `{count}` in its text, and an `agent` with no `texts.agent`. `taskCardFiles` gives the text of the number of files. The name `texts` and its keys `age`, `branch` and `diffSize` are proposals of this spec. See [Proposed terms](#proposed-terms).

## States

| State | When it applies | Look and rule |
|---|---|---|
| working | `state` is `working` | The `AgentState` shows the light band (A-2, M-3) |
| waiting for input | `state` is `waiting-for-input` | The `AgentState` shows the mark and the word (A-2, C-4) |
| error | `state` is `error` | The `AgentState` shows the icon and the word. The card has no wash (K-5) |
| done | `state` is `done` | The `AgentState` shows the mark and the word (A-2, C-4) |

- The 4 states are the agent states of A-2. The TaskCard passes them to its `AgentState`.
- The card has no `hover` state. The quiet button has its own `hover`, `focus-visible`, `pressed` and `disabled` states (K-2).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | A-5, K-6, C-2 | The fill of the card in each state (Q-1) |
| `space.5` | `--ui-space-5` | 21 px | A-5, K-6, L-1 | The padding of the card, and the gap between cards |
| `space.4` | `--ui-space-4` | 13 px | K-6, L-1 | The gap between the header, the title, the facts and the button |
| `space.3` | `--ui-space-3` | 8 px | K-6, L-1, L-3 | The smallest gap between the `AgentState` and the age |
| `space.2` | `--ui-space-2` | 5 px | L-3 | The gap between the facts, and between an icon and its text |
| `radius.large` | `--ui-radius-large` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The age, the agent, the branch, the diff size and their icons, on `color.surface` (Q-2) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | The title, the age, the agent and the diff size |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1, A-5 | The branch name (Q-3) |
| `type.h4.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the facts (Q-4) |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px, ink in print | C-8, K-6, L-4 | The edge of the card in print |

- The card has no border on the screen (A-5, K-6). In print, the surface is the paper, so the card has a 1 px edge inside its size (C-8).
- The card has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `article` with an `h3` heading for the title. The `AgentState` gives the state in words, so colour is never the only sign. The facts are a `dl` with a `dt` and a `dd` for each fact (WCAG 1.3.1). The prop `texts` gives the text of each `dt` (Q-8). Each `dt` is hidden text, and each icon has `aria-hidden="true"`. A quiet Button opens the review. It has `aria-describedby` with the id of the heading (WCAG 2.4.6). The card is not a control and has no ARIA role of its own |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). The text needs 4.5:1. The card has no wash (Q-1), so the facts stay on `color.surface`. `color.muted` on a dark wash has 3.92 to 4.36:1, under 4.5:1 (C-6), so muted facts must not sit on a wash. The pairs of the `AgentState` and the quiet button are in their specs |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms working, waiting for input, error, done, label, slot, hover, focus-visible, pressed, disabled, Button and fixture. The names of the anatomy follow A-1. The prop name `texts` is a proposal. See [Proposed terms](#proposed-terms) |
| DS-5 | The card is not a control and has no focus ring. The quiet button shows its 2 px ring in `color.focus` (L-4, K-2) |
| DS-6 | The quiet button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. The card has no target size |
| DS-7 | The TaskCard has no transition. The light band of the `AgentState` and the fade of the button stop under reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ title: "Count only the open orders", state: "working", stateLabel: "Working", age: "4 min", branch: "open-orders", added: 16, removed: 1, openLabel: "Open the review" }` | A working task |
| `working` | `{ title: "Count only the open orders", state: "working", stateLabel: "Working", age: "4 min", branch: "open-orders", added: 16, removed: 1, openLabel: "Open the review" }` | A working task |
| `waitingForInput` | `{ title: "Count only the open orders", state: "waiting-for-input", stateLabel: "Waiting for input", age: "4 min", branch: "open-orders", added: 16, removed: 1, openLabel: "Open the review" }` | A task that needs the user |
| `error` | `{ title: "Count only the open orders", state: "error", stateLabel: "Error", age: "4 min", branch: "open-orders", added: 16, removed: 1, openLabel: "Open the review" }` | A failed task, with no wash |
| `done` | `{ title: "Count only the open orders", state: "done", stateLabel: "Done", age: "4 min", branch: "open-orders", added: 16, removed: 1, openLabel: "Open the review" }` | A finished task |
| `agent` | The props of `waitingForInput`, `agent: "agent-2"` | A task with the name of its agent |
| `longAgent` | The props of `working`, `agent: "the-agent-that-writes-the-weekly-report-of-each-store"` | A long name, which wraps |
| `long` | `{ title: "Count only the open orders of each store and write the totals into the weekly report", state: "working", stateLabel: "Working", age: "4 min", branch: "a-branch-with-a-long-name-for-the-weekly-report-of-each-store", added: 1240, removed: 318, openLabel: "Open the review" }` | A long title, a long branch and large diff counts. [Q-5](#questions-to-the-owner) gives their look |

- Each fixture also has `filesChanged` and `texts: { age: "Age", branch: "Branch", diffSize: "Diff size", added: "Added", removed: "Removed", filesChanged: "in {count} files" }` (Q-8, Q-9). `filesChanged` is 2, or 96 in `long`. The fixture `done` has no `filesChanged`. The fixtures `agent` and `longAgent` also have `texts.agent: "Agent"`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-2 gives a wash as a second cue. No rule says where it sits on a card | Owner answer, 2026-12-22: option A. The wash is the ground of the `AgentState` only. It is option A of [AgentState](AgentState.md) Q-1, which the `AgentState` builds |
| Q-2 | Closed. No rule gives the colour of the age, the branch and the diff size | Owner answer, 2026-12-22: option A. All in `color.muted`. All text on a wash or a quiet fill is `color.text` |
| Q-3 | To confirm. A-5 named mono for file names, commands and code, and not for a branch | Built as the design guide, to confirm (A-5): the branch name is in Fragment Mono. This replaces option B, the sans font |
| Q-4 | Closed. No rule gives the type role of the title and the facts | Owner answer, 2026-12-22: option A. The title is H4 of T-2 (`type.h4.*`), and the facts are Small (`type.small.*`) |
| Q-5 | Closed. No rule says what a long title or a long branch does | Owner answer, 2026-12-22: option B. Both wrap |
| Q-6 | To confirm. A-1 gives the order of the parts only in a list. No rule gave the layout | Built as the design guide, to confirm (A-5): the state and the age in the first row, then the title, then the branch and the diff size on a line of their own, then the button. This replaces the title in the first row |
| Q-7 | To confirm. No rule gave the look of the `dt` text of the facts | Built as the design guide, to confirm (A-5): each fact has an icon, and its word is hidden text. This replaces a `dt` that shows |
| Q-8 | Closed. The core contract has no prop for the text of each `dt` of the facts | Owner answer, 2026-12-22: the core contract adds a text for each `dt` of the facts |
| Q-9 | To confirm. The design guide shows the number of files in the diff size, and the contract had no value for it | Built as the design guide, to confirm: the number of files is an optional value |
| Q-10 | Closed. No rule gave a place for the name of the agent | Owner answer, 2026-12-27: option A. One more fact, above the branch, with the bot icon (A-5) |

## Proposed terms

The terms of the anatomy are the names of A-1. The spec proposes this prop name:

| Term | Group | Definition |
|---|---|---|
| texts | anatomy | The prop of a TaskCard with the text of each `dt` of the facts: `age`, `branch` and `diffSize` |
