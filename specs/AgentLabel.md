---
description: "The spec of the AgentLabel: the bot icon and the name of an agent, on each message of the agent."
tags: [spec]
timestamp: 2026-12-21T20:49:08Z
---

# AgentLabel

Bottom line: an AgentLabel names an agent. It shows the bot icon, the name of the agent and the word "Agent". Each message, log and change of an agent has one.

## Purpose

- The user sees at a glance which agent wrote a message, ran a log or made a change (A-1).
- A page puts it at the start of an agent message, above a `ProgressLog` and in a `ReviewPanel`.
- The AgentLabel is one native `span` element. It is not a control.
- The bot icon is `bot` at 16 px, next to text of 16 px, with a gap of 8 px (A-5, M-1, M-2).
- The AgentLabel writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key passes over it.
- Screen reader: it reads the name and the word as plain text. The icon is decoration and has no text.
- The AgentLabel holds no fixed text. The name and the word come from props.

## Anatomy

| Part | Definition |
|---|---|
| icon | The bot icon at 16 px, in front of the text (A-5, M-1) |
| name | The name of the agent, from the prop `agent`. A long name wraps with the line height of its type role, 26 px (`type.body.*`, T-2), and the AgentLabel grows in height (Q-3) |
| role | The word "Agent", from the prop `label` |

- The AgentLabel has no slot. Each text comes from a prop.
- [Q-1](#questions-to-the-owner) gives the order of the name and the word.
- [Q-5](#questions-to-the-owner) asks where the icon sits next to a name that wraps.
- Markup: the root `span` holds, in order, the icon, then one `span` for each text part.
- The visible space between the parts is a CSS gap. One space character sits between the 2 text spans, so the words stay apart in a copy, with no style and for a screen reader (WCAG 1.3.1). The flex layout does not show the space.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `agent` | `string`, required | None | The name of the agent, such as "agent-2" |
| `label` | `string`, required | None | The word that says the writer is an agent, such as "Agent" |

- The prop names and the fixtures are the names of the contract of the core package.
- A-1 gives the content.
- The AgentLabel sends no event.

## States

- The AgentLabel has no state. It always shows the icon, the name and the word (A-1, A-5). A long name wraps, and the AgentLabel grows in height (Q-3).
- The AgentLabel has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`.
- The 4 agent states do not apply. The page shows the `AgentState` of the task.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | A-5, M-1 | The bot icon. No token yet (SQ-6): the icon carries its own size |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, M-1 | The name, and the icon (M-1: the icon takes the colour of its text) |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The word, only if Q-2 gives option A |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The name and the word |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px | A-5, T-2 | The name and the word |
| `space.3` | `--ui-space-3` | 8 px | M-1, L-1 | The gap between the icon and the text |

- The AgentLabel has no fill, no border and no motion token.
- [Q-4](#questions-to-the-owner) gives the gap between the name and the word. Until then, do not write a raw px value for it.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `span`. The icon has `aria-hidden="true"`, because the name and the word say it. The Tab key passes over it |
| DS-2 | `color.text` on `color.surface` and on `color.page` needs 4.5:1: 16.29 and 17.66 to 1 in light mode, 15.12 and 16.44 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). `color.muted` on `color.page`: 6.09 to 1 in light mode and 5.54 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms label, slot, fixture and the 4 agent states. The terms of the anatomy follow A-1. The AgentLabel is not a control, so the prop `label` uses the changed definition of label in the [Proposed terms](ProgressLog.md#proposed-terms) of the ProgressLog spec |
| DS-5 | Not a control. The AgentLabel is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The AgentLabel has no target size |
| DS-7 | The AgentLabel has no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `agent: "agent-2"`, `label: "Agent"` | The icon, the name and the word |
| `long` | `agent: "agent-for-the-weekly-report-of-the-north-store"`, `label: "Agent"` | A long name. It wraps, and the AgentLabel grows in height (Q-3) |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-1 lists the name, the word and the icon. No rule gives their order | A: the icon, the name, then the word. B: the icon, the word, then the name |
| Q-2 | No rule gives the colour of the word "Agent" | A: the word in `color.muted`, the name in `color.text`. B: both in `color.text` |
| Q-3 | Closed. No rule says what a long name does | Owner answer, 2026-12-22: option B. The name wraps with the line height of its type role (T-2), and the AgentLabel grows in height |
| Q-4 | M-1 gives 8 px from the icon to the text. No rule gives the gap between the name and the word | A: one CSS gap of 8 px (`space.3`) between all parts (M-1). B: 8 px from the icon to the text, and 5 px (`space.2`) between the name and the word, 2 steps in of a control (L-3) |
| Q-5 | Q-3 lets a long name wrap. No rule says where the icon sits next to text of more than one line | A: the icon lines up with the first line of the text. B: the icon is centred on the height of the text, as the text of a table row (K-7) |

- The Astro build of wave 2 uses option A of Q-1, Q-4 and Q-5 until the owner answers. The coordinator has the 3 questions. An answer to Q-4 or Q-5 changes only the style file. An answer to Q-1 also changes the markup and its tests.

## Proposed terms

None. The terms of the anatomy are the names of A-1.
