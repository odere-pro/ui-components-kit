---
description: "The spec of the Card: a filled block for one item, with an optional label, a title, a text, free content and a row of buttons."
tags: [spec, component]
timestamp: 2026-12-22T12:48:00Z
---

# Card

Bottom line: a Card is a filled block for one item of a page. It has an optional label, a title, an optional text, a slot for more content and a slot for buttons.

## Purpose

- The Card keeps the parts of one item together (K-6).
- Use the Card when no other component fits. A task of an agent is a [TaskCard](TaskCard.md). A planned change is a [ChangePreview](ChangePreview.md).
- Do not put a Card in a Card, and do not build a grid of tiles in mixed sizes (S-3).
- The Card is a native `article` element with a heading. The prop `level` sets the level of the heading, so the headings of the page keep their order.
- The Card is not a control. The user cannot click the whole Card. A link or a button in it does the action.
- The page puts the buttons in the slot `actions`. The Card holds no logic and sends no event.
- The Card writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key moves to the controls in the slots only.
- Screen reader: it reads the label, the heading, the text, the content and the buttons.
- The Card holds no fixed text. Each text comes from a prop or a slot.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `article` | `root` | The filled block |
| label | The [Kicker](Kicker.md) | The parts of that spec | A short label above the title, from the prop `label` |
| title | `h2` to `h6` | `title` | The name of the item, from the prop `title` |
| text | `p` | `text` | One short text, from the prop `text` |
| slot | The default slot | None | More content, for example a code block |
| actions | `div` | `actions` | The row of buttons, from the slot `actions` |

- The label, the title and the text are one block, with 8 px between them (K-6).
- The label, the title and the text are in one native `header` element.
- The block, the slot and the actions are 13 px apart (K-6). An empty slot takes no space. The buttons are 8 px apart and wrap.
- The slot `actions` takes the form of the named slots of the [Frame](Frame.md).
- A long title and a long text wrap.
- A [Badge](Badge.md), an [AgentState](AgentState.md) and a [ProvenanceBadge](ProvenanceBadge.md) in the slot keep their own width. Other content takes the width of the Card.
- A picture or a table in the slot keeps the padding of the Card.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The name of the item |
| `label` | `string` | No value | The short label above the title |
| `text` | `string` | No value | One short text under the title |
| `level` | A number from 2 to 6 | `3` | The level of the heading |

- The Card sends no event.
- Core refuses an empty `title` and a `level` outside 2 to 6.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | The surface fill with no border (K-6, L-4) |
| print | The page prints | The paper with a 1 px edge in the line colour. The row of buttons does not show, because a page on paper has no action (C-8, K-6) |

- The Card has no hover state, because it is not a control.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | K-6, C-1, C-2 | The fill |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title and the content of the slot |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The label and the text |
| `space.5` | `--ui-space-5` | 21 px | K-6, L-3 | The padding P |
| `space.4` | `--ui-space-4` | 13 px | K-6 | Between blocks |
| `space.3` | `--ui-space-3` | 8 px | K-6, K-1 | Between the label, the title and the text, and between buttons |
| `radius.large` | `--ui-radius-large` | 13 px | K-6, L-5 | The corners |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.h4.*`, `type.body.*` | `--ui-type-label-*`, `--ui-type-h4-*`, `--ui-type-body-*` | The roles of T-2 | T-2 | The label, the title and the text |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px, ink in print | C-8, K-6, L-4 | The edge in print |

- The space between 2 cards is 21 px (K-6). The page sets it, because a component has no outer margin (L-3).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `article` with a heading. `aria-labelledby` with the id of the heading names it. `level` keeps the order of the headings (WCAG 1.3.1). The Card has no role of its own |
| DS-2 | `color.text` on `color.surface`: 16.29 and 15.12 to 1. `color.muted` on `color.surface`: 5.62 and 5.10 to 1 (C-5). Each needs 4.5 to 1 |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms Card, slot, label, level and actions |
| DS-5 | The Card is not a control and has no focus ring. A control in a slot has its own ring (L-4). The Card does not cut it |
| DS-6 | The Card has no target size. A control in a slot keeps its own size (L-3) |
| DS-7 | The Card has no transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Run 41", title: "Count only the open orders", text: "The agent read 12 files and changed 2 files." }` | The label, the title and the text |
| `titleOnly` | `{ title: "Count only the open orders" }` | The least content |
| `long` | `{ label: "The run of the weekly report", title: "Count only the open orders of each store and write the totals into the weekly report", text: "The agent read 128 files, changed 24 files and ran 6 commands. It asks for a review before it opens the pull request." }` | A long title and text |

- One more story shows `default` with a [Table](Table.md) in the slot and 2 quiet buttons in the slot `actions`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gives the native element of a card. The [TaskCard](TaskCard.md) is an `article`. The ChangePreview is a `section` | Owner answer, 2026-12-22, "Accept recommended": option A. The Card is an `article` |
| Q-2 | Closed. The guide shows a seal button in a card. C-3 allows one seal button for each page | Owner answer, 2026-12-22, "Accept recommended": option A. The slot `actions` can hold a seal button. The page keeps the count of C-3 |
| Q-3 | Closed. The [EmptyState](EmptyState.md), the TaskCard and the ChangePreview draw the same card | Owner answer, 2026-12-22, "Accept recommended": option A. Each of the 3 components keeps its own style. The fill, the padding and the corners are in one shared style file |
