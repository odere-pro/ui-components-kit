---
description: "The colours of the library: the light and dark palettes, the seal, the washes of the 4 agent states, and the contrast of each pair against WCAG 2.2 AA."
tags: [design, colour, contrast]
timestamp: 2026-12-21T12:21:30Z
---

# Colour

Bottom line: light mode is ink diluted in rice paper, and dark mode uses deep warm-neutral tones. The seal is English Red in both modes and the one colour of the library. The 4 agent states use earth pigments. Print is ink on white paper, and the seal is its one colour. The classic theme gives a second set of values (C-9). Each text pair passes 4.5:1.

## Light mode (C-1)

| Role | Value | Use |
|---|---|---|
| text | `#0D0D0D` | Text and headings |
| muted | `#5C5C5A` | Secondary text, labels, the lead |
| subtle | `#868583` | The control edge, icons. Not for text |
| line | `#D5D4D0` | Dividers. Decoration only |
| track | `#B6B6B3` | The empty dots of a ProgressBar (K-12) and the check pattern of a swatch (A-6). Decoration only |
| surface | `#ECEBE7` | Cards and panels: one step darker than the page |
| page | `#F5F4F0` | Rice paper |
| side | `#ECEBE7` | Side columns. The same value as the surface |
| mesh spot | `#D3C5B8` | The darkest spot of the mesh: the contrast reference for text on the mesh. Not a fill |
| seal | `#BD4D00` | The one accent. Not for text |
| on seal | `#FFFFFF` | Text on a seal button |

Each grey is ink mixed into paper: muted is 66% ink, subtle 48%, track 27%, line 14% and surface 4%.

## Dark mode (C-2)

| Role | Value | Use |
|---|---|---|
| side | `#111111` | Side columns |
| mesh spot | `#443228` | The brightest spot of the mesh: the contrast reference for text on the mesh. Not a fill |
| page | `#171717` | The page |
| surface | `#1F1F1F` | Cards and panels |
| line | `#333333` | Dividers. Decoration only |
| track | `#535353` | The empty dots of a ProgressBar (K-12) and the check pattern of a swatch (A-6). Decoration only |
| subtle | `#6D6D6D` | The control edge, icons. Not for text |
| muted | `#8F8F8F` | Secondary text, labels, the lead |
| text | `#F5F5F5` | Text and headings |
| seal | `#D96629` | The one accent. Not for text |
| on seal | `#0D0D0D` | Text on a seal button |

## The seal (C-3)

- The seal is a fill, the focus ring or one mark. The agent aura also has it at its start side (A-4 of [agent-parts.md](agent-parts.md)). The library has no seal text.
- The underline of a Link is a seal mark (K-11).
- One seal button for each page, for its most important action. An open dialog can have one more seal button. An empty state uses a quiet button when the page has a seal button. The seal also marks the one value that matters in a chart.
- The seal has one hue in both modes: 45° in the Oklch colour space, which measures hue as the eye sees it. Light mode and print use a deeper step, so a white label passes.
- The error colour `#AB544D` has a hue of 26°. The seal is 19° away from it, so the seal does not look like an error.

## Agent states (C-4)

Each state has a colour, a wash and a word. The wash is 20% of the colour on the light page, or 24% on the dark page. The text on a wash is ink in light mode and `#F5F5F5` in dark mode. A small square in the full colour is a second cue, and the word always names the state. In print, the square is ink and the wash is the paper (C-8).

| State | Colour | Light wash | Text on it | Dark wash | Text on it |
|---|---|---|---|---|---|
| working | Olympic Blue `#5A82B3` | `#D6DDE4` | 14.18:1 | `#27313C` | 12.11:1 |
| waiting for input | Dark Citrine `#8B835B` | `#E0DDD2` | 14.29:1 | `#333127` | 11.97:1 |
| error | Ochre Red `#AB544D` | `#E6D4CF` | 13.59:1 | `#3B2624` | 12.94:1 |
| done | Chromium Green `#719470` | `#DBE1D6` | 14.58:1 | `#2D352C` | 11.62:1 |

A state colour is not the seal. In light mode, the error colour and the seal have almost the same lightness, 1.03:1. In dark mode they have 1.43:1. So an error always shows its icon and its word.

## Contrast (C-5)

Code computed each ratio with the formula of the Web Content Accessibility Guidelines (WCAG) 2.2. B1 is the fill of the quiet button: ink at 7% on its background. The spot of the mesh is the worst case: the 2 strongest fields of the mesh at full strength, before the fade.

| Pair | Colours | Ratio | Need |
|---|---|---|---|
| Light: text on page | `#0D0D0D` on `#F5F4F0` | 17.66:1 | text 4.5:1 |
| Light: text on surface | `#0D0D0D` on `#ECEBE7` | 16.29:1 | text 4.5:1 |
| Light: text on side | `#0D0D0D` on `#ECEBE7` | 16.29:1 | text 4.5:1 |
| Light: muted on page | `#5C5C5A` on `#F5F4F0` | 6.09:1 | text 4.5:1 |
| Light: muted on surface | `#5C5C5A` on `#ECEBE7` | 5.62:1 | text 4.5:1 |
| Light: muted on side | `#5C5C5A` on `#ECEBE7` | 5.62:1 | text 4.5:1 |
| Light: subtle on page | `#868583` on `#F5F4F0` | 3.35:1 | control 3:1 |
| Light: subtle on side | `#868583` on `#ECEBE7` | 3.09:1 | control 3:1 |
| Light: white on seal | `#FFFFFF` on `#BD4D00` | 4.97:1 | text 4.5:1 |
| Light: seal on page | `#BD4D00` on `#F5F4F0` | 4.52:1 | non-text 3:1 |
| Light: seal on surface | `#BD4D00` on `#ECEBE7` | 4.17:1 | non-text 3:1 |
| Light: seal on side | `#BD4D00` on `#ECEBE7` | 4.17:1 | non-text 3:1 |
| Light: text on B1 on the page | `#0D0D0D` on `#E5E4E0` | 15.28:1 | text 4.5:1 |
| Light: text on B1 on the surface | `#0D0D0D` on `#DCDBD8` | 14.04:1 | text 4.5:1 |
| Light: muted icon on B1 on the surface | `#5C5C5A` on `#DCDBD8` | 4.84:1 | non-text 3:1 |
| Light: title on the darkest spot of the mesh | `#0D0D0D` on `#D3C5B8` | 11.52:1 | text 4.5:1 |
| Light: lead on the darkest spot of the mesh | `#5C5C5A` on `#D3C5B8` | 3.97:1 | large text 3:1 |
| Dark: text on page | `#F5F5F5` on `#171717` | 16.44:1 | text 4.5:1 |
| Dark: text on surface | `#F5F5F5` on `#1F1F1F` | 15.12:1 | text 4.5:1 |
| Dark: text on side | `#F5F5F5` on `#111111` | 17.32:1 | text 4.5:1 |
| Dark: muted on page | `#8F8F8F` on `#171717` | 5.54:1 | text 4.5:1 |
| Dark: muted on surface | `#8F8F8F` on `#1F1F1F` | 5.10:1 | text 4.5:1 |
| Dark: muted on side | `#8F8F8F` on `#111111` | 5.84:1 | text 4.5:1 |
| Dark: subtle on page | `#6D6D6D` on `#171717` | 3.46:1 | control 3:1 |
| Dark: subtle on surface | `#6D6D6D` on `#1F1F1F` | 3.19:1 | control 3:1 |
| Dark: subtle on side | `#6D6D6D` on `#111111` | 3.65:1 | control 3:1 |
| Dark: ink on seal | `#0D0D0D` on `#D96629` | 5.44:1 | text 4.5:1 |
| Dark: seal on page | `#D96629` on `#171717` | 5.02:1 | non-text 3:1 |
| Dark: seal on surface | `#D96629` on `#1F1F1F` | 4.62:1 | non-text 3:1 |
| Dark: seal on side | `#D96629` on `#111111` | 5.29:1 | non-text 3:1 |
| Dark: text on B1 on the page | `#F5F5F5` on `#272727` | 13.70:1 | text 4.5:1 |
| Dark: text on B1 on the surface | `#F5F5F5` on `#2E2E2E` | 12.46:1 | text 4.5:1 |
| Dark: muted icon on B1 on the surface | `#8F8F8F` on `#2E2E2E` | 4.20:1 | non-text 3:1 |
| Dark: title on the brightest spot of the mesh | `#F5F5F5` on `#443228` | 11.12:1 | text 4.5:1 |
| Dark: lead on the brightest spot of the mesh | `#8F8F8F` on `#443228` | 3.75:1 | large text 3:1 |
| Light: chart context grey (45% ink) on page | `#8D8C8A` on `#F5F4F0` | 3.05:1 | non-text 3:1 |
| Light: chart context grey (45% ink) on surface | `#888785` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Dark: chart context grey (45% text colour) on page | `#7B7B7B` on `#171717` | 4.24:1 | non-text 3:1 |
| Dark: chart context grey (45% text colour) on surface | `#7F7F7F` on `#1F1F1F` | 4.12:1 | non-text 3:1 |
| Light: muted edge of a swatch on the error wash | `#5C5C5A` on `#E6D4CF` | 4.69:1 | non-text 3:1 |
| Light: muted edge of a swatch on the done wash | `#5C5C5A` on `#DBE1D6` | 5.03:1 | non-text 3:1 |
| Dark: muted edge of a swatch on the error wash | `#8F8F8F` on `#3B2624` | 4.36:1 | non-text 3:1 |
| Dark: muted edge of a swatch on the done wash | `#8F8F8F` on `#2D352C` | 3.92:1 | non-text 3:1 |
| Light: text on track (filled part of a ProgressBar) | `#0D0D0D` on `#B6B6B3` | 9.56:1 | non-text 3:1 |
| Dark: text on track (filled part of a ProgressBar) | `#F5F5F5` on `#535353` | 7.06:1 | non-text 3:1 |
| Light: series 1 (indigo) on page | `#332288` on `#F5F4F0` | 11.06:1 | non-text 3:1 |
| Light: series 1 (indigo) on surface | `#332288` on `#ECEBE7` | 10.20:1 | non-text 3:1 |
| Light: series 2 (cyan) on page | `#4C8FAF` on `#F5F4F0` | 3.26:1 | non-text 3:1 |
| Light: series 2 (cyan) on surface | `#4C8FAF` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 3 (teal) on page | `#2C9686` on `#F5F4F0` | 3.28:1 | non-text 3:1 |
| Light: series 3 (teal) on surface | `#2C9686` on `#ECEBE7` | 3.03:1 | non-text 3:1 |
| Light: series 4 (green) on page | `#117733` on `#F5F4F0` | 5.14:1 | non-text 3:1 |
| Light: series 4 (green) on surface | `#117733` on `#ECEBE7` | 4.74:1 | non-text 3:1 |
| Light: series 5 (sand) on page | `#988730` on `#F5F4F0` | 3.27:1 | non-text 3:1 |
| Light: series 5 (sand) on surface | `#988730` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 6 (rose) on page | `#CC6677` on `#F5F4F0` | 3.33:1 | non-text 3:1 |
| Light: series 6 (rose) on surface | `#CC6677` on `#ECEBE7` | 3.07:1 | non-text 3:1 |
| Dark: series 1 (indigo) on page | `#615CC5` on `#171717` | 3.28:1 | non-text 3:1 |
| Dark: series 1 (indigo) on surface | `#615CC5` on `#1F1F1F` | 3.02:1 | non-text 3:1 |
| Dark: series 2 (cyan) on page | `#88CCEE` on `#171717` | 10.17:1 | non-text 3:1 |
| Dark: series 2 (cyan) on surface | `#88CCEE` on `#1F1F1F` | 9.35:1 | non-text 3:1 |
| Dark: series 3 (teal) on page | `#44AA99` on `#171717` | 6.36:1 | non-text 3:1 |
| Dark: series 3 (teal) on surface | `#44AA99` on `#1F1F1F` | 5.85:1 | non-text 3:1 |
| Dark: series 4 (green) on page | `#167A36` on `#171717` | 3.30:1 | non-text 3:1 |
| Dark: series 4 (green) on surface | `#167A36` on `#1F1F1F` | 3.04:1 | non-text 3:1 |
| Dark: series 5 (sand) on page | `#DDCC77` on `#171717` | 11.08:1 | non-text 3:1 |
| Dark: series 5 (sand) on surface | `#DDCC77` on `#1F1F1F` | 10.19:1 | non-text 3:1 |
| Dark: series 6 (rose) on page | `#CC6677` on `#171717` | 4.90:1 | non-text 3:1 |
| Dark: series 6 (rose) on surface | `#CC6677` on `#1F1F1F` | 4.50:1 | non-text 3:1 |
| Light: series 1 (indigo) on side | `#332288` on `#ECEBE7` | 10.20:1 | non-text 3:1 |
| Light: series 2 (cyan) on side | `#4C8FAF` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 3 (teal) on side | `#2C9686` on `#ECEBE7` | 3.03:1 | non-text 3:1 |
| Light: series 4 (green) on side | `#117733` on `#ECEBE7` | 4.74:1 | non-text 3:1 |
| Light: series 5 (sand) on side | `#988730` on `#ECEBE7` | 3.01:1 | non-text 3:1 |
| Light: series 6 (rose) on side | `#CC6677` on `#ECEBE7` | 3.07:1 | non-text 3:1 |
| Dark: series 1 (indigo) on side | `#615CC5` on `#111111` | 3.46:1 | non-text 3:1 |
| Dark: series 2 (cyan) on side | `#88CCEE` on `#111111` | 10.72:1 | non-text 3:1 |
| Dark: series 3 (teal) on side | `#44AA99` on `#111111` | 6.70:1 | non-text 3:1 |
| Dark: series 4 (green) on side | `#167A36` on `#111111` | 3.48:1 | non-text 3:1 |
| Dark: series 5 (sand) on side | `#DDCC77` on `#111111` | 11.67:1 | non-text 3:1 |
| Dark: series 6 (rose) on side | `#CC6677` on `#111111` | 5.16:1 | non-text 3:1 |
| Light: aura edge (the working end) on page | `#5A82B3` on `#F5F4F0` | 3.61:1 | non-text 3:1 |
| Light: aura edge (the working end) on surface | `#5A82B3` on `#ECEBE7` | 3.33:1 | non-text 3:1 |
| Light: aura edge (the working end) on side | `#5A82B3` on `#ECEBE7` | 3.33:1 | non-text 3:1 |
| Dark: aura edge (the working end) on page | `#5A82B3` on `#171717` | 4.51:1 | non-text 3:1 |
| Dark: aura edge (the working end) on surface | `#5A82B3` on `#1F1F1F` | 4.14:1 | non-text 3:1 |
| Dark: aura edge (the working end) on side | `#5A82B3` on `#111111` | 4.75:1 | non-text 3:1 |
| Print: text on paper | `#0D0D0D` on `#FFFFFF` | 19.44:1 | text 4.5:1 |
| Print: muted on paper | `#5C5C5A` on `#FFFFFF` | 6.70:1 | text 4.5:1 |
| Print: white on seal | `#FFFFFF` on `#BD4D00` | 4.97:1 | text 4.5:1 |
| Print: seal on paper | `#BD4D00` on `#FFFFFF` | 4.97:1 | non-text 3:1 |
| Print: ink edge on paper | `#0D0D0D` on `#FFFFFF` | 19.44:1 | control 3:1 |
| Print: text on B1 on paper | `#0D0D0D` on `#EEEEEE` | 16.75:1 | text 4.5:1 |
| Print: muted icon on B1 on paper | `#5C5C5A` on `#EEEEEE` | 5.78:1 | non-text 3:1 |
| Print: chart context grey (45% ink) on paper | `#929292` on `#FFFFFF` | 3.11:1 | non-text 3:1 |
| Print: text on track (filled part of a ProgressBar) | `#0D0D0D` on `#929292` | 6.25:1 | non-text 3:1 |

The line colour has 1.35:1 on the light page and 1.42:1 on the dark page. In print it is ink, 19.44:1 on the paper. It is decoration only, so it has no contrast need.

The track colour has 1.85:1 on the light page, 2.33:1 on the dark page and 3.11:1 on the paper. It is decoration only: the filled part and the text next to the bar give the value, so it has no contrast need.

## Rules from the contrast check (C-6)

- On the mesh, small text uses the text colour, not the muted colour. The muted lead passes only as large text: 24 px or more.
- The subtle grey is for the control edge and icons, not for text.
- The fill of B1 is ink at 7% on its background, so it works on the page and on a card.
- The edge of the agent aura (A-4 of [agent-parts.md](agent-parts.md)) goes from the seal to the working colour. Each point of it has 3:1 or more. Its weakest point is in the next table. The words of the state carry the state.

| Weakest point of the aura edge | On page | On surface | On side |
|---|---|---|---|
| Default, light | 3.61:1 | 3.33:1 | 3.33:1 |
| Default, dark | 4.28:1 | 3.94:1 | 4.51:1 |
| Classic, light | 5.35:1 | 5.58:1 | 5.58:1 |
| Classic, dark | 5.98:1 | 5.72:1 | 5.26:1 |

- The light around the aura edge is decoration. It has no contrast need.
- The mesh spot is the contrast reference for text on the mesh. No component uses it as a fill.
- The mesh spot has the seal field over the ink field. The browser draws them in the other order, as the design guide does. Then the lead has 3.92:1 in light mode, 3.65:1 in dark mode, and 4.39:1 and 3.01:1 in classic. Each one passes.
- The state mark of a Badge is decoration. It has no contrast need on its ground. The word of the Badge carries the state and meets the text contrast.
- Text on the quiet fill always has the text colour, not the muted colour. C-4 gives the text on a wash.
- In dark mode, muted text has 3.92:1 to 4.36:1 on a wash and 4.20:1 on the quiet fill of the surface. Each is under 4.5:1.
- An icon on the quiet fill is muted, not subtle (K-1, M-1). The subtle grey on the quiet fill has less than 3:1.

## Chart series (C-7)

A chart gives each series one of 6 colours, in the order of this table. Each colour has a light value and a dark value of the same hue. Each value has 3:1 or more on the page, the surface and the side of its mode (C-5).

| Series | Name | Light | Dark |
|---|---|---|---|
| 1 | indigo | `#332288` | `#615CC5` |
| 2 | cyan | `#4C8FAF` | `#88CCEE` |
| 3 | teal | `#2C9686` | `#44AA99` |
| 4 | green | `#117733` | `#167A36` |
| 5 | sand | `#988730` | `#DDCC77` |
| 6 | rose | `#CC6677` | `#CC6677` |

- A series colour is a mark, not text. The label of its key in the Legend names the series. C-11 gives the colours of code, which are text.
- A series colour is not the seal and not an agent state colour (C-3, C-4). A series can be near the hue of a state colour: sand and waiting for input, rose and error, green and done. The Legend label names the series, so the colour shows no state.
- The values come from set D of board R-8. [The colour references](../references/colour.md) give the source values and the method.

## Print mode (C-8)

Print is ink on white paper. The seal is the one colour that stays. Print has no washes, no mesh and no agent aura.

| Role | Value | Use |
|---|---|---|
| text | `#0D0D0D` | Text and headings |
| muted | `#5C5C5A` | Secondary text, labels, the lead |
| subtle | `#0D0D0D` | The control edge, icons. Not for text |
| line | `#0D0D0D` | Dividers. Decoration only |
| track | `#929292` | The empty dots of a ProgressBar (K-12) and the check pattern of a swatch (A-6). Decoration only |
| surface | `#FFFFFF` | Cards and panels: the paper |
| page | `#FFFFFF` | The paper |
| side | `#FFFFFF` | Side columns: the paper |
| mesh spot | `#FFFFFF` | The paper: print has no mesh |
| seal | `#BD4D00` | The one accent. Not for text |
| on seal | `#FFFFFF` | Text on a seal button |
| state mark | `#0D0D0D` | The square mark of each agent state |
| wash | `#FFFFFF` | The ground of each agent state: the paper, because print has no washes |

- The paper is the ground of each print pair of C-5: the page, the surface, the side, the mesh spot and each wash.
- The word of each agent state carries the state. The ink mark is a second cue (C-4).
- A card takes a 1 px edge in the line colour, so it shows on the paper (K-6).
- Icons print in ink: the subtle role.
- A selected item shows its state through the ink fill and the text, not through its edge.
- Each chart series keeps its light value of C-7 in print. On the paper: indigo 12.17:1, cyan 3.59:1, teal 3.61:1, green 5.66:1, sand 3.59:1 and rose 3.66:1. Each is 3:1 or more. Charts are an exception to ink and the seal.
- The swatch of a colour value keeps its colour in print, because the colour is its content (A-6 of [agent-parts.md](agent-parts.md)). It is the second and last exception.

## Classic theme (C-9)

Classic is the second theme of the library. It changes the colour roles of this table and the fields of the mesh only. Its fonts are those of T-1. Each other role keeps its value of the default theme: the chart context and the 4 washes. In print, classic uses C-8.

| Role | Light | Dark |
|---|---|---|
| page | `#FAFAF9` | `#121212` |
| surface | `#FFFFFF` | `#171717` |
| side | `#FFFFFF` | `#1F1F1F` |
| line | `#E5E5E5` | `#262626` |
| track | `#BDBDBC` | `#4D4D4D` |
| text | `#171717` | `#EDEDED` |
| muted | `#5F5F5F` | `#8A8A8A` |
| subtle | `#5F5F5F` | `#8A8A8A` |
| seal | `#A84D2B` | `#D97757` |
| on seal | `#FFFFFF` | `#171717` |
| mesh spot | `#DFD5D0` | `#483C38` |
| working | `#2459D6` | `#7AA7FF` |
| waiting for input | `#8A6400` | `#D9B45A` |
| error | `#C23A32` | `#E5675F` |
| done | `#187444` | `#5FBF87` |
| series 1 | `#2459D6` | `#7AA7FF` |
| series 2 | `#6B4FB3` | `#B39DDB` |
| series 3 | `#0F7F7A` | `#6CC5C0` |
| series 4 | `#8A6A2A` | `#C9A66B` |
| series 5 | `#A3416F` | `#D68FB0` |
| series 6 | `#5B6570` | `#9AA3AD` |

- The subtle role uses the muted grey, so each edge has 3:1 or more.
- In classic, the seal field of the mesh (S-2) has 12% in both modes. With 16% in the dark mode, the muted lead has less than 3:1 on the mesh spot. With 12%, it has 3.07:1.
- The ink fields of the mesh are `#0D0D0D` in the light mode and `#EDEDED` in the dark mode.
- The chart context keeps its default value: 45% of the classic text has 2.91:1 on the light page, under the 3:1 of a mark.
- The contrast test checks each pair of C-5 on the classic values, in each mode.
- A component token follows its source role (K-1, L-4). So in classic the focus ring and the strong edge follow the classic seal and text, and the quiet fills follow the classic text.
- Classic is an exception to C-3: its seal has a hue of about 40°, and the seal and the error are about 13° apart.
- Classic is an exception to one line of C-7: series 1 has the colour of the working state, and series 4 is near the hue of waiting for input. The label of the Legend names each series.
- A classic card is a fill with no edge, as in the default theme (K-6).
- An app loads the default theme, then `classic.css` outside any cascade layer: [design-system.md](../design-system.md) tells how.

## Scrim (C-10)

The scrim is the flat layer between the page and an open dialog. It is black at a share of its full strength. It has no blur (S-3).

| Mode | Share of black | Colour |
|---|---|---|
| Light | 34% | `#000000` |
| Dark | 55% | `#000000` |
| Print | 34% | `#000000`. No dialog prints |

- Both themes use the same shares.
- The scrim has no contrast need, because it holds no text and no control.
- Open: the owner chooses the 2 shares on a review board (Q-4 of `specs/Dialog.md`). Until then, the library uses the values of this table.

## Code colours (C-11)

A part of a code block can have a colour. Each colour is text, so each one has 4.5:1 or more on the page, the surface and the side of its mode.

| Part | Token | Light | Dark | Print |
|---|---|---|---|---|
| option | `color.code.option` | `#332288` | `#88CCEE` | `#0D0D0D` |
| name | `color.code.name` | `#332288` | `#DDCC77` | `#0D0D0D` |
| string | `color.code.string` | `#117733` | `#44AA99` | `#0D0D0D` |
| comment | `color.code.comment` | `#5C5C5A` | `#8F8F8F` | `#5C5C5A` |

Code computed each ratio with the formula of C-5.

| Part | Light: page | Light: surface and side | Dark: page | Dark: surface | Dark: side | Print: paper |
|---|---|---|---|---|---|---|
| option | 11.06:1 | 10.20:1 | 10.17:1 | 9.35:1 | 10.72:1 | 19.44:1 |
| name | 11.06:1 | 10.20:1 | 11.08:1 | 10.19:1 | 11.67:1 | 19.44:1 |
| string | 5.14:1 | 4.74:1 | 6.36:1 | 5.85:1 | 6.70:1 | 19.44:1 |
| comment | 6.09:1 | 5.62:1 | 5.54:1 | 5.10:1 | 5.84:1 | 6.70:1 |

- Code in a sentence has the colour of an option, for each word of it (T-1 of [type.md](type.md)). Its italics are the second sign.
- In a code block, a command and each other word have the text colour. Code never has the seal, because C-3 permits no seal text.
- The colour is a help, not a sign. The code has the same meaning in 1 colour, so an option and a name can have the same colour in light mode.
- Print is ink (C-8), so only a comment has another colour on paper.
- In forced colours, all code has the text colour of the system.
- The owner confirmed the values on 2026-12-28. They are the values of the site that asked for the colours, but print is ink here (Q-10 of `specs/CopyButton.md`).

## Modes (S-4)

- Light and dark are equal. Each screen works in both modes.
- The app follows the system setting. The user can change it.
- The attribute `data-mode` on the root element sets the mode: `light`, `dark` or `print`. Without it, the app follows the system setting.
- Dark is the default mode. If the root has no `data-mode` and the system gives no setting, the dark values apply.
- Light and dark set the CSS property `color-scheme` to their own mode, so the parts that the browser draws follow the mode. Print sets `color-scheme` to `light`.
- When the page prints, the print values of C-8 apply, whatever `data-mode` says.
- A picture keeps its own tones in both modes.
- The `ModeSwitch` is a toggle with an icon alone. The icon shows the mode that a press gives: a sun in the dark mode, and a moon that opens to the right in the light mode. K-1 of [components.md](components.md) has its look.
- The `ModeSwitch` has one label for a screen reader, such as "Dark mode". It is pressed in the dark mode.
- The one-letter shortcut of `ModeSwitch` works only while `ModeSwitch` has focus (WCAG 2.1.4).
