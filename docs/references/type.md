---
description: "The research record of the fonts: the fonts that the owner liked, wanted and rejected on board R-3, the one-family rule and the licence check."
tags: [references, type, research]
timestamp: 2026-12-20T22:10:00Z
---

# Type

Bottom line: the owner chose Geist for all text and Fragment Mono for code only. The type rules are in [../design/type.md](../design/type.md). This file records the sources, the rejected fonts and the licence check.

The owner set the one-family rule on 2026-12-21, so the library has no serif and labels use Geist. The verdicts, the dates and the words of the owner are in [taste.md](taste.md). The licence of each font is in [licences.md](licences.md).

## Sources

| Font | Source | Why the owner chose it |
|---|---|---|
| Geist | [Geist](https://github.com/vercel/geist-font) | A precise grotesque with a Swiss feel, and tabular figures |
| Fragment Mono | [Fragment Mono](https://github.com/weiweihuanghuang/fragment-mono) | A monospace with the shapes of a Helvetica-style grotesque, the closest to the Swiss grid |

The owner chose golden steps (×1.618) for the sizes, with no Fibonacci sizes between the steps. The owner did not choose the half-golden steps (×1.272). All 4 headings use one weight and no capitals: the owner chose this after a comparison with capitals on the design overview.

## Wanted, not as it is

| Font | What the owner wants from it |
|---|---|
| [Instrument Sans](https://github.com/Instrument/instrument-sans) | Its quiet, slightly narrow, editorial feel. On board R-7, Geist 300 for the page title, the lead and the figures gives this feel |

## Avoid

| Font | Role on the board |
|---|---|
| Inter | sans |
| IBM Plex Sans | sans |
| JetBrains Mono | mono |
| IBM Plex Mono | mono |
| Newsreader | serif |
| Literata | serif |

The owner liked Source Serif 4 on board R-3. The one-family rule of 2026-12-21 removes it from the library.

The owner liked Geist Mono on board R-3 too. On 2026-12-21 the owner chose Fragment Mono for code, so Geist Mono leaves the library.

The classic theme had the font of the system and JetBrains Mono at first. On 2026-12-22 the owner chose Geist and Fragment Mono for classic too, so both leave the library.

The owner gave no reasons for these verdicts.

The owner did not choose these roles on the spec decision sheet of 2026-12-22:

- The Label role, uppercase, for short status text. The owner chose Small.
- The Body role for the title of a card. The owner chose H4.
- The Body role for a picture caption, and H4 in the text colour for a table caption. The owner chose Small in the muted colour.

## Licence check

Each liked font uses the Open Font License 1.1 (`OFL-1.1`). The licence file in each source repository was read on 2026-12-20. No liked font has a Reserved Font Name.
