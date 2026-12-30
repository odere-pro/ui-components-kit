---
description: "The spec of the BarList: named rows with a horizontal bar and a number, against the largest value or a limit of each row."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# BarList

Bottom line: a BarList compares named values with horizontal bars. Each row has a name, a bar and a number. With a limit, the bar shows how much of the limit is used.

## Purpose

- The user compares 2 to about 20 named things, such as stores or subjects, and goes to 1 of them.
- The BarList has 2 forms:

| Form | Props | What a full bar means | Look |
|---|---|---|---|
| Values | No `limit` in any row | The largest value of the list, or `max` | A grey bar with no track, as in a BarChart |
| Limits | `limit` in 1 row or more | The limit of that row | An ink bar on a grey track, as in a ProgressBar. The free part of the track is what is left |

- In the form with limits, a value above its limit fills the bar. The row then has a `note` that says so in words, such as "Over by 40". The bar never goes past its end.
- In the form with limits, a row with no `limit` shows its name and its number, and no bar.
- A value below 0 has no bar. The number says the value. In the form with values, a value of 0 has a bar of 3 px, as in the BarChart. In the form with limits, it has an empty track.
- The page gives the text of each number, in the form of its language. The component formats nothing.
- Core computes the width of each bar with the function `barListRows(rows, max)`. No library computes it.
- `total` gives a last row with the sum, such as "All stores, 3,015" (Q-5). It has weight 500 and no bar, because a sum on the scale of its parts makes each part look small. The page computes the sum. An empty list shows no total row.
- The order of the rows is the order of the prop. The page sorts them.
- The list is a native `ul`. The bar has `aria-hidden="true"`, because the number says the same. So a screen reader reads "Malmö, 820 of 1,000, Over by 40".
- The link of a row is the name, not the full row. So a row has 1 link with a clear name.
- The BarList has no script and sends no event.
- The BarList holds no fixed text. It writes no `style` attribute and no inline event handler. The width of a bar is the `width` of a `rect` in an `svg`, as in the BarChart.
- Keyboard: Tab moves to each link.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** Named rows, each with a bar and its number, to compare several things or to see how much of each limit is used.

**Intent:** The user wants to see which named thing is the largest or is near its limit, and to go to it.

### Use it when

- The reader compares about 2 to 20 named things and needs the number of each one, such as the orders of each store.
- Each row uses a part of its own limit, and all rows have the same unit, such as the storage of each team. Set `limit`.
- A row leads to the page of its thing. Set `href`.

### Use something else when

- The values are in the order of time: use a BarChart for steps or days, or a LineChart for the direction.
- 1 measured value stands against a budget or a target: use a BarChart.
- The measures have different units, or a target that is not a limit: use a BulletChart.
- 1 task goes from start to end: use a ProgressBar.
- Each thing has 2 or more values: use a Table.
- The figures are 2 to 6 totals that nobody compares: use StatTiles.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| BarChart | Use something else when | The bars have long names or lead to a page, or more than 12 bars each need a number: use a BarList. |
| BulletChart | Use something else when | The rows have 1 unit, and the question is how much of each limit is used: use a BarList. |
| ProgressBar | Use something else when | Several named things each use a part of a limit: use a BarList. |
| Table | Use something else when | Each row has only a name and 1 amount to compare: use a BarList. |

The advice of the BarChart sends "each exact number" to a Table. Each bar of a BarChart has its number (K-9), so change that line to this one:

- Each thing has 2 or more exact numbers: use a Table.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the title and the list |
| title | `p` | `title` | The name of the list. With `titleHidden`, only for a screen reader |
| list | `ul` with `role="list"` and `aria-labelledby` | `list` | The rows |
| row | `li` | `row` | 1 named value |
| name | A [Link](Link.md) or a `span` | `name` | The name of the row |
| bar | `svg` with `aria-hidden="true"` | `bar` | The filled part and, in the form with limits, the track. Square ends (L-5, K-9) |
| total row | `li` with `data-total` | `row` | The words and the sum of `total`, as the last row (Q-5) |
| number | `span` | `number` | The text of the value, at the end side |
| note | A [Badge](Badge.md) | The parts of that spec | The text of `note`, after the number |

- The names share 1 column, the bars share 1 column and the numbers share 1 column, so each bar starts at the same place.
- A long name wraps. The bar and the number stay at the first line.
- The BarList has no slot.

### A narrow container

- In a container under 440 px, a row has 2 lines: the name and the number, then the bar over the full width. A `note` goes below the bar. Such a row is about 47 px high.
- With `compact`, a row is 34 px high, also the total row, in a narrow container (Q-6). The name and the number have the Small role, and the bar is 5 px high. A wide container shows no change. Use it in a small card with many rows.
- On a touch screen, a row with a Link keeps 55 px of space for the finger, also with `compact`. A row with no Link has no target, so it keeps the compact size in a narrow container.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The name of the list, with the unit, such as "Orders for each store" |
| `titleHidden` | `boolean` | `false` | The title does not show. Use it when a heading above says the same |
| `rows` | List of the fields below, required | None | The rows, in their order. The list can be empty: then only the title shows |
| `rows[].label` | `string`, required | None | The name of the row |
| `rows[].value` | `number`, required | None | The value. It sets the width of the bar |
| `rows[].text` | `string`, required | None | The visible number, such as "820 of 1,000" |
| `rows[].href` | `string` | No value | The address of the page with more. It turns the name into a Link |
| `rows[].limit` | `number` | No value | The value of a full bar for this row. More than 0 |
| `rows[].note` | `string` | No value | A short text after the number |
| `rows[].tone` | `pass`, `fail`, `warn` or `neutral` | `neutral` | The tone of the note (K-3). Only with `note` |
| `max` | `number` | The largest value | The value of a full bar in the form with values. More than 0 |
| `marked` | `number` | No value | The index of the 1 row that matters. Its bar has the seal (K-9). Only in the form with values, and with `markedLabel` |
| `markedLabel` | `string` | No value | What the marked row is, such as "Your store". It does not show. A screen reader reads it after the number of that row, because the seal is a sign for the eye only |
| `total` | `{ label, text }` | No value | The last row with the sum, such as `{ label: "All stores", text: "3,015" }` (Q-5) |
| `compact` | `boolean` | `false` | Rows of 34 px in a container under 440 px (Q-6) |

- 2 rows can have the same `label`. The library matches a row by its place in the list.
- Core refuses an empty `title`, `label` or `text`, and a `value` that is not a finite number.
- Core refuses a `limit` or a `max` of 0 or less, and a `max` or a `marked` with a `limit`.
- Core refuses a `tone` with no `note`, a `marked` that is not a row, a `marked` with no `markedLabel`, and a `markedLabel` with no `marked`.
- Core does not refuse a value above its limit with no `note`, because the page can draw before its text is ready. The story check does.

## States

| State | When it applies | Look and rule |
|---|---|---|
| values | No row has a `limit` | The filled part in the grey of a chart, with no track (K-9) |
| limits | 1 row or more has a `limit` | The filled part in ink on a track in the grey of a chart, as a ProgressBar (K-9, Q-1) |
| marked | The row of `marked` | The filled part in the seal, and the number in weight 500 (K-9, C-3) |
| compact | `compact`, in a container under 440 px | The Small role and a bar of 5 px (Q-6) |
| over the limit | `value` is above `limit` | The full bar and the note with its mark. The bar keeps its ink (K-3, S-3) |
| hover | The pointer is on a Link | The strong underline of a Link (K-11). The row has no change |
| focus-visible | A Link has the keyboard focus | The ring of a Link (K-11, L-4) |
| print | The page prints | The bars in the grey of print (C-8, K-9) |
| forced colours | The system sets the colours | The filled part has the text colour, and a track has an edge in the text colour (L-4) |

- A bar does not grow when the page opens, because M-3 gives no such motion.

## Tokens

The component style reads only `--ui-*` variables. The note has the tokens of the [Badge](Badge.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.chart-context` | `--ui-color-chart-context` | Ink at 45% | K-9 | The filled part in the form with values, and the track in the form with limits |
| `color.seal` | `--ui-color-seal` | The seal | C-3, K-9 | The filled part of the marked row |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The name, the number, and the filled part in the form with limits |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The title |
| `size.row.compact`, `size.row.comfortable` | `--ui-size-row-compact`, `--ui-size-row-comfortable` | 34 px and 55 px | K-7, S-5 | The height of a row, and of a row on a touch screen |
| `space.4` | `--ui-space-4` | 13 px | K-7, K-9 | Between the columns, and the title to the first row |
| `space.3` | `--ui-space-3` | 8 px | K-9 | The height of a bar (Q-2), and the number to the note |
| `space.2` | `--ui-space-2` | 5 px | L-3 | The name to the bar in a narrow container. The height of a bar with `compact`, and the space under it (Q-6) |
| `space.1` | `--ui-space-1` | 3 px | K-9 | The bar of a value of 0 in the form with values. The name to the bar with `compact` |
| `type.small.*`, `type.h4.weight` | `--ui-type-small-*`, `--ui-type-h4-weight` | 13 px, line height 21 px. 500 | T-2, K-7 | The text of a row with `compact`. The total row |
| `font.sans`, `type.body.*`, `type.label.*` | `--ui-font-sans`, `--ui-type-body-*`, `--ui-type-label-*` | 16 px and the Label role | T-1, T-2 | The name and the number, and the title. Tabular figures |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `ul` and `a`. Each bar has its number as a text (WCAG 1.1.1, 1.3.1). The word of the note says "over", so colour is not the only sign (WCAG 1.4.1) |
| DS-2 | `color.text` and `color.muted` on `color.page` and `color.surface` (C-5). Code computed the pairs of the bars, and each needs 3:1 (WCAG 1.4.11). `color.chart-context` on the 2 grounds: 3.01 or more in light mode, 4.12 or more in dark mode. `color.seal` on the 2 grounds: 4.17 and 4.62 or more. `color.text` on the track: 5.42 and 3.67 or more |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | BarList and limit are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | Each Link has the ring of the Link |
| DS-6 | A Link is 24 px high or more, and a row is 55 px on a touch screen (WCAG 2.5.8) |
| DS-7 | Only the fade of a Link moves, and it stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | 5 stores with a value and a `href` | The form with values |
| `titleHidden` | As `default`, `titleHidden: true` | The title only for a screen reader |
| `limits` | 4 rows with a `limit`: 1 below, 1 at, 1 over with a note, and 1 with no limit | The form with limits |
| `marked` | As `default`, `marked: 1`, `markedLabel: "Your store"` | 1 bar in the seal, and its text for a screen reader |
| `total` | As `default`, `total: { label: "All stores", text: "3,015" }` | The total row (Q-5) |
| `compact` | As `total` with no `href`, `compact: true` | Rows of 34 px at 320 px (Q-6) |
| `edges` | The values 0, -40 and 3, 2 equal names | The bar of 3 px, no bar, and a full bar |
| `long` | Long names, notes | The wrap at 320 px |

## Acceptance

- `barListRows` gives 100% for the largest value, 0% for 0 and no bar for -40. If each value is 0, it gives 0% for each row and no error. An empty list gives an empty list.
- With a `limit` of 1,000, the value 820 gives 82% and the value 1,040 gives 100%.
- A screen reader reads the name, the number and the note of each row, and no bar. In the marked row, it reads `markedLabel` too (WCAG 1.3.1).
- In grey tones, the row over its limit is still clear from its text.
- `edges` draws with no error.
- At 320 px, the page has no sideways scroll.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-9 gives grey bars and no track. A bar with a limit needs a track to show the free part, and grey on the line colour has only 2.26:1 | A: ink on a grey track, the look of a ProgressBar, only in the form with limits. B: the seal on a grey track, which has less than 3:1. The component has A |
| Q-2 | No rule gives the height of a horizontal bar | A: 8 px (`space.3`). B: 13 px (`space.4`). The component has A |
| Q-3 | Can 1 bar stand in a cell of a Table? | Changed by Q-34 of the [Table](Table.md), open: a Table draws the bar with `barColumn` and `bars`. Before: A: no. The Table shows the percent as a number, or the page uses a BarList in place of the Table. B: yes, with a component for 1 bar. The spec had A |
| Q-4 | Closed. Only the seal and the weight of the number tell which row is marked, so a screen reader does not know it (WCAG 1.3.1) | Owner answer, 2026-12-29: "add the text prop". `markedLabel` gives the text |
| Q-5 | How does the list show a sum? | Open. A, built: a last row in weight 500 with no bar, as the total row of a [Table](Table.md) (K-7). B: the sum in the title |
| Q-6 | How high is a row in a small card? | Open. A, built: `compact` gives 34 px under 440 px, with the Small role and a bar of 5 px. B: the name, the bar and the number on 1 line, which cuts a long name |
| Q-7 | A page has bars of 2 kinds, for example goods that come in and goods that go out. May the 2 kinds have 2 colours? | Open, not built. C-4 keeps green and red for the states of an agent, and K-9 gives a bar 1 grey. So a tone with the meaning "good" breaks a rule. A: no colour. The page shows 2 lists with 2 titles. B: a neutral prop `series` with the colours of C-7, and a [Legend](Legend.md) that names them. The owner chooses |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| BarList | component | Named rows with a horizontal bar and a number |
| limit | anatomy | The value of a full bar for 1 row of a BarList. The term target is for the dashed line of a BarChart |
