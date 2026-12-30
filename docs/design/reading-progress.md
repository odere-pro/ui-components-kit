---
description: "The reading progress of the library: the ProgressBar, the list of parts and the outline that follow the scroll of a long page, and what no rule gives yet."
tags: [design, navigation, progress]
timestamp: 2026-12-23T10:30:00Z
---

# Reading progress

Bottom line: on a long page, the ProgressBar grows with the scroll, and the navigation marks the part in view. The rule of the ProgressBar is here. The table points to the home of each other rule.

## ProgressBar (K-12)

- The label shows above the bar and gives the context. A text under the bar can add more, in the Label role (T-2) and the muted colour.
- The look `dotted` has 2 rows of square dots. A dot is 2 px, and the next dot starts 4 px after it. The bar is 8 px high (`space.3`).
- The empty dots have the track colour (C-1). The filled part is solid in the text colour, and its dots have the page colour.
- A bar with no known end is a broken line: 8 px of ink (`space.3`), then 16 px of the track. It moves 1 time in 2 s, as the working text of M-3, and then stands still. In the look `dotted`, the broken line has no track. Open: the owner confirms the look (Q-22 of `specs/ProgressBar.md`).
- A button that stops the work is a quiet button, 8 px after the value text. Open: Q-23 of `specs/ProgressBar.md`.
- The filled part changes with the value at once, with no transition. On a page that scrolls, it grows with the scroll. The text under the bar can then name the part in view.

## The other rules that reading progress needs

| Part | What the rule gives | Rule |
|---|---|---|
| PartNav | The look of a link in the list of parts | K-11 of [components.md](components.md) |
| Toc | The look of a link in the outline | K-11 of [components.md](components.md) |
| Current part or section | In the Toc, the line at the start of its link. In the PartNav, the text colour of the link and its number, with no line | K-11 of [components.md](components.md) |
| Side column | Its place, its colour and its padding | S-1 and S-6 of [layout.md](layout.md) |
| Track and empty dots | The colour in each mode | C-1, C-2 and C-8 of [colour.md](colour.md) |

The specs of the [PartNav](../../specs/PartNav.md), the [Toc](../../specs/Toc.md) and the [ProgressBar](../../specs/ProgressBar.md) give the behaviour that follows the scroll.

## What no rule gives yet

Do not choose a value for these. Each one is a question for the owner.

- The order and the space of the progress bar, the list of parts and the mode switch in the side column.
- The place of the progress bar on a phone.
- The look of a part that the reader has finished.
- The height of a row of the PartNav on a wide screen. Q-1 of its spec builds 34 px, to confirm.
- The height and the track of the look `plain`. The owner answered both in the spec of the ProgressBar, and K-12 does not have them.
