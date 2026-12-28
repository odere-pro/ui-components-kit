---
description: "The spec of the AgentState: one of the 4 agent states shown in words, with a square mark in the colour of the state."
tags: [spec, component]
timestamp: 2026-12-21T16:00:00Z
---

# AgentState

Bottom line: an AgentState shows the state of an agent in words: working, waiting for input, error or done. A small square mark in the colour of the state is a second cue.

## Purpose

- The user sees at a glance what the agent does and if it needs the user (A-1, A-2).
- A page uses it in a `TaskCard`, in a `ToolCallCard` and next to the name of an agent. A row of a `ProgressLog` shows the state as an icon and a word of its own (A-5).
- The word always names the state. A spinner alone is not a state (A-2).
- The AgentState is one native `span` element. It shows the text of the prop `label` and the text of the prop `step`, each in its own `span`. The prop `state` sets the mark and the data attribute `data-state`.
- The agent sets the state to working when the task arrives, before it starts the work (A-1).
- The 2 open states are working and waiting for input. The 2 closed states are error and done. See [vocabulary.md](../docs/standard/vocabulary.md).
- While the state is working, a light band moves across the step text, or across the label if `step` is not set (A-2, M-3). The band is a style on `data-state="working"`, with no extra element. The band moves once for each new step, 2 s, linear, with no loop ([Q-8](#questions-to-the-owner), OQ-15).
- The state error shows the error icon at 16 px in front of the word (A-2, K-5, M-1).
- The AgentState writes no `style` attribute and no inline event handler.
- The AgentState is not a control. It has no keyboard use, and the Tab key passes over it.
- Screen reader: the spans have no role. A screen reader reads the label and the step as plain text. Each text is in its own `span`, so the 2 texts stay apart.
- A script changes the state on the page with 1 call: `stateChange.setAgentState(places, { state, label, step })` of the core package. See [The state from a script](#the-state-from-a-script).
- The contract has no prop for a live region. A page that must announce a change of state sets its own `role="status"` (WCAG 4.1.3).
- The mark and the error icon are decoration and have no text.
- The AgentState holds no fixed text. The word of each state comes from the prop `label`, and the step from the prop `step`.

## Anatomy

| Part | Definition |
|---|---|
| mark | The small square in the colour of the state, in front of the word (C-4). See [Proposed terms](#proposed-terms) |
| icon | The error icon `error_circle` at 16 px. It shows for the state error only (A-2, K-5, M-1, M-2) |
| label | The visible word of the state, from the prop `label`. It stays on 1 line |
| step | The text of the current step, from the prop `step`, such as "Reads the order list". It shows only if the prop is set. A long step wraps with the line height of its type role (T-2, [Q-10](#questions-to-the-owner)), and the AgentState grows in height (Q-5) |

- The AgentState has no slot. The word comes from the prop `label`, and the step from the prop `step`.
- The order is the mark, then the label, then the step. In the state error, the icon comes before the label (A-2, K-5).
- The state error shows the icon and no mark ([Q-6](#questions-to-the-owner)).
- The mark or the icon lines up with the first line of a step that wraps ([Q-9](#questions-to-the-owner)).
- Markup: the root `span` holds the mark, a `span` for the label, then a `span` for the step. The mark is a child `span` with `aria-hidden="true"`.
- One space character sits between the label and the step, so the 2 texts stay apart in a copy, with no style and for a screen reader (WCAG 1.3.1). The visible space is the CSS gap.
- In print and in forced colours, the band stops and the text is plain ink. In print the mark keeps its colour (`print-color-adjust: exact`).
- In the state error, the icon has `aria-hidden="true"`.
- The light band is a style on `data-state="working"` of the root `span`. It goes on the `span` of the step if `step` is set, else on the `span` of the label. It adds no element.
- The wash is the second cue of A-2. It is the ground of the AgentState in the states working, waiting for input and done ([Q-1](#questions-to-the-owner)). The AgentState then has a padding of 7 px on its inline sides (K-3) and corners of 5 px (`radius.small`, L-3). A `TaskCard` shows the wash through its AgentState.

## The state from a script

`stateChange.setAgentState(places, { state, label, step })` sets the state of 1 AgentState or more in 1 call.

- `places` is 1 element or a list of elements. An element is an AgentState, a [TaskCard](TaskCard.md), or an element that holds one of them. In an element that holds more than one, the first one changes.
- The values are the props of this component. With no `step`, the step text goes away. A TaskCard has no step, so the call gives the step only to the other places.
- The result has the look, the texts and the reading order of an AgentState that the server renders with these props.
- The light band moves again when the step or the state is new, and not for equal values (Q-8).
- The call stops with an error before it changes anything, if a value is wrong or if a place holds no AgentState.
- The call sends no event and says nothing to a screen reader. The page announces the change with its own `role="status"` (WCAG 4.1.3).
- In Svelte and React, a new prop value also changes the state. Use the props or the call for 1 AgentState, not the 2 together. If a new prop value comes after the call, the AgentState shows the new value and no part 2 times. A prop that does not change keeps the value of the call.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state. Each value is the code name of a term of the vocabulary |
| `label` | `string`, required | None | The word of the state that the user reads |
| `step` | `string` | None | The current step of the agent, such as "Reads the order list". The fixtures set it in the state working only |

- The code name of the state waiting for input is `waiting-for-input`, the spelling of the core contract. The vocabulary term keeps its words. The prop `state` and the attribute `data-state` use the code name.
- The AgentState sends no event.
- The prop names and the fixtures are the names of the contract of the core package.

## States

| State | When it applies | Look and rule |
|---|---|---|
| working | The agent does its task and needs nothing from a person | The mark in `color.agent.working` on the wash `color.agent.working-wash` (C-4). The light band moves across the step text if `step` is set, else across the label, 2 s a pass, linear (A-2, M-3). Reduced motion keeps the step text and the label still in ink (M-5). The band moves once for each new step, with no loop, from `color.text` to `color.muted` and back ([Q-8](#questions-to-the-owner), OQ-15) |
| waiting for input | `state` is `waiting-for-input`. The agent has stopped and a person must answer | The mark in `color.agent.waiting-for-input` on the wash `color.agent.waiting-for-input-wash` (C-4) |
| error | The task failed and the agent cannot go on alone | The error icon and the word (A-2, K-5). No mark ([Q-6](#questions-to-the-owner)). No wash (A-2, K-5) |
| done | The agent has finished the task | The mark in `color.agent.done` on the wash `color.agent.done-wash` (C-4) |

- The 4 agent states are the 4 states of this component. The AgentState has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`.
- A component that waits for data is `loading`, not `working` (vocabulary).

## Tokens

The component style reads only `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.agent.working`, `color.agent.waiting-for-input`, `color.agent.error`, `color.agent.done` | `--ui-color-agent-working` and the 3 others | Colour of the state in each mode | C-4 | The mark |
| `color.agent.working-wash`, `color.agent.waiting-for-input-wash`, `color.agent.done-wash` | `--ui-color-agent-working-wash` and the 2 others | 20% of the colour in light mode, 24% in dark mode | C-4 | The ground of the AgentState in the states working, waiting for input and done (Q-1) |
| `space.3`, `border.width` | `--ui-space-3`, `--ui-border-width` | 7 px: 8 px less 1 px | K-3 | The padding of the AgentState on its inline sides, when it has a wash |
| `radius.small` | `--ui-radius-small` | 5 px | L-3, L-5 | The corners of the wash |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-4 | The label, and the icon of the state error |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon. No token yet (SQ-6): the icon carries its own size |
| No path: [Q-3](#questions-to-the-owner) | None | 5 × 5 px | K-3, C-4 | The size of the mark |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1, A-5 | The label |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The label and the step (Q-4) |
| `space.2` | `--ui-space-2` | 5 px | K-3, L-3 | The gap from the mark or the icon to the label: the mark to word gap of a Badge (Q-7) |
| `duration.working`, `easing.working` | `--ui-duration-working`, `--ui-easing-working` | 2 s, linear | M-3 | One pass of the light band |

- The state error has no wash (A-2, K-5).
- The AgentState has no border. It is not a control (L-4).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `span` with no role. The label and the step are each in their own `span`, so a screen reader reads them apart. The label names the state in words, so colour is never the only sign (A-2). The mark and the error icon have `aria-hidden="true"`. The label says "error", so the icon needs no name. The Tab key passes over it |
| DS-2 | The label needs 4.5:1, because 13 px is not large text. `color.text` on each wash: 13.59 to 14.58 to 1 in light mode and 11.62 to 12.94 to 1 in dark mode (C-4). `color.text` on `color.page` and on `color.surface`: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). The mark is decoration, as the mark of a Badge (C-6, [Q-11](#questions-to-the-owner)), so it has no contrast need. With 3:1, some marks would fail: done on the light surface 2.85:1, the light marks on their washes 2.55 to 3.58:1, and error on its dark wash 2.76:1. At the lightest point of the light band, `color.muted` has 5.10:1 or more on the page and the surface, and 3.92 to 4.36:1 on a dark wash (Q-8). C-6 has the contrast of the agent aura |
| DS-3 | The style uses only the variables of the section "Tokens". Until Q-3 gives a path, do not write a raw px value for the mark |
| DS-4 | The spec uses the terms working, waiting for input, error, done, label, fixture and loading. The term mark is a proposal. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The AgentState is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The AgentState has no target size |
| DS-7 | The light band of the state working stops under reduced motion, and the step text and the label stay in ink (M-5). The component has no other transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ state: "working", label: "Working", step: "Reads the order list" }` | The state working, with the light band and the step |
| `working` | `{ state: "working", label: "Working", step: "Reads the order list" }` | The state working, with the light band and the step |
| `waitingForInput` | `{ state: "waiting-for-input", label: "Waiting for input" }` | The state waiting for input |
| `error` | `{ state: "error", label: "Error" }` | The state error, with its icon and no wash |
| `done` | `{ state: "done", label: "Done" }` | The state done |
| `long` | `{ state: "working", label: "Working", step: "Reads each order of the last week and compares the totals with the report of the store" }` | The state working with a long step. The step wraps, and the AgentState grows in height (Q-5) |

- The fixture names are the names of the core contract, so a story has the same id in each library.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A-2 gives the wash as a second cue, and K-5 says a row with an error has no wash. No rule says if the wash sits on the AgentState or on its row | Owner answer, 2026-12-22, round 3: option A. The wash is the ground of the AgentState, in the 3 states other than error. This also closes TaskCard Q-1: a TaskCard shows the wash through its AgentState |
| Q-2 | Closed. The vocabulary term `waiting for input` has spaces. A prop value and a data attribute need a code name | Owner answer, 2026-12-22: option A. The code name is `waiting-for-input`, the spelling of the core contract. The vocabulary term keeps its words |
| Q-3 | Closed. C-4 gives a small square and no size. K-3 gives 5 × 5 px for the Badge | Owner answer, 2026-12-22: option A. The size of the Badge mark, 5 px (`space.2`) |
| Q-4 | Closed. No rule gives the type role of the label | Owner answer, 2026-12-22: option A (TY-1). Small of T-2 |
| Q-5 | Closed. No rule says what a long step does | Owner answer, 2026-12-22: option B. The step wraps with the line height of its type role (T-2), and the AgentState grows in height |
| Q-6 | Closed. A-2 and K-5 give the state error its icon and its word. C-4 gives each state a square mark. No rule says if the error shows both | Owner answer, 2026-12-22: option A. The icon only |
| Q-7 | Closed. L-1 gives only the scale. No rule gives the gap from the mark or the icon to the label of an AgentState | Owner answer, 2026-12-22: option A. 5 px (`space.2`), the mark to word gap of a Badge (K-3), 1 step in of a small control (L-3) |
| Q-8 | Closed. The light band runs while the agent works, often more than 5 s, with no pause (WCAG 2.2.2). No rule gives its colours or the text pair at its lightest point | Owner answer, 2026-12-22: option A (OQ-15): the band moves once for each new step, 2 s, linear, with no loop. The band goes from `color.text` to `color.muted` and back to `color.text`. On a dark wash, `color.muted` has 3.92 to 4.36:1 (C-6) at the lightest point of the pass |
| Q-9 | Closed. Q-5 lets a long step wrap. No rule says where the mark or the icon sits next to text of more than one line | Owner answer, 2026-12-22: option A. The mark or the icon lines up with the first line of the text |
| Q-10 | Closed. The step has no colour, type role, gap or DS-2 pair. Q-4 gives the type role of the label only | Owner answer, 2026-12-22: option A. The look of the label: the same colour and role, 5 px (`space.2`) after the label |
| Q-11 | Closed. C-6 makes the state mark of a Badge decoration, because the word carries the state. No rule says if the mark of an AgentState is decoration too | Owner answer, 2026-12-22: option A. The mark is decoration, as the Badge mark (C-6). It has no contrast need |
| Q-12 | Closed. K-3 gave a Badge a padding of 8 px: 7 px and its 1 px border. The AgentState has no border, so 8 px made it 2 px wider than in the design guide | Owner answer, 2026-12-22 (K-3): 7 px, with no border |

- Each question of this spec has an owner answer. The Astro build follows them.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| mark | anatomy | The small square in the colour of the state, in front of the label of an AgentState |

- The term `step` of the vocabulary is one step of the type scale. In this spec, the part step and the prop `step` mean only a step of the agent.
