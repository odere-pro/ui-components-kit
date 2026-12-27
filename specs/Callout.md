---
description: "The spec of the Callout: a short block apart from the text, with a line at its start, an icon and a word."
tags: [spec, component]
timestamp: 2026-12-22T14:00:00Z
---

# Callout

Bottom line: a Callout sets a short text apart from the text around it, with a line at its start, an icon and a word.

## Purpose

- A Callout holds a note, a tip or a warning that the reader must not miss.
- The [Markdown](Markdown.md) component draws a Callout for a quote that starts with a word such as `[!NOTE]`. A page can also use it alone.
- The word tells what the text is. The icon repeats the word, so no meaning comes from the icon or from a colour alone (K-13).
- The Callout is a `div` with `role="note"`. Its name is the text of `label`, by `aria-labelledby`.
- The Callout is not a live region. A message that appears after an action needs a status text, not a Callout.
- The errors of a form have their own component with this look: the [ErrorSummary](ErrorSummary.md).
- The Callout is not a control. It takes no keyboard focus and has no keyboard use.
- The content comes from the default slot. It can hold paragraphs, lists, code and other components. With no content, the Callout shows its word only.
- The Callout holds no fixed text, no script and no `style` attribute.
- Screen reader: it reads "note" and the word, then the content.

## Anatomy

| Part | Definition |
|---|---|
| line | A 1 px line at the start of the Callout, over its full height, in the control colour (K-13, L-4) |
| icon | One of 5 icons of M-2, 16 px, before the word. It has `aria-hidden="true"` |
| label | The word, and a title if there is one, for example "Warning" or "Info: The copy logic" |
| slot | The content under the label |

- The Callout has no fill and no corner. The line is its only edge.
- A long word in the label or in a paragraph breaks inside the box (`overflow-wrap: anywhere`), so the page reflows at 320 CSS px (WCAG 1.4.10).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The word of the Callout, with an optional title. It is also the accessible name |
| `icon` | `info`, `check`, `warning`, `error` or `help` | `info` | The icon before the label. The names are the use names of M-2 |

- The core function `calloutProblems` refuses an empty `label` and an icon that is not in the list. The build stops with the problem.

## States

The Callout has no state. It is not a control.

## Tokens

The style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `border.width` | `--ui-border-width` | 1 px | L-4, K-13 | The line at the start |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4, K-13 | The colour of the line |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The label, the icon and the content |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400 | T-2 | The content, also in a place with another type role |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-13 | From the outer edge of the line to the text |
| `space.3` | `--ui-space-3` | 8 px | L-3, M-1 | From the icon to the label, and from the label to the content |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text |
| `type.h4.*` | `--ui-type-h4-*` | 16 px, line height 26 px, weight 500 | T-2 | The label |

- The Callout has no outer margin. The parent layout sets the gap around it (L-3).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `div` with `role="note"` and a name from its label. The label is a `p`, not a heading, so it does not change the outline of the page |
| DS-2 | `color.text` on `color.page` is 17.66:1 light and 16.44:1 dark. The line, `color.subtle`, is 3.35:1 light and 3.46:1 dark on the page, over the 3:1 for a part that is not text (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms Callout, Markdown, label, slot, line and space |
| DS-5 | Not a control. The Callout takes no focus. A Link in the content shows its own ring |
| DS-6 | Not a control. The Callout has no target |
| DS-7 | The Callout has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `label`: "Note" | The icon `info`, the default |
| `info` | `label`: "Info", `icon`: `info` | The icon `info` |
| `check` | `label`: "Tip", `icon`: `check` | The icon `checkmark` |
| `warning` | `label`: "Warning", `icon`: `warning` | The icon `warning` |
| `error` | `label`: "Danger", `icon`: `error` | The icon `error_circle` |
| `help` | `label`: "Question", `icon`: `help` | The icon `question_circle` |
| `long` | `label`: "Important: a long title that names each step of the order and wraps to a second line" | The label wraps, and the icon stays on the first line |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gave the look of a callout | Owner answer, 2026-12-22: a 1 px line at its start, an icon and its word, with no new colour (K-13) |
| Q-2 | Which grey has the line? The answer to Q-1 names no colour | A: the control colour of L-4, 3.35:1, because the line shows where the Callout ends. B: the line colour of L-4, 1.35:1, as a divider. The style uses A until the owner answers |
| Q-3 | Which type style has the word? The answer to Q-1 names none | A: H4, 16 px and weight 500, the size of the text. B: Label, 13 px. The style uses A until the owner answers |
| Q-4 | K-5 puts the word "Error" next to the error icon. A callout `[!DANGER]` shows that icon with the word "Danger" | A: K-5 is for an error of the app, so a callout keeps the word of its text. B: the callout shows another icon. The component uses A until the owner answers |
