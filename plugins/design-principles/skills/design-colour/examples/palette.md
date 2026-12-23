---
description: "Example of an answer of the skill design-colour: a palette by role for light and dark mode."
tags: [example, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Example: a palette for a booking tool

The request was: "We have only our blue, #1f5fbf. Give us colours for light and dark mode."

## The roles

| Role | Light | Dark | Job |
|---|---|---|---|
| `ground` | `#ffffff` | `#15181c` | The page |
| `raised` | `#f3f4f6` | `#20242a` | The menu and the table head |
| `text` | `#1c1f23` | `#e6e8eb` | Body text and titles |
| `text-muted` | `#5b626b` | `#a2a9b2` | A date, a hint |
| `edge` | `#82888f` | `#767d86` | The border of a field |
| `accent` | `#1f5fbf` | `#8ab4f8` | The main button, a link, the current item |
| `on-accent` | `#ffffff` | `#15181c` | Text on the main button |
| `focus` | `#1f5fbf` | `#8ab4f8` | The focus ring |
| `danger` | `#b3261e` | `#f2948c` | An error, always with a word |

## The choices

- COL-04: the blue of the brand is the only accent. The neutrals have a small part of the same blue.
- COL-05: the names tell the job. Dark mode changes the values and keeps the names.
- COL-06: the dark text is off-white, and the dark ground is a dark grey.
- The blue of the brand fails as a link on the dark ground, so dark mode has a lighter blue. The text on that button is then dark.
- COL-02: a light grey border such as `#c8c8c8` fails on white. The edge is darker.

## The check

The list has 22 pairs, 11 for each mode. The output of the command is in [contrast.md](contrast.md): 0 findings.

## Not checked

- The hover and pressed values of the main button. They do not exist yet.
- The focus ring on the main button. Put a gap of 2 px in the colour of the ground between them.
