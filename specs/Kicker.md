---
description: "The spec of the Kicker: a short label above a heading, in the Label type role and the muted colour. It is text, not a control."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Kicker

Bottom line: the Kicker shows a short label above a heading, so the reader sees the place of a part before its heading.

## Purpose

- The Kicker tells the reader where a part sits, for example "Part 1", before the reader gets to the heading.
- The layout Part uses it: a kicker, a heading and a lead. A Kicker sits above one heading.
- The Kicker renders a paragraph element (`p`), not a heading element. T-2 says that no heading uses capitals.
- The Kicker is not a control. It takes no keyboard focus and has no keyboard use.
- A CSS transform makes the text uppercase. The source text stays as the author wrote it. A screen reader reads the source text, not capital letters.
- Write the text in sentence case. Do not type it in capitals, because some screen readers then read each letter.
- A long text wraps to the next line. The Kicker does not cut the text.
- The Kicker is a plain `p` before the heading, with no link to it. A screen reader reads it as the text before the heading (Q-1).
- The Kicker has no outer margin. The parent sets the 8 px gap to the heading (Q-2).
- The Kicker does not sit on the mesh (Q-3).

## Anatomy

| Part | Definition |
|---|---|
| root | The paragraph element (`p`) that shows the text of the prop `text`. It is the one part of the Kicker |

## Props

| Prop | Values | Definition |
|---|---|---|
| `text` | A string. Required, no default | The words of the Kicker |

- The prop keeps the name of the import source. The name does not break the vocabulary.
- The Kicker has no `variant` and no `tone`. It has one look.

## States

| State | When it applies |
|---|---|
| None | The Kicker is not a control, so it has no `hover`, `focus-visible` or `disabled` state. It shows the same in the dark mode and the light mode, with the colour of each mode (P-5) |

## Tokens

The component style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | `--ui-*` variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted, "Secondary text, labels, the lead" | The colour of the text |
| `font.sans` | `--ui-font-sans` | Geist | T-1: "Labels use Geist, not a monospace" | The font of the text |
| `type.label.*` | `--ui-type-label-*` | Size 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2: role Label | The type role of the text |
| `space.3` | `--ui-space-3` | 8 px | L-1: "A label sits 8 px above its heading". K-6: label, title, text 8 px | The gap from the Kicker to its heading. The parent sets it (Q-2) |

- The text uses greyscale smoothing (T-2).
- The Kicker never uses `color.seal`. C-3 says that the library has no seal text.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native element is `p`. The Kicker adds no ARIA attribute. The uppercase comes from a CSS transform, so a screen reader reads the source text. The Kicker takes no focus and has no keyboard use. The reading order puts the Kicker before its heading. Q-1 asks whether the Kicker and its heading are linked |
| DS-2 | The pair `color.muted` on `color.page`: 6.09:1 light, 5.54:1 dark (C-5). The pair `color.muted` on `color.surface`: 5.62:1 light, 5.10:1 dark (C-5). The need is 4.5:1, because 13 px is not large text. On the mesh, C-6 and S-2 give `color.text`, not `color.muted`. See Q-3 |
| DS-3 | The style reads only `--ui-color-muted`, `--ui-font-sans`, the `--ui-type-label-*` variables and `--ui-space-3` |
| DS-4 | The spec uses the approved terms. The anatomy part "root" is a proposal. See "Proposed terms" |
| DS-5 | Not a control. The Kicker has no focus ring |
| DS-6 | Not a control. The Kicker has no target size |
| DS-7 | The Kicker has no transition and no animation (M-3, M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `text: "Part 1"` | One short line above a heading |
| `long` | `text: "Part 12 of the reference of the full guide"` | In a frame of 390 px, the mobile screen of S-5, the text wraps. The line height of 21 px holds (T-2) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `sentenceCase` | `text: "Getting started"` | The source text is in sentence case. The screen shows capitals, and the accessible text stays in sentence case |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule says whether the Kicker is linked to its heading for a screen reader | A: a plain `p` before the heading, with no link. A screen reader reads it as the text before the heading. B: the Kicker and its heading sit in a native `hgroup`, which the parent (for example the Part) gives. DS-1 puts a native element first. A Kicker inside the heading element is not an option, because T-2 says that no heading uses capitals. Answered A, 2026-12-22: a plain `p` before the heading |
| Q-2 | L-1 and K-6 give the gap of 8 px (`space.3`) from the Kicker to its heading. No rule says which element sets it | A: the Kicker sets a bottom margin of `space.3`, so the gap goes with the Kicker. B: the Kicker has no outer margin, and the parent (the Part, or a card of K-6) sets a gap of `space.3`. Answered B, 2026-12-22: the parent sets the gap |
| Q-3 | Can a Kicker sit on the mesh, above the Display title of an app screen? C-6 and S-2 say that small text on the mesh uses `color.text` | A: no. The Kicker is for a Part on a document page, and T-3 says that a document page has no mesh. B: yes. On the mesh the Kicker uses `color.text`, and the screen sets that colour. Answered A, 2026-12-22: no |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| root | anatomy | The outer element of a component, which holds its other parts |
