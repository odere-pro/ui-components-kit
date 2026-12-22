---
description: "The spec of the AgentState: one of the 4 agent states shown in words, with a square mark in the colour of the state."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# AgentState

Bottom line: an AgentState shows the state of an agent in words: working, waiting for input, error or done. A small square mark in the colour of the state is a second cue.

## Purpose

- The user sees at a glance what the agent does and if it needs the user (A-1, A-2).
- A page uses it in a `TaskCard`, in a `ProgressLog` row and next to the name of an agent.
- The word always names the state. A spinner alone is not a state (A-2).
- The AgentState shows the text of the prop `label` in one native `span` element. The prop `state` sets the mark and the data attribute `data-state`.
- The agent sets the state to working when the task arrives, before it starts the work (A-1).
- The 2 open states are working and waiting for input. The 2 closed states are error and done. See [vocabulary.md](../docs/standard/vocabulary.md).
- While the state is working, a light band moves across the words (A-2, M-3). The band is a style on `data-state="working"`, with no extra element. [Q-8](#questions-to-the-owner) asks for its colours and its stop.
- The state error shows the error icon at 16 px in front of the word (A-2, K-5, M-1).
- The AgentState writes no `style` attribute and no inline event handler.
- The AgentState is not a control. It has no keyboard use, and the Tab key passes over it.
- Screen reader: with the prop `live` true, the span has `role="status"`. Then a change of `state` or `label` is read once, politely (WCAG 4.1.3).
- With `live` false, the span has no role, and a screen reader reads the label as plain text.
- The mark and the error icon are decoration and have no text.
- The AgentState holds no fixed text. The word of each state comes from the prop `label`.

## Anatomy

| Part | Definition |
|---|---|
| mark | The small square in the colour of the state, in front of the word (C-4). See [Proposed terms](#proposed-terms) |
| icon | The error icon `error_circle` at 16 px. It shows for the state error only (A-2, K-5, M-1, M-2) |
| label | The visible word of the state, from the prop `label` |

- The AgentState has no slot. The word comes from the prop `label` only.
- The order is the mark, then the label. In the state error, the icon comes before the label (A-2, K-5).
- [Q-6](#questions-to-the-owner) asks if the mark also shows in the state error.
- Markup: the root `span` holds the mark, then the label text. The mark is a child `span` with `aria-hidden="true"`.
- In the state error, the icon has `aria-hidden="true"`.
- The light band is a style on `data-state="working"` of the root `span`. It adds no element.
- The wash is the second cue of A-2. See [Q-1](#questions-to-the-owner) for its place.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `state` | `working`, `waiting for input`, `error` or `done` | None, required | The agent state. The 4 values are the terms of the vocabulary |
| `label` | `string`, required | None | The word of the state that the user reads |
| `live` | `boolean` | `false` | When true, the span has `role="status"`, and a screen reader reads each change once |

- The value `waiting for input` is written `waiting-for-input` in a code name. See [Q-2](#questions-to-the-owner).
- The page sets `live` on one AgentState for each task, outside any `summary` element.
- A `ProgressLog` row and a `ToolCallCard` never set `live`.
- The AgentState sends no event.
- No contract of the core package exists yet for this component. When it merges, the contract wins and this spec changes to match it.

## States

| State | When it applies | Look and rule |
|---|---|---|
| working | The agent does its task and needs nothing from a person | The mark in `color.agent.working`. The light band moves across the label, 2 s a pass, linear (A-2, M-3). Reduced motion keeps the label still in ink (M-5). [Q-8](#questions-to-the-owner) asks for the colours and the stop of the band |
| waiting for input | The agent has stopped and a person must answer | The mark in `color.agent.waiting` (C-4) |
| error | The task failed and the agent cannot go on alone | The error icon and the word (A-2, K-5). [Q-6](#questions-to-the-owner) asks if the mark in `color.agent.error` also shows. No wash (A-2, K-5) |
| done | The agent has finished the task | The mark in `color.agent.done` (C-4) |

- The 4 agent states are the 4 states of this component. The AgentState has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`.
- A component that waits for data is `loading`, not `working` (vocabulary).

## Tokens

The component style reads only `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.agent.working`, `color.agent.waiting`, `color.agent.error`, `color.agent.done` | `--ui-color-agent-working` and the 3 others | Colour of the state in each mode | C-4 | The mark |
| `color.agent.working-wash`, `color.agent.waiting-wash`, `color.agent.done-wash` | `--ui-color-agent-working-wash` and the 2 others | 20% of the colour in light mode, 24% in dark mode | C-4 | The wash, only if Q-1 gives option A or B |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-4 | The label, and the icon of the state error |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon |
| No path: [Q-3](#questions-to-the-owner) | None | 5 × 5 px | K-3, C-4 | The size of the mark |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | The label |
| `type.small` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The label. [Q-4](#questions-to-the-owner) asks for the role |
| No path: [Q-7](#questions-to-the-owner) | None | Q-7 gives it | K-3, L-3 | The gap from the mark or the icon to the label |
| `motion.working` | `--ui-motion-working` | 2 s, linear | M-3 | One pass of the light band |

- The state error has no wash (A-2, K-5).
- The AgentState has no border. It is not a control (L-4).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `span`. With `live` true, it has `role="status"` (WCAG 4.1.3). The label names the state in words, so colour is never the only sign (A-2). The mark and the error icon have `aria-hidden="true"`. The label says "error", so the icon needs no name. The Tab key passes over it |
| DS-2 | The label needs 4.5:1, because 13 px is not large text. `color.text` on each wash: 13.59 to 14.58 to 1 in light mode and 11.62 to 12.94 to 1 in dark mode (C-4). `color.text` on `color.page` and on `color.surface`: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). Each mark needs 3:1 on its ground. C-5 has no row for the 4 agent colours on the page, the surface or the wash. The test must compute them. The test also computes the text pair under the light band, at its lightest point, when Q-8 gives the colours. The glow is decoration and has no need (C-6) |
| DS-3 | The style uses only the variables of the section "Tokens". Until Q-3 and Q-7 give a path, do not write a raw px value for the mark or the gap |
| DS-4 | The spec uses the terms working, waiting for input, error, done, label, fixture and loading. The term mark is a proposal. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The AgentState is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The AgentState has no target size |
| DS-7 | The light band of the state working stops under reduced motion, and the label stays in ink (M-5). The component has no other transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ state: "working", label: "Working" }` | The state working, with the light band |
| `waiting` | `{ state: "waiting for input", label: "Waiting for input" }` | The state waiting for input |
| `error` | `{ state: "error", label: "Error" }` | The state error, with its icon and no wash |
| `done` | `{ state: "done", label: "Done" }` | The state done |
| `long` | `{ state: "waiting for input", label: "Waiting for an answer to 3 questions about the plan" }` | A long label. [Q-5](#questions-to-the-owner) gives its look |
| `live` | `{ state: "working", label: "Working", live: true }` | The span with `role="status"`. A screen reader reads a change of the label once |

- The fixture names follow the names of the other specs, so a story has the same id in each library.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-2 gives the wash as a second cue, and K-5 says a row with an error has no wash. No rule says if the wash sits on the AgentState or on its row | A: the wash is the ground of the AgentState, in the 3 states other than error. B: the wash is the ground of the row that holds the AgentState, such as a `TaskCard`. C: no wash, and the mark alone is the second cue. This option changes A-2 and C-4 |
| Q-2 | The vocabulary term `waiting for input` has spaces. A prop value and a data attribute need a code name | A: `waiting-for-input`. B: `waiting` |
| Q-3 | C-4 gives a small square and no size. K-3 gives 5 × 5 px for the Badge | A: the size of the Badge mark, 5 px (`space.2`). B: a separate path that the token package names |
| Q-4 | No rule gives the type role of the label | A: Small of T-2. B: Label of T-2, uppercase |
| Q-5 | No rule says what a long label does | A: the label stays on one line and the AgentState grows in width only. This option needs a way to read the full text. B: the label wraps with the line height of T-2 |
| Q-6 | A-2 and K-5 give the state error its icon and its word. C-4 gives each state a square mark. No rule says if the error shows both | A: the icon only. B: the icon and the mark |
| Q-7 | L-1 gives only the scale. No rule gives the gap from the mark or the icon to the label of an AgentState | A: 5 px (`space.2`), the mark to word gap of a Badge (K-3), 1 step in of a small control (L-3). B: 8 px (`space.3`), 1 step in of a control (L-3) |
| Q-8 | The light band runs while the agent works, often more than 5 s, with no pause (WCAG 2.2.2). No rule gives its colours or the text pair at its lightest point | A: the band runs one pass each time the step text changes. B: a page control stops it. With A or B, the owner also gives the colours of the band |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| mark | anatomy | The small square in the colour of the state, in front of the label of an AgentState |
