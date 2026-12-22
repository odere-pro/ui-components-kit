---
description: "The spec of the ProgressBar: a native progress bar with a visible label above it and a value text, which can follow the scroll of the page."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# ProgressBar

Bottom line: a ProgressBar is a native progress bar that shows how far a task or the reader went, with a value text next to it.

## Purpose

- The user sees how much of a task or of a page is done. The length of the filled part and the value text both show the value.
- A page uses it for the reading progress of a long page, or for the steps of a long task.
- The ProgressBar writes one native `progress` element with `value` and `max`.
- The prop `label` shows as visible text above the bar, 8 px (`space.3`) over it. The bar takes its name from that text (Q-8). Q-12 gives how.
- The component keeps `value` between 0 and `max` before it writes the element. For example, a value of 140 with `max` 100 writes 100. One function of the core package does this. See the bullets under "Props".
- The value text shows the prop `text`. It has `aria-hidden="true"`, so a screen reader does not read it 2 times.
- The ProgressBar sets `aria-valuetext` on the `progress` element from the prop `text`. Then a screen reader hears the value text, for example "3 of 9", and not only a percent.
- With no `template`, the bar keeps its value. No behaviour runs on it.
- With a `template`, the behaviour `progress` makes the bar follow the scroll of the page.
- A bar with a `template` starts at 0 until the behaviour runs. The component writes `value="0"`. It puts 0 in place of `{percent}` in the template and writes the result to the value text and to `aria-valuetext`. So a page with no script shows 0, not a fixed value. See Q-11.
- The behaviour `progress` calculates the percent read: 100 × the scroll position ÷ (the page height − the view height). It rounds to a whole number and keeps it at 100 or less.
- If the page does not scroll, the percent read is 100.
- The behaviour sets the value of the bar to percent × `max` ÷ 100. It puts the percent in place of `{percent}` in the template and writes the result to the value text and to `aria-valuetext`.
- The behaviour changes only the first `{percent}` of the template.
- The behaviour runs on load, on a change of the window size, and once for each animation frame of scroll. Each ProgressBar with a template on the page shows the same percent.
- The ProgressBar writes no `style` attribute and no inline event handler. The behaviour sets the `value` property of the element.
- The ProgressBar holds no fixed text. The label, the value text and the template come from props.
- For a long task, the page gives a step count in `text`, for example "3 of 9". A Button to cancel the task goes next to the ProgressBar ([interaction and motion](../docs/design/principles/interaction-and-motion.md)).
- The ProgressBar is not an agent part. It does not show the agent state `working`. An agent shows its state in words (P-6, A-2).
- Keyboard: none. The ProgressBar is not a control, so the Tab key passes over it.
- Screen reader: it reads the label as the name, the role "progress bar" and the value text of `aria-valuetext`. It does not read each step of the scroll, because the element is not a live region.

## Anatomy

| Part | Definition |
|---|---|
| label | The visible text above the bar, from the prop `label`. It gives the name of the bar. See [Proposed terms](#proposed-terms) |
| bar | The native `progress` element. It holds the track and the filled part. Its name comes from the label |
| track | The full length of the bar, from 0 to `max`. See [Proposed terms](#proposed-terms) |
| filled part | The part of the track from 0 to the value. See [Proposed terms](#proposed-terms) |
| value text | A `span` element with `aria-hidden="true"`, placed after the `progress` element. Its text comes from the prop `text` or the template. A screen reader hears the same text from `aria-valuetext`. See [Proposed terms](#proposed-terms) |

- The ProgressBar has no slot. Each text comes from a prop.
- The bar takes the width of its container that the value text does not use.
- The label sits above the bar, 8 px (`space.3`) over it (Q-8).
- The style sets the look of the track and the filled part on the parts of the native element: `::-webkit-progress-bar`, `::-webkit-progress-value` and `::-moz-progress-bar`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `value` | `number`, required | None | The value. The component keeps it between 0 and `max`. With a `template`, the bar starts at 0: see Q-11 |
| `label` | `string`, required | None | The visible text above the bar. It is also the accessible name of the bar |
| `text` | `string`, required | None | The value text, for example a percent or a step count. It also sets `aria-valuetext`. With a `template`, the template gives the text: see Q-11 |
| `max` | `number` | `100` | The value of the full bar |
| `template` | `string` | No value | The value text while the page scrolls. `{percent}` becomes the percent read. With it, the bar follows the scroll |

- One function of the core package keeps the value between 0 and `max`. The Astro, Svelte and React libraries and the behaviour `progress` call the same function. It gives these results:

| Input | Result |
|---|---|
| `max` is 0, below 0 or `NaN` | The build fails with an error that names the prop `max` |
| `value` is `NaN` | The build fails with an error that names the prop `value` |
| `value` is below 0 | The component writes 0 |
| `value` is above `max` | The component writes `max` |
| `value` is from 0 to `max` | The component writes `value` with no change |

- No prop is renamed. Each name is a term of the vocabulary or a plain word.
- The vocabulary defines `label` as the visible text of a control. Here the label is visible, but the ProgressBar is not a control. See [Proposed terms](#proposed-terms).
- The prop `text` is not the token role `text`, which is a colour. The spec calls the part "value text". See [Proposed terms](#proposed-terms).
- The import source has no prop for a bar with no value. See Q-9.

## States

| State | When it applies | Look and rule |
|---|---|---|
| loading | Only if the owner adds a bar with no value: see Q-9 | No rule gives this look |

- The ProgressBar has no `hover`, `focus-visible`, `pressed` or `disabled` state. It is not a control.
- A value between 0 and `max` and a full bar are not states of the vocabulary. The section "Fixtures" gives them.
- The state `loading` is not the agent state `working`. A component that waits for data is `loading`.

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.sans` | `--ui-font-sans` | Geist, with tabular figures | T-1 | The value text. Tabular figures keep the width of each digit the same while the value changes |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The value text and the label, only if Q-5 gives option A or C |
| `type.label.*` | `--ui-type-label-*` | 13 px, line height 21 px, weight 500, letter spacing 0.08em, uppercase | T-2 | The value text and the label, only if Q-5 gives option B |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The value text, only if Q-5 gives option A or B |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The value text, only if Q-5 gives option C. The filled part, only if Q-3 gives option B |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | C-1, C-2, C-3, K-9 | The filled part, only if Q-3 gives option A |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | The track, only if Q-2 gives option A |
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour | K-9 | The track, only if Q-2 gives option B |
| `space.1`, `space.2` or `space.3` | `--ui-space-1`, `--ui-space-2` or `--ui-space-3` | 3 px, 5 px or 8 px | L-1 | The height of the bar: see Q-1 |
| `space.3` or `space.4` | `--ui-space-3` or `--ui-space-4` | 8 px or 13 px | L-1, L-3 | The gap from the bar to the value text: see Q-6 |
| `space.3` | `--ui-space-3` | 8 px | L-1, K-4 | The gap from the label to the bar (Q-8) |
| No path: Q-13 | None | No rule | C-1, C-2 | The colour of the label |
| None | None | Square, no radius | L-5, K-9 | The corners of the track and the filled part. Q-4 is closed |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3 | A change of the value, only if Q-7 gives option B |

- The bar has no border. L-4 gives a border to each control, and the ProgressBar is not a control.
- The corners are square (L-5). A radius of 5 px on a bar of 3, 5 or 8 px (each height of Q-1) is a pill, and L-5 rejects a pill radius.
- The track does not use `color.subtle`. C-6 keeps the subtle grey for the control edge and icons, and the ProgressBar is not a control.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `progress` element, with no ARIA role. The visible label above the bar gives its name (Q-8, Q-12). The native element gives the role and the value. `aria-valuetext` gives the value text from `text`, because no native attribute gives it. The value text `span` has `aria-hidden="true"`, so a screen reader does not read it 2 times. The element is not a live region, so a screen reader does not hear each step of the scroll. The value text shows the value in figures, so colour is never the only sign. The import source has no bar with no value. A native `progress` with no `value` attribute is a bar with no value: see Q-9. A sighted user sees the same name as a screen reader user |
| DS-2 | The filled part and the track are marks. They need 3:1 in each mode. The filled part needs 3:1 on the track. The track needs 3:1 on the ground only if its end carries the value. `color.seal` on `color.page` 4.52 and 5.02 to 1, on `color.surface` 4.17 and 4.62 to 1 (C-5). `color.text` on `color.page` 17.66 and 16.44 to 1 (C-5). `color.line` on `color.page` 1.35 and 1.42 to 1: decoration only (L-4). C-5 has no row for `color.seal` or `color.text` on each track, or for `color.chart-context`. The test must compute them. The value text needs 4.5:1, because 13 px is not large text. `color.muted` on `color.page` 6.09 and 5.54 to 1, on `color.surface` 5.62 and 5.10 to 1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". The track of option B of Q-2 uses `color.chart-context` (K-9) |
| DS-4 | The spec uses the terms ProgressBar, `progress`, `loading`, `working`, label, fixture, Button and `text`. The terms track, filled part and value text are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The native `progress` element is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The ProgressBar has no target size |
| DS-7 | The import source has no transition. The behaviour sets the value once for each frame of scroll. That change follows the scroll of the user, so it is not an animation. If Q-7 gives option B, reduced motion stops the 150 ms transition (M-5). If Q-9 gives option A, reduced motion stops the native animation of the bar with no value (M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `value: 30`, `label: "Read so far"`, `text: "30%"`, `template: "{percent}%"` | A bar that follows the scroll of the page |
| `empty` | `value: 0`, `label: "Read so far"`, `text: "0%"` | An empty bar with no template. No behaviour runs on it |
| `full` | `value: 100`, `label: "Read so far"`, `text: "100%"` | A full bar with no template. No behaviour runs on it |
| `long` | `value: 5`, `max: 8`, `label: "Parts of the long guide that you read so far"`, `text: "63% of the long guide"`, `template: "{percent}% of the long guide"` | A long label and a long value text, with `max` other than 100 |

- The fixture names are the names of the core contract, so a story has the same id in each library.
- `default` and `long` show a value between 0 and `max` when the behaviour runs: the filled part is `value` ÷ `max` of the track (K-9). With no script, they show 0.
- `empty` shows `value` 0: the track has no filled part (K-9).
- `full` shows `value` equal to `max`: the filled part fills the track (K-9).
- In a story, the behaviour replaces the value and the text of `default` and `long` on load. The story then shows the percent read of the story page.
- A test with no script reads the start values of a bar with a `template`. For `default`: `value="0"`, `max="100"`, the value text "0%" and `aria-valuetext="0%"`. For `long`: `value="0"`, `max="8"` and the value text "0% of the long guide".
- A test reads `aria-valuetext="0%"` on `empty` and `aria-valuetext="100%"` on `full`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the height of the bar | A: `space.1`, 3 px, the hairline step of L-1. B: `space.2`, 5 px, the size of the mark of K-3. C: `space.3`, 8 px of L-1 |
| Q-2 | No rule gives the colour of the track | A: `color.line` of L-4. It is decoration only, so the value text carries the value (DS-2). B: grey ink at 45% of the text colour, as a bar of context in K-9: `color.chart-context`. `color.subtle` is not an option: C-6 keeps it for the control edge and icons, and a ProgressBar is not a control |
| Q-3 | Is the filled part the one value that matters (K-9), and so the seal? P-2 and C-3 give one seal button for each view, and the seal marks the one value that matters | A: `color.seal`, the seal of C-3. B: `color.text`, ink, as the checked box of K-4 |
| Q-4 | Closed by L-5. L-5 keeps chart bars square, and a radius of 5 px is a pill at each height of Q-1, which L-5 rejects | The corners are square (L-5). No option is open |
| Q-5 | No rule gives the type role and the colour of the value text | A: Small of T-2, in `color.muted`. B: Label of T-2, uppercase, in `color.muted`. C: Small of T-2, in `color.text` |
| Q-6 | No rule gives the place of the value text and its gap to the bar | A: after the bar, on the same line, 8 px (`space.3`, 1 step in of a control, L-3). B: after the bar, 13 px (`space.4`, 1 step in of a large control, L-3). C: above the bar, 8 px (L-1: a label sits 8 px above). Q-8 now puts the label there, so C needs a place for both texts. With A or B, the bar gets shorter when the text gets longer. No rule gives a fixed width for the text |
| Q-7 | M-3 has no row for a change of the value. Does the filled part move? | A: no motion. The value changes at once. B: the fade of M-3, 150 ms, which reduced motion stops (M-5) |
| Q-8 | Closed. The label is for a screen reader only. A sighted user sees no name for the bar | Owner answer, 2026-12-22: option B. The label shows above the bar, 8 px (`space.3`, L-1, K-4), in the type role of Q-5. The bar takes its name from that visible text |
| Q-9 | The vocabulary has the state `loading`. The import source has no bar with no value | A: add it. With no `value`, the native element shows a bar with no value. A-2 says that a loop alone is not a state, so a prop gives the words. M-3 has no motion for it. Under reduced motion, the style stops the native animation of the bar with no value (M-5). B: no. `value` stays required |
| Q-10 | The behaviour `progress` rounds half up. The `percent` of the behaviour `charts` rounds half to even | A: keep half up, as the import source does. B: use the `percent` of `charts`, so each percent of the library rounds the same way |
| Q-11 | A bar with a `template` starts at 0 and takes its text from the template, so it does not use `value` and `text`. Both props are required in the import source | A: `value` and `text` become optional when `template` has a value. B: keep both required, and the spec says that a bar with a `template` does not use them |
| Q-12 | The bar takes its name from the visible label. No answer says how | A: a native `label` element with `for`, and the id of the bar from one helper of the core package, as for the caption of a [Figure](Figure.md). B: a native `label` element that holds the text and the `progress` element, so no id is needed. DS-1 puts a native element first, so both options use `label` |
| Q-13 | No rule gives the colour of the visible label | A: `color.muted`, the colour of labels (C-1, C-2). B: `color.text` (C-1, C-2) |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| track | anatomy | The full length of a ProgressBar, from 0 to its maximum |
| filled part | anatomy | The part of the track of a ProgressBar from 0 to its value |
| value text | anatomy | The text next to a ProgressBar that shows its value. A screen reader does not read it |
| label (changed definition) | anatomy | The visible text that names a control or a ProgressBar |
