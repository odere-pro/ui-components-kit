---
description: "The spec of the TaskCard: a card that shows a task of an agent, its state, its age, its branch and the size of its diff, with a quiet button to open the review."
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
- The TaskCard sets no live region. A page that must announce a change of state sets its own `role="status"`, as the [AgentState](AgentState.md) spec says (WCAG 4.1.3).
- The quiet button opens the `ReviewPanel` of the task. It is a `Button` ([Button](Button.md)). The TaskCard sends the event `review`. The page opens the panel.
- The quiet button has `aria-describedby` with the id of the heading, so a screen reader reads the task with the button (WCAG 2.4.6).
- The TaskCard makes a unique id for the heading.
- The TaskCard has no border (A-5, K-6). The place of the wash of A-2 follows [Q-1](#questions-to-the-owner).
- In the state error, the card has no wash (A-2, K-5).
- The TaskCard writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the quiet button only. The card is not a control.
- Screen reader: it reads the heading, the state in words, the age, the branch, the size of the diff, and the button.
- The age, the branch and the diff size are a `dl` list. Each `dd` comes from its value props (WCAG 1.3.1).
- The text of each `dt` comes from the prop `texts`. The core contract adds it (Q-8). [Q-7](#questions-to-the-owner) asks for the look of the `dt`.
- The TaskCard holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| title | The `h3` heading of the task, from the prop `title` |
| state | The `AgentState` of the task |
| age | The age of the task, from the prop `age` |
| branch | The branch name, from the prop `branch`, in the sans font (T-1, Q-3) |
| diff size | The size of the diff, from the props `added` and `removed` |
| review | The quiet button that opens the `ReviewPanel`, with the label from the prop `openLabel` |

- The TaskCard has no slot. Each text comes from a prop.
- The age, the branch and the diff size are one `dl`, in this order. Each fact is a `dt` and a `dd`.
- The look of the `dt` waits on [Q-7](#questions-to-the-owner).
- The DOM order of the parts waits on [Q-6](#questions-to-the-owner).
- The padding is 21 px and the corners are 13 px (A-5, K-6).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The task |
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state. It goes to the `AgentState` |
| `stateLabel` | `string`, required | None | The word of the state. It goes to the `AgentState` |
| `age` | `string`, required | None | The age of the task, such as "4 min". The page formats it |
| `branch` | `string`, required | None | The branch name, such as "open-orders" |
| `added` | `number`, required | None | The count of lines that the diff adds, such as 16 |
| `removed` | `number`, required | None | The count of lines that the diff removes, such as 1 |
| `openLabel` | `string`, required | None | The label of the quiet button, such as "Open the review" |
| `texts` | `{ age, branch, diffSize }`, required | None | The text of each `dt` of the facts. The core contract adds it. See [Q-8](#questions-to-the-owner) |
| `texts.age` | `string`, required | None | The `dt` text of the age, such as "Age" |
| `texts.branch` | `string`, required | None | The `dt` text of the branch, such as "Branch" |
| `texts.diffSize` | `string`, required | None | The `dt` text of the diff size, such as "Diff size" |

| Event | Payload | When |
|---|---|---|
| `review` | None | The user clicks the quiet button, or presses Enter or Space on it |

Astro: a DOM `CustomEvent` that bubbles. Svelte: a callback prop `on<event>`. React: a callback prop `on<Event>`.

- The prop names and the fixtures are the names of the contract of the core package.
- A-1 gives the content.
- The code name of the state waiting for input is `waiting-for-input`. See [AgentState](AgentState.md) Q-2.
- The core contract adds `texts` (owner answer to Q-8, 2026-12-22). The name `texts` and its keys `age`, `branch` and `diffSize` are proposals of this spec. See [Proposed terms](#proposed-terms).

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
| `color.surface` | `--ui-color-surface` | The card ground | A-5, K-6, C-2 | The fill of the card. If Q-1 gives option B, only in the state error |
| `color.agent.working-wash`, `color.agent.waiting-for-input-wash`, `color.agent.done-wash` | `--ui-color-agent-working-wash` and the 2 others | 20% of the colour in light mode, 24% in dark mode | C-4 | The fill of the card in the 3 states other than error, only if Q-1 gives option B |
| `space.5` | `--ui-space-5` | 21 px | A-5, K-6, L-1 | The padding of the card, and the gap between cards |
| `space.4` | `--ui-space-4` | 13 px | K-6, L-1 | The gap between blocks |
| `space.3` | `--ui-space-3` | 8 px | K-6, L-1 | The gap between the label, the title and the text |
| `radius.large` | `--ui-radius-large` | 13 px | A-5, K-6, L-5 | The corners |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-4, C-6 | The title. Each fact on a wash, if Q-1 gives option B |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The age, the branch and the diff size on `color.surface` only. [Q-2](#questions-to-the-owner) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | The title, the age and the branch name (Q-3) |
| `type.h4.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The title and the facts. [Q-4](#questions-to-the-owner) |

- The card has no border (A-5, K-6).
- The card has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `article` with an `h3` heading for the title. The `AgentState` gives the state in words, so colour is never the only sign. The facts are a `dl` with a `dt` and a `dd` for each fact (WCAG 1.3.1). The prop `texts` gives the text of each `dt` (Q-8). The native `button` of the Button opens the review. It has `aria-describedby` with the id of the heading (WCAG 2.4.6). The card is not a control and has no ARIA role of its own |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). The text needs 4.5:1. If Q-1 gives option B, `color.text` on each wash: 13.59 to 14.58 to 1 in light mode and 11.62 to 12.94 to 1 in dark mode (C-4). Then all text on a wash is `color.text`, also the facts (C-4, C-6). `color.muted` on a dark wash has only 3.92 to 4.36:1 (C-6). The pairs of the `AgentState` and the quiet button are in their specs |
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
| `long` | `{ title: "Count only the open orders of each store and write the totals into the weekly report", state: "working", stateLabel: "Working", age: "4 min", branch: "a-branch-with-a-long-name-for-the-weekly-report-of-each-store", added: 1240, removed: 318, openLabel: "Open the review" }` | A long title, a long branch and large diff counts. [Q-5](#questions-to-the-owner) gives their look |

- The fixtures of the contract set no `texts`. A story sets `texts: { age: "Age", branch: "Branch", diffSize: "Diff size" }` until the core contract adds it (Q-8).

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-2 gives a wash as a second cue. No rule says where it sits on a card | A: the wash is the ground of the `AgentState` only. B: the wash is the fill of the card in the 3 states other than error. C: no wash. This option changes A-2 and C-4. See [AgentState](AgentState.md) Q-1 |
| Q-2 | No rule gives the colour of the age, the branch and the diff size | A: all in `color.muted`. B: the age in `color.muted`, the branch and the diff size in `color.text`. With A or B, all text on a wash is `color.text` (C-4, C-6) |
| Q-3 | Closed. A-5 names mono for file names, commands and code. A branch name is not on the list | Owner answer, 2026-12-22: option B. The branch name is in the sans font (`font.sans`, T-1). A-5 does not change |
| Q-4 | No rule gives the type role of the title and the facts | A: H4 for the title, Small for the facts. B: Body for the title, Small for the facts |
| Q-5 | No rule says what a long title or a long branch does | A: the title wraps and the branch ends with an ellipsis. This option needs a way to read the full text. B: both wrap |
| Q-6 | A-1 gives the order of the parts only in a list. No rule gives the layout | A: the title and the state in the first row, then the facts, then the button at the end. B: the button in the first row, at the end |
| Q-7 | No rule gives the look of the `dt` text of the facts | A: the `dt` shows, in the colour and the role of its fact. B: the `dt` is for a screen reader only, as in a `VisuallyHidden` |
| Q-8 | Closed. The core contract has no prop for the text of each `dt` of the facts | Owner answer, 2026-12-22: the core contract adds a text for each `dt` of the facts |

## Proposed terms

The terms of the anatomy are the names of A-1. The spec proposes this prop name:

| Term | Group | Definition |
|---|---|---|
| texts | anatomy | The prop of a TaskCard with the text of each `dt` of the facts: `age`, `branch` and `diffSize` |
