---
description: "The spec of the Quote: the words of another text, with a line at their start."
tags: [spec, component]
timestamp: 2026-12-23T21:05:00Z
---

# Quote

Bottom line: a Quote shows the words of another text or another person, with a 1 px line at their start.

## Purpose

- A Quote holds words that the writer of the page did not write.
- The [Markdown](Markdown.md) component draws each quote of a text with it. A page can also use it alone, and the look is the same.
- A note, a tip or a warning is not a Quote. Use a [Callout](Callout.md), which has an icon and a word.
- The Quote is a native `blockquote`.
- The Quote takes the type, the size and the colour of the text around it, as a paragraph does.
- The Quote is not a control. It takes no keyboard focus and has no keyboard use.
- The Quote holds no fixed text, no script and no `style` attribute. Write the source of the words in the text before it.
- Screen reader: it reads "blockquote", then the words.

## Anatomy

| Part | Definition |
|---|---|
| line | A 1 px line at the start of the Quote, over its full height, in the control colour (K-13, L-4) |
| text | The words, as 1 paragraph from `text` |
| slot | The default slot: more blocks, such as paragraphs, a [List](List.md) or a second Quote |

- The Quote has no fill, no corner and no quotation marks. The line is its only edge.
- The slot comes after `text`. A page can give one of them or the 2.
- A long word breaks inside the Quote (`overflow-wrap: anywhere`), so the page reflows at 320 CSS px (WCAG 1.4.10).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `text` | `string` | None | The words, as 1 paragraph. Leave it out when the slot holds the words |

- An empty `text` is the same as no value.

## States

The Quote has no state. It is not a control.

## Tokens

The style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `border.width` | `--ui-border-width` | 1 px | L-4, K-13 | The line at the start |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-13 | The colour of the line |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-13 | From the outer edge of the line to the text |
| `space.3` | `--ui-space-3` | 8 px | L-1 | Between 2 blocks |

- The Quote has no outer margin. The parent layout sets the gap around it (L-3).
- In a [Section](Section.md), a [Part](Part.md), a [DocLayout](DocLayout.md) and a Markdown text, the Quote has the width of a paragraph: the full width, or 672 px when the page sets that limit (L-2).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `blockquote` |
| DS-2 | The text has the colour of the text around it. The line, `color.subtle`, is 3.35:1 light and 3.46:1 dark on the page, over the 3:1 for a part that is not text (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms Quote, Callout, Markdown, slot, line and text |
| DS-5 | Not a control. The Quote takes no focus. A Link in it shows its own ring |
| DS-6 | Not a control. The Quote has no target |
| DS-7 | The Quote has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `text`: 1 sentence | The line and the words |
| `long` | `text`: 3 sentences with a long word | A text that wraps, with the line over its full height |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | The grey of the line is the open question Q-2 of the [Callout](Callout.md), for the 2 components | See the Callout. Built as A, the control colour |
| Q-2 | K-13 gives no place for the source of the words, such as a name | A: the page writes the source in its own text. B: a line under the words, Small and muted. Built as A, because Markdown has no form for it |
