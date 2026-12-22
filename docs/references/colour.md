---
description: "The research record of the colours: the sources of the palettes and the state colours, and the colours that the owner rejected on boards R-4 and R-7."
tags: [references, colour, research]
timestamp: 2026-12-21T09:00:00Z
---

# Colour

Bottom line: the owner chose ink diluted in rice paper for light mode and the reference tones for dark mode. The seal is English Red, and the agent states use 4 earth pigments of Sanzo Wada. The colour rules and the contrast of each pair are in [../design/colour.md](../design/colour.md). This file records the sources and the rejected colours.

The verdicts and the dates are in [taste.md](taste.md). [direction.md](direction.md) tells why the light seal changed on board R-7. The colours of Sanzo Wada come from the data set in [licences.md](licences.md).

Each set of board R-8 has its licence row in [licences.md](licences.md). The owner writes the verdicts of board R-8 to [taste.md](taste.md).

## Sources

| Colour | Source |
|---|---|
| The light greys | Ink mixed into paper: muted is 66% ink, subtle 48%, line 14% and surface 4% |
| The dark tones | The reference tones of board R-2: side, page and card |
| The seal | English Red of Sanzo Wada in dark mode, and a deeper step of the same hue in light mode |
| Olympic Blue and Chromium Green | Sanzo Wada combination [No. 274](https://claude.ai/artifact/6LgnH9qCtFvBNBBqd9UXom#no-274) |
| Ochre Red and Dark Citrine | Sanzo Wada combination [No. 283](https://claude.ai/artifact/6LgnH9qCtFvBNBBqd9UXom#no-283) |

The owner can open each combination in the [palette picker](https://claude.ai/artifact/6LgnH9qCtFvBNBBqd9UXom).

## Avoid

| Specimen | Reason |
|---|---|
| A seal mark on a figure of `StatTiles` | The owner chose no seal mark on 2026-12-22. The page keeps its one seal button elsewhere |
| Light greys from the picker tokens, and neutral greys | The owner disliked them on board R-4. Neutral greys look cool on the warm paper |
| Dark seals `#E2583D` and `#F15A30` | The owner disliked them on board R-4 |
| Light seal `#C23B22` | Board R-7: the owner said that it looked like danger and like a different colour from the dark seal |
| Seals `#D96629` and `#C4530C` in both modes | The owner disliked them on board R-7 |
| Washes from No. 137 and No. 152, and pale washes from No. 223 and No. 188 | The owner disliked them on board R-4 |
| Dark mode on `#0D0D0D` or on `#131414` | The owner disliked them on board R-4 |
| Set B of board R-8, Paul Tol "Bright": `#4477AA`, `#EE6677`, `#228833`, `#CCBB44`, `#66CCEE`, `#AA3377` | The owner disliked it on board R-8 |
| Muted text on a wash or on the quiet fill | In dark mode it has less than 4.5:1. On 2026-12-22 the owner chose the text colour |
| A seal on the mesh, or a darker mesh spot for a seal | On 2026-12-22 the owner kept the seal off the mesh |

The owner gave no reasons, except where this file says so.

## Board R-8: sets of 6 chart series colours

Bottom line: the owner chose set D on 2026-12-22, with one computed value for each mode. No set of 6 passes 3:1 in both modes with one value for each colour. The board shows 2 candidate sets, B and D. The agent dropped sets A and C for RL-3 only. The owner gives a verdict on each set that stays: like, dislike or want ([ADR 0011](../adr/0011-owner-in-the-loop-for-references.md)). The series colours of BarChart, BulletChart and Legend wait on it.

Code computed each ratio with the formula of WCAG 2.2, as in [C-5](../design/colour.md). The need is 3:1 for non-text (WCAG 1.4.11, rule C-6). The backgrounds are light page `#F5F4F0`, light surface `#ECEBE7`, dark page `#171717` and dark card `#1F1F1F`. A ratio under 3:1 is marked "fail".

### Check of 2026-12-22

The agent fetched each source on 2026-12-22 and compared the values with the tables below. No set enters the library before the verdict.

- Set B and set D: each of the 12 hex values is on the source page. The agent computed the 48 ratios again, and each one matches the tables.
- The old Tol link `personal.sron.nl` does not resolve (a DNS error). The same pages are at `sronpersonalpages.nl`, so the links below use the new host.
- Set A: the page of the source loads, but its palette is a picture. The agent could not compare its hex values with the page.
- Set C: the Tableau blog page returned HTTP 403 and the agent could not read it.
- Not checked: whether the owner needs a second cue for a series (see the facts below).

| Set | Name | Source link | Checked on | Licence | Status |
|---|---|---|---|---|---|
| A | Okabe-Ito, 6 of 7 colours | [jfly.uni-koeln.de/color](https://jfly.uni-koeln.de/color/) | 2026-12-22 | No licence text | Dropped: RL-3 |
| B | Paul Tol, Bright | [sronpersonalpages.nl/~pault](https://sronpersonalpages.nl/~pault/) | 2026-12-22 | `BSD-3-Clause` | Stays, row in [licences.md](licences.md) |
| C | Tableau 10, first 6 colours | [tableau.com blog](https://www.tableau.com/blog/colors-upgrade-tableau-10-56782) | 2026-12-22 | No open licence found | Dropped: RL-3 |
| D | Paul Tol, Muted, 6 of 9 colours | [sronpersonalpages.nl/~pault](https://sronpersonalpages.nl/~pault/) | 2026-12-22 | `BSD-3-Clause` | Stays, row in [licences.md](licences.md) |

### Dropped sets

| Set | Reason |
|---|---|
| A: Okabe-Ito | RL-3. The source page gives no licence text. It lets readers use its PDF and PowerPoint files for classes and seminars, with credit to the authors. That is not an open licence in the sense of [licences.md](licences.md). The page loads, so the link is not the reason |
| C: Tableau 10 | RL-3. The agent found no open licence for the palette. The Tableau blog link returned HTTP 403 for the agent, so the agent could not read it. The link is not the reason |

The owner can bring back a dropped set if a source gives an open licence text. The agent made no look judgement on a dropped set.

### Set B: Paul Tol, Bright

Source: Paul Tol, [Colour schemes](https://sronpersonalpages.nl/~pault/), note SRON/EPS/TN/09-002, scheme "Bright" with 6 colours. Checked on 2026-12-22. Made for colour-vision deficiency. Limit: yellow and cyan are pale on the light page, and purple is dark on the dark page.

| Colour | Value | Light page | Light surface | Dark page | Dark card |
|---|---|---|---|---|---|
| blue | `#4477AA` | 4.27:1 | 3.94:1 | 3.81:1 | 3.50:1 |
| red | `#EE6677` | 2.81:1 fail | 2.59:1 fail | 5.81:1 | 5.34:1 |
| green | `#228833` | 4.11:1 | 3.80:1 | 3.96:1 | 3.64:1 |
| yellow | `#CCBB44` | 1.77:1 fail | 1.64:1 fail | 9.19:1 | 8.44:1 |
| cyan | `#66CCEE` | 1.67:1 fail | 1.54:1 fail | 9.76:1 | 8.98:1 |
| purple | `#AA3377` | 5.53:1 | 5.10:1 | 2.94:1 fail | 2.71:1 fail |
| Light row: lowest ratio | | 1.67:1, 3 fail | 1.54:1, 3 fail | | |
| Dark row: lowest ratio | | | | 2.94:1, 1 fail | 2.71:1, 1 fail |

### Set D: Paul Tol, Muted, 6 of 9 colours

Source: Paul Tol, [Colour schemes](https://sronpersonalpages.nl/~pault/), scheme "Muted". Checked on 2026-12-22. The 6 colours are indigo, cyan, teal, green, sand and rose. The agent left out olive, wine, purple and the grey of the scheme. The muted tones sit close to the earth tones of the state colours. Limit: indigo has almost no contrast on the dark page.

| Colour | Value | Light page | Light surface | Dark page | Dark card |
|---|---|---|---|---|---|
| indigo | `#332288` | 11.06:1 | 10.20:1 | 1.47:1 fail | 1.35:1 fail |
| cyan | `#88CCEE` | 1.60:1 fail | 1.48:1 fail | 10.17:1 | 9.35:1 |
| teal | `#44AA99` | 2.56:1 fail | 2.36:1 fail | 6.36:1 | 5.85:1 |
| green | `#117733` | 5.14:1 | 4.74:1 | 3.17:1 | 2.91:1 fail |
| sand | `#DDCC77` | 1.47:1 fail | 1.36:1 fail | 11.08:1 | 10.19:1 |
| rose | `#CC6677` | 3.33:1 | 3.07:1 | 4.90:1 | 4.50:1 |
| Light row: lowest ratio | | 1.47:1, 3 fail | 1.36:1, 3 fail | | |
| Dark row: lowest ratio | | | | 1.47:1, 1 fail | 1.35:1, 2 fail |

### Facts for the verdict

- On the dark page, set B has 1 fail on each dark background. Set D has 1 fail on the dark page and 2 on the dark card.
- No set passes 3:1 for 6 colours on the light page. Sets B and D pass for 3 of 6.
- So a chart needs one value for each colour in each mode, or a second cue for each series, such as a mark shape or a direct label. This is a question for the owner.
- The 4 agent state colours (C-4) are not a candidate here, because they carry the meaning of a state.
- The owner gave the verdict on 2026-12-22: see the next section.

### Verdict of 2026-12-22: set D, one value for each mode

The owner chose set D and disliked set B. Set B is under "Avoid". Rule [C-7](../design/colour.md) has the 12 values. [taste.md](taste.md) has the verdict.

Method: code kept the source value where it has 3:1 on the page and on the surface of the mode. Where it has less, code changed only the OKLCH lightness of the source value in steps of 0.001: darker for the light mode, lighter for the dark mode. It kept the hue and the chroma, and took the first value with 3:1 on both grounds. The ratios use the formula of WCAG 2.2, as in C-5. The dark grounds are the page `#171717` and the surface `#1F1F1F`.

| Series | Name | Source | Light | Light page | Light surface | Dark | Dark page | Dark surface |
|---|---|---|---|---|---|---|---|---|
| 1 | indigo | `#332288` | `#332288` | 11.06:1 | 10.20:1 | `#615CC5`, computed | 3.28:1 | 3.02:1 |
| 2 | cyan | `#88CCEE` | `#4C8FAF`, computed | 3.26:1 | 3.01:1 | `#88CCEE` | 10.17:1 | 9.35:1 |
| 3 | teal | `#44AA99` | `#2C9686`, computed | 3.28:1 | 3.03:1 | `#44AA99` | 6.36:1 | 5.85:1 |
| 4 | green | `#117733` | `#117733` | 5.14:1 | 4.74:1 | `#167A36`, computed | 3.30:1 | 3.04:1 |
| 5 | sand | `#DDCC77` | `#988730`, computed | 3.27:1 | 3.01:1 | `#DDCC77` | 11.08:1 | 10.19:1 |
| 6 | rose | `#CC6677` | `#CC6677` | 3.33:1 | 3.07:1 | `#CC6677` | 4.90:1 | 4.50:1 |

| Colour | Mode | Source | OKLCH lightness of the source | Computed lightness | Chroma | Hue | Computed value |
|---|---|---|---|---|---|---|---|
| indigo | dark | `#332288` | 0.35 | 0.53 | 0.159 | 281.8° | `#615CC5` |
| cyan | light | `#88CCEE` | 0.81 | 0.62 | 0.084 | 230.8° | `#4C8FAF` |
| teal | light | `#44AA99` | 0.67 | 0.61 | 0.098 | 180.4° | `#2C9686` |
| green | dark | `#117733` | 0.50 | 0.51 | 0.135 | 148.6° | `#167A36` |
| sand | light | `#DDCC77` | 0.84 | 0.62 | 0.108 | 98.3° | `#988730` |
