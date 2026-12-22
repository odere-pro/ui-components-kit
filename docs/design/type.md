---
description: "The type of the library: Geist for all text, Fragment Mono for code, the golden type steps, each role, and when to use the page title or H1."
tags: [design, type]
timestamp: 2026-12-21T12:21:30Z
---

# Type

Bottom line: Geist sets all text, and Fragment Mono sets code only. The classic theme uses a system sans and JetBrains Mono. The sizes use 6 steps only: 13, 16, 26, 42, 68 and 110 px. Headings have 4 levels, one weight and no capitals.

## Fonts (T-1)

| Role | Font | Weights | Note |
|---|---|---|---|
| All text: headings, body, labels, tables, buttons | Geist | 100 to 900, variable | Tabular figures for tables and figures |
| Code only: file names, commands, diffs | Fragment Mono | 400 | It joins `=>` and `!=` into symbols in code |

Both fonts use the Open Font License 1.1 (`OFL-1.1`). The library has no serif. Labels use Geist, not a monospace.

- The classic theme (C-9) changes the fonts. All text: `system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, `sans-serif`. Code: `JetBrains Mono`, `ui-monospace`, `SF Mono`, `Menlo`, `Consolas`, `monospace`. JetBrains Mono uses `OFL-1.1`. The classic Button uses weight 500, because a static system font has no weight 450.

## Roles (T-2)

| Role | Size (px) | Line height (px) | Weight | Letter spacing | Use |
|---|---|---|---|---|---|
| Display | 110 | 110 | 300 | -0.04em | The title of an app screen. See "Page title or H1" |
| H1 | 68 | 78 | 500 | -0.02em | The title of a document, a guide or a settings page |
| H2 | 42 | 48 | 500 | -0.02em | |
| H3 | 26 | 30 | 500 | -0.015em | |
| H4 | 16 | 26 | 500 | 0 | Also H5 and H6. The title of a card |
| Figure | 42 | 42 | 300 | -0.02em | Tabular figures |
| Lead | 26 | 42 | 300 | 0 | The muted colour. Larger and lighter than the body |
| Body | 16 | 26 | 400 | 0 | A line has 672 px or less |
| Small | 13 | 21 | 400 | 0 | Short status text, such as the word of a state or a badge, with no change of case. The small text of a card, such as its facts. A caption, in the muted colour |
| Label | 13 | 21 | 500 | 0.08em | Uppercase |
| Button | 16 | 26 | 450 | 0 | The label of each button |
| Code | 13 | 26 | 400 | 0 | Fragment Mono |

- From 16 px up, the steps are golden. Each size is about 1.618 times the size before it.
- 13 px is the one step that is not golden: 16 ÷ 13 = 1.23.
- No size sits between 2 steps.
- The line height of text of 16 px or less is the size × 1.618. A heading uses about 1.15 × the size. 4 roles are exceptions: Code has 26 px, so code lines up with body text. Display has 110 px and Figure has 42 px, the same as their sizes. Lead has 42 px, its size × 1.618 like body text.
- The library has 4 heading levels. H5 and H6 use the H4 style.
- All headings use one weight and one case. No heading uses capitals.
- H4 has the size of the body. Its weight sets it apart.
- All text uses greyscale smoothing: `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`. Then light text on a dark fill does not look bold.
- Geist is a variable font, so the weight 450 needs no extra file.

## Page title or H1 (T-3)

- An app screen has one Display title, over the mesh of [screens.md](screens.md). The lead under it is 26 px in weight 300.
- On a phone, the Display title is 42 px in weight 300.
- A document, a guide or a settings page has no mesh. Its title is H1, and its headings go down from there.
