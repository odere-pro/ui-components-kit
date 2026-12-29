---
description: "The spec of the List: bulleted items, numbered items or tasks, with a second level."
tags: [spec, component]
timestamp: 2026-12-23T21:05:00Z
---

# List

Bottom line: a List shows items that belong together. The items have bullets, numbers or the box of a task.

## Purpose

- A List holds 2 or more short items of a text: facts, steps in an order, or tasks that are done or open.
- The [Markdown](Markdown.md) component draws each list of a text with it. A page can also use it alone, and the look is the same.
- A bulleted List is a native `ul`. With `numbered`, it is a native `ol`. So a screen reader reads the count of the items and the number of each one.
- A task shows the look of the [Checkbox](Checkbox.md) (K-4). It is a drawing and not a control, because the reader cannot change it. A hidden text gives its state. For a choice of the user, use a Checkbox or a [CheckboxGroup](CheckboxGroup.md).
- The List takes the type, the size and the colour of the text around it, as a paragraph does. So it is right in a Section, a Callout, a Card and a footnote.
- The List is not a control. It takes no keyboard focus and has no keyboard use. A Link in an item shows its own ring.
- The List holds no fixed text, no script and no `style` attribute.
- Screen reader: it reads "list" and the count of the items, then each item. For a task, it reads the state first, for example "Done, count the money".

## Anatomy

| Part | Definition |
|---|---|
| item | An `li` with its bullet or its number |
| box | The box of a task: 16 px, with a check if the task is done. It has `aria-hidden="true"`, and the hidden text `doneLabel` or `openLabel` follows it |
| second level | A List in an item, under its text |
| slot | `itemsContent`: the items as `li` elements |

- The slot `itemsContent` shows in place of the text items. It holds `li` elements, for items with a Link, code, strong text or a List of a deeper level. It has one form in each library. Astro: the named slot. Svelte: the snippet. React: the prop, a React node.
- A task takes a text only. For a task with a Link or code, use the [Markdown](Markdown.md) component.
- A long word breaks inside the item (`overflow-wrap: anywhere`), so the page reflows at 320 CSS px (WCAG 1.4.10).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `items` | `{ text, checked?, items? }[]` | None | The items as text. Leave it out with the slot `itemsContent` |
| `numbered` | `boolean` | `false` | The items have numbers. Use it when the order matters |
| `start` | `number` | `1` | The number of the first item. Only for a numbered List |
| `spread` | `boolean` | `false` | 13 px between the items in place of 8 px, for items with more than 1 paragraph |
| `doneLabel` | `string` | None | The state of a task that is done, for a screen reader. A List with a task needs it |
| `openLabel` | `string` | None | The state of a task that is open, for a screen reader. A List with a task needs it |

| Item | Definition |
|---|---|
| `text` | The words of the item |
| `checked` | Makes the item a task: `true` is done, `false` is open. With no value, the item is not a task |
| `items` | The items of the second level, each with a `text` and a `checked`. They have bullets. For a numbered second level, use the slot |

- The core function `listProblems` refuses an item with an empty `text`, a task with no `doneLabel` or no `openLabel`, and a `start` that is not a whole number from 0. The build stops with the problem.

## States

The List has no state. A task is done or open in the content, and no user changes it.

## Tokens

The style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.5` | `--ui-space-5` | 21 px | L-1 | The start of a bulleted List, with its bullets |
| `space.6` | `--ui-space-6` | 34 px | L-1 | The start of a numbered List, with place for 2 digits |
| `space.4` | `--ui-space-4` | 13 px | L-1 | Between 2 items with `spread` |
| `space.3` | `--ui-space-3` | 8 px | L-1, K-4 | Between 2 items, between 2 blocks in an item, and from the box of a task to its text |
| `space.1` | `--ui-space-1` | 3 px | L-5 | The corner of the box |
| `type.body.size` | `--ui-type-body-size` | 16 px | T-2, K-4 | The size of the box |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge of the box |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-4 | The edge of the box |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, K-4 | The fill of the box of a done task |
| `color.page` | `--ui-color-page` | Light `#F5F4F0`, dark `#171717` | C-1, K-4 | The check in the box |

- The List has no outer margin. The parent layout sets the gap around it (L-3).
- In a [Section](Section.md), a [Part](Part.md), a [DocLayout](DocLayout.md) and a Markdown text, the List has the width of a paragraph: the full width, or 672 px when the page sets that limit (L-2).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `ul` or `ol` with `li`. The box of a task is a drawing with a text for a screen reader, not a control |
| DS-2 | The text has the colour of the text around it. The check, `color.page` on `color.text`, is 17.66:1 light and 16.44:1 dark. The edge of the box, `color.subtle`, is 3.35:1 light and 3.46:1 dark on the page, over the 3:1 for a part that is not text (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms List, Checkbox, Markdown, label, slot and text |
| DS-5 | Not a control. The List takes no focus. A Link in an item shows its own ring |
| DS-6 | Not a control. The List has no target |
| DS-7 | The List has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `items`: 3 texts | Bullets |
| `numbered` | `items`: 3 texts, `numbered: true` | Numbers from 1 |
| `start` | `items`: 2 texts, `numbered: true`, `start: 4` | Numbers from 4 |
| `nested` | `items`: 2 texts, the first with 2 items | The second level |
| `tasks` | `items`: 1 done task and 2 open tasks, `doneLabel`, `openLabel` | The box with a check and the empty box |
| `spread` | `items`: 2 long texts, `spread: true` | 13 px between the items |
| `long` | `items`: 10 texts, 1 with a long word, `numbered: true` | Numbers with 2 digits, and a text that wraps |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of a list. The Markdown component had this look first | A: 21 px to the text with bullets, 34 px with numbers, 8 px between 2 items. B: 34 px in each List, so the 2 kinds start at 1 line. Built as A |
| Q-2 | A task has no bullet, so its box starts at the edge of the text and its words start 24 px from it | A: the box at the edge. B: the box in the column of the bullets, so the words of a task and of a bullet start at 1 line. Built as A |
