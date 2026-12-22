---
description: "The spec of the Legend: the keys of a chart, each with a mark and a label, in a native list. It is text, not a control."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# Legend

Bottom line: a Legend shows the keys of a chart, so that the user can match each mark of the chart to its name.

## Purpose

- A Legend gives one key for each series of a chart, for the bars of context, for the measured value and for the target. Each key has a mark and a label.
- The user matches each colour or dash of the chart to its label. The label names each key, so colour is never the only sign.
- BarChart and BulletChart show their own Legend. A page uses a Legend alone only for a chart that has no Legend of its own. Do not add a second Legend.
- To give the chart and its Legend a caption, put them in a Figure.
- The Legend shows the keys in the order of the prop `items`. When the keys do not fit on one line, they wrap to the next line.
- The key `measured` is the measured value of a chart: the measured bar of a BarChart. [BulletChart](BulletChart.md) Q-14 asks which keys a BulletChart shows. Its mark is the seal, `color.seal` (K-9, C-3).
- The key `measured` takes the place of the key `done` of the import source. So `done` keeps one meaning: the agent state of C-4.
- The key `context` is the grey key of the bars of context of a chart, for example the bars of the steps of a BarChart. Its mark is `color.chart-context` (K-9).
- The key `target` is the target of the chart. The vocabulary says that a target is drawn dashed, so its mark is a dashed line of 1 px in `color.text` (Q-3).
- The Legend writes the attribute `data-key` with the key on each mark. It writes no style attribute and no inline event handler.
- The import source writes one paragraph with one inline element for each key. This spec uses a native list, because the keys are a set of entries.
- The Legend is not a control. It has no keyboard use, and the Tab key passes over it.
- Screen reader: it reads a list and the number of keys, then the label of each key. The mark has `aria-hidden="true"`, so the screen reader does not read it.

## Anatomy

| Part | Definition |
|---|---|
| list | The native `ul` element that holds the keys. It is the root of the Legend |
| key | One `li` element: one mark, then one label |
| mark | The small shape in front of the label, in the colour of the key: a `span` with `aria-hidden="true"` and the attribute `data-key`. See [Proposed terms](#proposed-terms) |
| label | The visible text of the key, from the field `label` of the item |

- The Legend has no slot. Each text comes from the prop `items`.
- The Legend holds no fixed text of its own.
- The Legend has no fill, no border and no corner. No rule gives it a box.
- A dashed look of a mark is CSS only. The Legend draws no SVG, so it has no SVG gradient and no generated `id`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `items` | An array of item objects `{ key, label }`, required | None | The keys of the Legend, in their order. It is the only way to give keys |
| `items[].key` | `s1`, `s2`, `s3`, `s4`, `s5`, `s6`, `context`, `measured` or `target`. See Q-1 | None, required | A field of each item object: a series, the bars of context, the measured value or the target |
| `items[].label` | `string`, required | None | A field of each item object: the name of the key |

- No prop is renamed. `items` is a plain word. `key` and `label` are terms of the vocabulary.
- `key` is a field of each item object only. It is never a prop of the Legend. `items` is the only way to give keys: the Legend has no slot for them.
- The type of the field `key` takes its name from the contracts of `packages/core`. The import source names the type with a word that the vocabulary does not allow for this component.
- SQ-3 is closed (owner answer, 2026-12-22): the keys `s1` to `s6` show series 1 to 6 of C-7, in that order.
- The core contract renames the key `done` to `measured`, and adds the key `context` (owner answer, 2026-12-22). The BarChart drops `s1`.
- The build stops with an error when `items` is empty or when a label is empty, because a key with no label leaves colour as the only sign (DS-1). The function `legendProblems` of core gives the error.

## States

The Legend has none of the states of the vocabulary. It is not a control, so it has no `hover`, `focus-visible`, `pressed` or `disabled` state. The key is a prop, not a state.

## Tokens

The component style reads only these `--ui-*` variables. Each variable is `--ui-` plus the token path, with a hyphen for each dot.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The label. A label does not use a monospace |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The label, with greyscale smoothing |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The label (Q-4) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The dashed line of the mark of `target` (Q-3) |
| `color.series.1` to `color.series.6` | `--ui-color-series-1` to `--ui-color-series-6` | Light `#332288`, `#4C8FAF`, `#2C9686`, `#117733`, `#988730`, `#CC6677`. Dark `#615CC5`, `#88CCEE`, `#44AA99`, `#167A36`, `#DDCC77`, `#CC6677` | C-7 | The marks of `s1` to `s6`, in that order. Print keeps the light value (C-8) |
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour, in each mode | K-9 (owner answer, 2026-12-21) | The mark of the key `context`: the bars and lines of context of a chart. Q-7 is closed |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | C-1, C-2, C-3, K-9 | The mark of `measured` (Q-1) |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The width of the dashed line of the mark of `target` (Q-3) |
| No path | None | The dash and the gap of the target of [BarChart](BarChart.md) | L-1 | The dashed line of the mark of `target`. The BarChart Q-5 keeps the dash and the gap open |
| `space.3`: [Q-2](#questions-to-the-owner) | `--ui-space-3` | 8 × 8 px in the build. Q-2 is open: 5 × 5 px or 8 × 8 px | K-3 or L-1 | The size of the mark |
| None | None | Square, no radius | L-5, K-3 | The corners of the mark. L-5 keeps chart bars and the seal mark square |
| `space.2` | `--ui-space-2` | 5 px | K-3, L-1 | The gap from the mark to the label |
| `space.3`: [Q-5](#questions-to-the-owner) | `--ui-space-3` | 8 px in the build. Q-5 is open: 8, 13 or 21 px | L-1, L-3 | The gap between the keys, on one line and between lines |
| No path: [Q-6](#questions-to-the-owner) | None | None or 13 px | L-3, K-6 | The space between the chart and the Legend |

- The Legend has no motion token. No rule of M-3 gives it a transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `ul` element holds the Legend, with one `li` element for each key. The build adds `role="list"` until the owner answers Q-8. The label names each key, so colour is never the only sign. The mark of `target` is also dashed. Each mark has `aria-hidden="true"`. A screen reader reads the list, the number of keys and each label. The Tab key passes over the Legend |
| DS-2 | Test each pair in the light mode and in the dark mode. The label needs 4.5:1 on its ground, because 13 px is not large text. `color.muted` on `color.page` and on `color.surface` passes: 6.09 and 5.62 to 1 light, 5.54 and 5.10 to 1 dark (C-5). Each mark is non-text and needs 3:1 on its ground. The mark of `target` in `color.text` passes on `color.page` and `color.surface`: 17.66 and 16.29 to 1 light, 16.44 and 15.12 to 1 dark (C-5). The mark of `measured` in `color.seal` on `color.page` and on `color.surface` passes: 4.52, 4.17, 5.02 and 4.62 to 1 (C-5). The mark of `context` in grey ink at 45% (`color.chart-context` on `color.page` and on `color.surface`, K-9) passes: 3.05:1 on the light page, 3.01:1 on the light surface, 4.24:1 on the dark page and 4.12:1 on the dark surface (owner answer, 2026-12-21, WCAG 1.4.11). The series colours of C-7 pass on the page and the surface: 3.01 to 11.06 to 1 light, 3.02 to 11.08 to 1 dark (C-5). The Legend uses no agent state colour of C-4 |
| DS-3 | The style uses only the variables of the section "Tokens". The build uses the option of Q-2, Q-5, Q-6 and Q-8 that [Build state](#build-state) gives, until the owner answers. The dash of the mark of `target` is the CSS `dashed` border, so it has no raw value |
| DS-4 | The spec uses the terms Legend, key, series, series colour, target, label, measured, BarChart, BulletChart and Figure. The key `context` is in the definition of key. The term mark and a changed definition of label are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The Legend is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The Legend has no target size |
| DS-7 | The Legend has no transition and no animation, so reduced motion (M-5) has nothing to stop |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ items: [{ key: "s1", label: "Fetch" }, { key: "measured", label: "Measured" }] }` | One series and the measured value |
| `series` | `{ items: [{ key: "s1", label: "Fetch" }, { key: "s2", label: "Render" }, { key: "measured", label: "Measured" }] }` | 2 series and the measured value |
| `target` | `{ items: [{ key: "measured", label: "Value now" }, { key: "target", label: "Target" }] }` | The measured value and the dashed target |
| `long` | 9 items: the keys `s1` to `s6`, `context`, `measured` and `target`, each with the label "Entry N with a long label that wraps" | Each key, and the keys that wrap to more lines |

- Check the fixture `long` at a width of 320 px. The keys wrap, and no text is cut or hidden, with no scroll in 2 directions (WCAG 1.4.10).
- The fixture names `default`, `series`, `target` and `long` are the names of the core contract. Each label is the label of the contract fixture.
- The fixture `long` changes the first word of the example label of the import source, because that word is not allowed for this component.

## Build state

The Astro Legend uses these options until the owner answers the open Q rows. Each is one token, so a new answer changes one line of `legend.css`.

| Q | Option in the build |
|---|---|
| Q-2 | B: the mark is 8 × 8 px, `space.3` |
| Q-5 | A: 8 px, `space.3`, between the keys on one line and between the lines. L-3: each gap is one step larger than the 5 px from the mark to the label |
| Q-6 | A: the Legend has no outer margin (GP-5a). The chart root sets the gap |
| Q-8 | B: the `ul` has `role="list"`. This is a temporary exception to the native-first rule of DS-1 |

- In forced colours mode, each filled mark keeps its colour (`forced-color-adjust: none`) and gets a 1 px outline in `CanvasText`, so it shows on any ground. The dashed mark of `target` takes `CanvasText`.
- The build stops with an error when 2 keys have the same label, because a screen reader then cannot tell them apart (WCAG 1.3.1).
- Open for the owner: the `ul` has no accessible name. A screen reader says the count of keys, not what the list is for. A text prop or a link to the Figure caption would need a vocabulary term.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-3 | Closed. Which colour has each mark `s1` to `s6`? | Owner answer, 2026-12-22: set D, rule C-7. The mark `s1` has series 1, and so on to `s6`. See [README.md](README.md#questions-to-the-owner) |
| Q-1 | Closed. Which colour has the mark of `done`? In the import source it is the measured value of a chart, not the agent state of C-4 | Owner answer, 2026-12-22: option A. The mark is the seal, `color.seal`, as the one value that matters (K-9, C-3). The key is renamed `measured`, so `done` keeps one meaning |
| Q-2 | No rule gives the size of the mark. No token path holds it | A: the square mark of K-3, 5 × 5 px. B: a square of 8 × 8 px, the step `space.3` of L-1. For both: square corners (L-5) and a path that the token package names |
| Q-3 | Closed. The vocabulary says that a target is drawn dashed. No rule gives the look of its mark | Owner answer, 2026-12-22: option A. A dashed line of 1 px (`border.width`, L-4) in `color.text` (C-1). The mark matches the target of the BarChart and the BulletChart |
| Q-4 | Closed. No rule says which text colour the label has | Owner answer, 2026-12-22: option A. `color.muted`, the colour of secondary text and labels (C-1, C-2), in Small (`type.small.*`, T-2) |
| Q-5 | No rule gives the gap between the keys | A: 8 px, `space.3`, as between buttons (K-1). B: 13 px, `space.4`, as between blocks in a card (K-6). C: 21 px, `space.5`, the column gutter (L-1, L-2) |
| Q-6 | No rule gives the space between the chart and the Legend | A: none in the Legend. The container gives the gap, as for fields (L-3). B: 13 px, `space.4`, as between blocks (K-6) |
| Q-7 | Closed. Was the grey ink of K-9 for context under the 3:1 of DS-2? This touches BarChart and BulletChart too | Owner answer, 2026-12-21: K-9 changes the grey to 45% of the text colour. The context marks use the 45% grey, `color.chart-context`. It passes 3:1 (3.05, 3.01, 4.24 and 4.12 to 1) |
| Q-8 | Some screen readers drop the list role of a `ul` with no bullets | A: the `ul` alone, and the accessibility check tests the list role. B: add `role="list"` to the `ul`, as an exception to the native-first rule of DS-1 |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| mark | anatomy | The small shape in front of a label, in the colour of the tone of a Badge or of the key of a Legend. The Badge spec also proposes it |
| label (changed definition) | anatomy | The visible text of a control, of a Badge or of a key of a Legend |
