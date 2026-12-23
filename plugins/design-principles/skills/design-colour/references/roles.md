---
description: "The colour roles of an interface, the pairs to check in each mode and the format of the list of pairs."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# The colour roles and the pairs to check

Bottom line: start with 9 roles, add a role only for a new job, and check each pair that a user sees.

## The roles

| Role | Job | Rule |
|---|---|---|
| `ground` | The page | COL-06 |
| `raised` | A card, a menu, a table head | It differs from `ground`, and text passes on both |
| `text` | Body text and titles | COL-01 |
| `text-muted` | Secondary text, a hint, a date | COL-01: muted is not an excuse for less than 4.5 |
| `edge` | The border of a field or another control | COL-02 |
| `accent` | The main action, the current item | COL-04 |
| `on-accent` | Text and icons on the accent | COL-01 |
| `focus` | The focus ring | COL-02, ACC-07 |
| `danger` | An error or a destructive action | COL-03: it always comes with a word |

Add `success` and `warning` only if the interface shows these states. Add a role for hover only if the element has no other cue.

## The pairs

Check each row in light mode and in dark mode.

| Front | Ground | Need |
|---|---|---|
| `text`, `text-muted`, `danger`, a link | `ground` and `raised` | 4.5 |
| `on-accent` | `accent`, and its hover and pressed values | 4.5 |
| `edge` | The colour inside the field and the colour outside it | 3 |
| `focus` | Each colour next to the ring, also `accent` if the ring touches the button | 3 |
| An icon that carries meaning | Its ground | 3 |
| Large text: 24 px, or 18.5 px bold | Its ground | 3 |

WCAG has no minimum for a disabled control or for pure decoration (see the source of COL-01). Do not use that for text that the user must read.

## The pairs that people forget

- Muted text on a raised ground, or on a selected or hovered table row.
- Text on a status colour, such as white on yellow or on a light green.
- The placeholder and the help text of a field.
- A link in a line of text on a tinted ground.
- Text with opacity. Its true colour is the mix with the ground, and the command computes it.
- The dark mode of each pair above. A colour that passes on white often fails on dark grey.

## The format of the list

Write one pair on each line. The last 2 parts are optional. `need` is 4.5 if it is absent. `over` is the solid colour below a see-through ground.

```text
<name> | <front> | <ground> | <need> | <over>
light text on ground | #1c1f23 | #ffffff
light edge on ground | #82888f | #ffffff | 3
text on veil | #ffffff | rgba(0, 0, 0, 0.7) | 4.5 | #ffffff
```

The first line above shows the parts. Do not write it in the list. One line that the command cannot read stops the full list with exit code 2, so a bad line never looks like a pass.
