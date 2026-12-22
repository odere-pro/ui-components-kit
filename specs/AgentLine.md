---
description: "The draft spec of the AgentLine: one quiet line above a card of an agent, with the bot icon, the word for its role, its state and its time."
tags: [spec, component]
timestamp: 2026-12-22T12:56:00Z
---

# AgentLine

Bottom line: an AgentLine is one quiet line at the top of a card of an agent, such as a ChangePreview. It shows the bot icon, the word "Agent", the state in words and an optional time.

## Purpose

- The user sees that the card comes from an agent, and what the agent waits for (A-1, A-2).
- A page puts it above the title of a [ChangePreview](ChangePreview.md) or in a [Card](Card.md).
- The [AgentLabel](AgentLabel.md) is for the text of 16 px next to a name. The [AgentState](AgentState.md) has a wash and a mark. Neither gives this line in the Label role, so it is a component of its own (Q-1).
- The AgentLine shows the state in words. It has no wash and no mark.
- The AgentLine is a native `p` element. It is not a heading.
- It sets no live region. A page that must announce a change of state sets its own `role="status"`, as the AgentState spec says (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- The AgentLine writes no `style` attribute and no inline event handler.
- Keyboard: the AgentLine is not a control. The Tab key passes over it.
- Screen reader: it reads the word, the state and the time. It does not read the icon or the dots. A comma that is visually hidden divides 2 parts.
- The letters are uppercase by style only, so a screen reader reads words and not letters.
- The AgentLine holds no fixed text except the signs between 2 parts. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `p` | `root` | The line |
| icon | An icon with `aria-hidden="true"` | `icon` | The bot icon at 16 px (A-5) |
| label | `span` | `label` | The word for the role, from the prop `label` |
| state | `span` | `state` | The word of the state, from the prop `stateLabel` |
| time | `span` | `time` | The run time, from the prop `time` |
| divider | `span` with `aria-hidden="true"` | `divider` | A middle dot between 2 parts |

- The line wraps between 2 parts. The icon stays at the first line.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The word that says the writer is an agent, such as "Agent" |
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state. The root writes it as `data-state` |
| `stateLabel` | `string`, required | None | The word of the state |
| `time` | `string` | No value | The run time, such as "12.4 s". The page formats it |

- The AgentLine sends no event.
- Core refuses an empty text and a `state` that is not one of the 4 values.

## States

| State | When it applies | Look and rule |
|---|---|---|
| working | `state` is `working` | The word of the state. No light band (A-2, Q-2) |
| waiting for input | `state` is `waiting-for-input` | The word of the state (A-2) |
| error | `state` is `error` | The error icon takes the place of the bot icon, in front of the word (A-2, K-5, Q-3) |
| done | `state` is `done` | The word of the state (A-2) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, M-1 | The text and the icon |
| `space.3` | `--ui-space-3` | 8 px | L-3, M-1 | The icon to the text |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | A-5, M-1 | The icon |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The text, with tabular figures |
| `type.label.*` | `--ui-type-label-*` | 13 px on 21 px, uppercase | T-2 | The text (Q-1) |

- The space from the line to the title is 13 px, the gap between blocks of a card (K-6). The card sets it, because a component has no outer margin (L-3).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `p`. The state is in words (WCAG 1.4.1). The icon and the dots have `aria-hidden="true"`. No ARIA role |
| DS-2 | `color.muted` on `color.surface`: 5.62 and 5.10 to 1. On the page: 6.09 and 5.54 to 1 (C-5). The text needs 4.5 to 1. Do not put the line on a wash, because muted text there is under 4.5 to 1 in dark mode (C-6) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms working, waiting for input, error, done and label. AgentLine is a proposal. See [Proposed terms](#proposed-terms) |
| DS-5 | The AgentLine is not a control and has no focus ring |
| DS-6 | The AgentLine has no target size |
| DS-7 | The AgentLine has no transition and no animation |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Agent", state: "waiting-for-input", stateLabel: "Waiting for input", time: "12.4 s" }` | A planned change that waits for the user |
| `working` | `{ label: "Agent", state: "working", stateLabel: "Working" }` | No time |
| `error` | `{ label: "Agent", state: "error", stateLabel: "Error", time: "3.1 s" }` | The error icon |
| `done` | `{ label: "Agent", state: "done", stateLabel: "Done", time: "42 s" }` | A finished run |
| `long` | `{ label: "Agent of the weekly report", state: "waiting-for-input", stateLabel: "Waiting for input from the owner of the store", time: "1 h 12 min 4 s" }` | A line that wraps |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | The guide draws the line in the Label role, muted, with the word and the state in one text. The rules have the AgentLabel and the AgentState for these 2 facts | A: the AgentLine, a small component. B: an AgentLabel and an AgentState in one row, with the wash. The guide then changes. Recommended: A. The seal button of the card stays the one strong mark |
| Q-2 | A-2 gives each state a small square and a wash as a second cue, and working text a light band. The guide shows only words here | A: words only, because the word carries the state. B: the square mark in front of the state. Recommended: A |
| Q-3 | A-2 shows an error with its icon. The line already has the bot icon | A: the error icon takes the place of the bot icon. B: 2 icons. Recommended: A |
| Q-4 | The [ChangePreview](ChangePreview.md) has no place for this line | A: a later change adds a slot above the title of the ChangePreview. B: the ChangePreview renders the AgentLine from its own props. Recommended: B, because the state then follows the decision of the user |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| AgentLine | component | One quiet line above a card of an agent, with its role, its state and its time |
| stateLabel | anatomy | The word of the state of an agent that a component shows |
| divider | anatomy | The middle dot between 2 parts of one line |
