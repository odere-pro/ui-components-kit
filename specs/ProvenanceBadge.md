---
description: "The spec of the ProvenanceBadge: a mark with the sparkle icon and the agent name, above a text that an agent wrote."
tags: [spec]
timestamp: 2026-12-21T20:49:05Z
---

# ProvenanceBadge

Bottom line: a ProvenanceBadge marks a text that an agent wrote. It shows the sparkle icon, the words "Written by" and the name of the agent.

## Purpose

- The user sees at a glance which words an agent wrote and which words are the user's own (A-1, A-3).
- A page puts it above each text that an agent wrote. The text under it is muted ink (A-3).
- The ProvenanceBadge is one native `span` element. It is not a control.
- The sparkle icon is `sparkle` at 16 px (M-1, M-2).
- The ProvenanceBadge writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key passes over it.
- Screen reader: it reads the words and the name as plain text. The icon is decoration and has no text.
- The page links the text that the agent wrote to the badge with `aria-describedby` (WCAG 1.3.1). The contract has no `id` prop, so the page puts the id on an element that holds only the badge.
- The ProvenanceBadge holds no fixed text. The words and the name come from props.
- It is not a Badge. A Badge shows a tone. The ProvenanceBadge shows no tone and no state.

## Anatomy

| Part | Definition |
|---|---|
| icon | The sparkle icon at 16 px, in front of the text (A-1, M-1) |
| prefix | The words "Written by", from the prop `label`. See [Proposed terms](#proposed-terms) |
| name | The name of the agent, from the prop `agent`. A long name wraps with the line height of its type role (T-2, Q-2), and the ProvenanceBadge grows in height (Q-3) |

- The ProvenanceBadge has no slot. Each text comes from a prop.
- [Q-5](#questions-to-the-owner) asks where the icon sits next to a name that wraps.
- Markup: the root `span` holds, in order, the icon, a `span` for the prefix and a `span` for the name.
- The visible space between the parts is a CSS gap. One space character sits between the 2 text spans, so the words stay apart in a copy, with no style and for a screen reader (WCAG 1.3.1). The flex layout does not show the space.
- The muted text of A-3 is not a part of the ProvenanceBadge. The page puts it under the badge.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The words before the name, such as "Written by" |
| `agent` | `string`, required | None | The name of the agent that wrote the text, such as "agent-2" |

- The ProvenanceBadge sends no event.
- The prop names and the fixtures are the names of the contract of the core package.
- A-1 gives the content.

## States

- The ProvenanceBadge has no state. It always shows the icon, the words and the name (A-1). A long name wraps, and the ProvenanceBadge grows in height (Q-3).
- The ProvenanceBadge has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`.
- The 4 agent states do not apply. The page shows the `AgentState` of the task.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The sparkle icon. No token yet (SQ-6): the icon carries its own size |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, M-1 | The words and the icon, and the name if Q-1 gives option A. See [Q-1](#questions-to-the-owner) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The name, only if Q-1 gives option B |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The words and the name |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The words and the name. [Q-2](#questions-to-the-owner) |
| `space.3` | `--ui-space-3` | 8 px | M-1, L-1 | The gap between the icon and the text |
| No path: [Q-4](#questions-to-the-owner) | None | Q-4 gives it | K-3, L-3, M-1 | The gap between the words and the name |

- The ProvenanceBadge has no fill, no border and no motion token.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `span`. The icon has `aria-hidden="true"`, because the words say it. The words and the name are text, so the origin never depends on colour. The page links the agent text to the badge with `aria-describedby` and an id on an element that holds only the badge (WCAG 1.3.1). The Tab key passes over it |
| DS-2 | The text needs 4.5:1, because 13 px is not large text. `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). `color.muted` on `color.page`: 6.09 to 1 in light mode and 5.54 to 1 in dark mode (C-5). If Q-1 gives option B, `color.text` on `color.page` and on `color.surface`: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". Until Q-4 gives the gap, do not write a raw px value for it |
| DS-4 | The spec uses the terms label, slot, fixture and Badge. The anatomy part prefix is a proposal. See [Proposed terms](#proposed-terms). The ProvenanceBadge is not a control, so the prop `label` uses the changed definition of label in the [Proposed terms](ProgressLog.md#proposed-terms) of the ProgressLog spec |
| DS-5 | Not a control. The ProvenanceBadge is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The ProvenanceBadge has no target size |
| DS-7 | The ProvenanceBadge has no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "Written by"`, `agent: "agent-2"` | The icon, the words and the name |
| `long` | `label: "Written by"`, `agent: "agent-for-the-weekly-report-of-the-north-store"` | A long name. It wraps, and the ProvenanceBadge grows in height (Q-3) |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-3 gives muted ink to the text under the badge. No rule gives the colour of the badge | A: all in `color.muted`. B: the name in `color.text`, the words and the icon in `color.muted` |
| Q-2 | No rule gives the type role of the badge | A: Small of T-2. B: Label of T-2, uppercase |
| Q-3 | Closed. No rule says what a long name does | Owner answer, 2026-12-22: option B. The name wraps with the line height of its type role (T-2), and the ProvenanceBadge grows in height |
| Q-4 | L-1 gives only the scale. No rule gives the gap between the words and the name | A: one CSS gap of 8 px (`space.3`) between all parts, the icon to text gap (M-1). B: 8 px from the icon to the text, and 5 px (`space.2`) between the words and the name, 1 step in of a small control (K-3, L-3) |
| Q-5 | Q-3 lets a long name wrap. No rule says where the icon sits next to text of more than one line | A: the icon lines up with the first line of the text. B: the icon is centred on the height of the text, as the text of a table row (K-7) |

- The Astro build of wave 2 uses option B of Q-1 and option A of Q-4 and Q-5 until the owner answers. The coordinator has the 3 questions. An answer changes only the style file.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| prefix | anatomy | The words before the name of the agent in a ProvenanceBadge, such as "Written by" |
