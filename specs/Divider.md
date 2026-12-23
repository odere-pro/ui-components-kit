---
description: "The spec of the Divider: a thin line between 2 topics of a text."
tags: [spec, component]
timestamp: 2026-12-23T21:05:00Z
---

# Divider

Bottom line: a Divider is a 1 px line between 2 topics of a text that have no heading between them.

## Purpose

- A Divider shows that the text starts a new topic.
- The [Markdown](Markdown.md) component draws each `---` of a text with it. A page can also use it alone, and the look is the same.
- A heading is better than a Divider when the new topic has a name. Use a [Section](Section.md).
- The line between the rows of a [Table](Table.md) or 2 Parts is a part of that component, not a Divider.
- The Divider is a native `hr`.
- The Divider is not a control. It takes no keyboard focus and has no keyboard use.
- The Divider holds no text, no script and no `style` attribute.
- Screen reader: it reads "separator" between the 2 topics.

## Anatomy

| Part | Definition |
|---|---|
| line | A 1 px line over the full width of the parent, in the line colour (L-4) |

- The Divider has no slot.

## Props

The Divider has no props. It takes each attribute of an `hr`, such as `class` and `id`.

## States

The Divider has no state. It is not a control.

## Tokens

The style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `border.width` | `--ui-border-width` | 1 px | L-4 | The line |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | The colour of the line. Decoration only |

- The Divider has no outer margin. The parent layout sets the gap around it (L-3). A Markdown text gives it 55 px on each side ([Markdown](Markdown.md)).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `hr`, so a screen reader says the change of topic and the line is not the only sign |
| DS-2 | The line, `color.line`, is 1.35:1 light and 1.42:1 dark on the page. It is decoration, so it has no limit (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms Divider, Markdown, Section, Part and line |
| DS-5 | Not a control. The Divider takes no focus |
| DS-6 | Not a control. The Divider has no target |
| DS-7 | The Divider has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | None | The line |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the space around a line between 2 topics. The Divider has no margin, as each component | A: the parent gives the space, and a Markdown text gives 55 px. B: the Divider gives 55 px in each place. Built as A |
