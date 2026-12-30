---
description: "The spec of the ProgressBar: a native progress bar with a visible label above it and a value text, in a plain or a dotted look, which can follow the scroll of the page."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# ProgressBar

Bottom line: a ProgressBar is a native progress bar that shows how far a task or the reader went, with a value text next to it.

## Purpose

- The user sees how much of a task or of a page is done. The length of the filled part and the value text both show the value.
- A page uses it for the reading progress of a long page, or for the steps of a long task.
- The ProgressBar writes one native `progress` element with `value` and `max`.
- The ProgressBar has 2 looks, from the prop `variant`. `plain` is a solid bar. `dotted` is a bar with a grid of dots. Each other rule of this spec holds for both looks.
- The prop `detail` adds one line of text under the bar, for example "Part 2 of 9". It is optional in both looks.
- The prop `label` shows as visible text above the bar, 8 px (`space.3`) over it. The bar takes its name from that text (Q-8). Q-12 gives how.
- The component keeps `value` between 0 and `max` before it writes the element. For example, a value of 140 with `max` 100 writes 100. One function of the core package does this. See the bullets under "Props".
- The value text shows the prop `text`. It has `aria-hidden="true"`, so a screen reader does not read it 2 times.
- The ProgressBar sets `aria-valuetext` on the `progress` element from the prop `text`. Then a screen reader hears the value text, for example "3 of 9", and not only a percent.
- With `indeterminate`, the bar has no value, because nobody knows the end of the work (Q-22). The `progress` element has no `value`, and the `text` says what goes on. When the end is known, the page takes `indeterminate` away and gives a `value`.
- With `stopLabel`, a quiet button is after the value text (Q-23). A press sends the event `stop`. The page stops the work and changes the bar. When the page then takes the bar or only its button away, it moves the focus to the result. If not, the user of a keyboard starts again at the top of the page (WCAG 2.4.3).
- With no `template`, the bar keeps its value. No behaviour changes it.
- With a `template`, the behaviour `progress` makes the bar follow the scroll of the page.
- A bar with a `template` starts at 0 until the behaviour runs. The component writes `value="0"`. It puts 0 in place of `{percent}` in the template and writes the result to the value text and to `aria-valuetext`. So a page with no script shows 0, not a fixed value. See Q-11.
- The behaviour `progress` calculates the percent read: 100 × the scroll position ÷ (the page height − the view height). It rounds to a whole number and keeps it at 100 or less.
- If the page does not scroll, the percent read is 100.
- The behaviour sets the value of the bar to percent × `max` ÷ 100. It puts the percent in place of `{percent}` in the template and writes the result to the value text and to `aria-valuetext`.
- The behaviour changes only the first `{percent}` of the template.
- The behaviour `progress` never changes the `detail`.
- With a `detailTemplate`, the `detail` names the part in view while the page scrolls. The behaviour `scrollspy` puts the number of the part in place of `{part}` and the count of the Parts in place of `{total}`. It is the same behaviour that marks the current part of a PartNav, so the 2 name the same part, also after a jump and at the end of the page ([Toc](Toc.md)). Before the first Part and after the last Part, the PartNav marks no part. With no `detailStart`, the `detail` then names the first or the last part. It also writes the `id` of the part in view into the page address, as the [PartNav](PartNav.md) does, also on a page with no PartNav.
- With a `detailStart`, the `detail` has this text while the page is before the first Part, for example "Start" on a landing area. So the text and the PartNav agree that no part is in view (Q-21). After the last Part, the `detail` still names the last part. This also holds with `indeterminate`, because the `detail` follows the page and not the bar.
- The `detail` is the text before the script runs. It stays when the page has no Part. A `detailTemplate` with no `detail` shows no text before the script runs.
- With no `detailTemplate`, the `detail` keeps the text that the page wrote, and the page changes it.
- The filled part of a bar with a `template` grows with the scroll, with no transition (Q-7, Q-20).
- The behaviour runs on load, on a change of the window size, and once for each animation frame of scroll. Each ProgressBar with a template on the page shows the same percent.
- The ProgressBar writes no `style` attribute and no inline event handler. The behaviour sets the `value` property of the element.
- The ProgressBar holds no fixed text. The label, the value text and the template come from props.
- For a long task, the page gives a step count in `text`, for example "3 of 9". The button of `stopLabel` cancels the task ([interaction and motion](../docs/design/principles/interaction-and-motion.md)).
- The ProgressBar is not an agent part. It does not show the agent state `working`. An agent shows its state in words (P-6, A-2).
- Keyboard: the bar is not a control, so the Tab key passes over it. The button of `stopLabel` is a native `button`: Tab moves to it, and Enter or Space presses it. A held key presses it 1 time.
- Screen reader: it reads the label as the name, the role "progress bar" and the value text of `aria-valuetext`. It does not read each step of the scroll, because the element is not a live region.
- Screen reader, `detail`: it is a plain `p` after the value text, in the reading order, so a screen reader reads it 1 time. It is not a live region, so a screen reader does not read each new part while the page scrolls. The `progress` element has no `aria-describedby` to it, because then a screen reader reads it 2 times. The source text stays as the page wrote it. The capitals come from the style.

## Anatomy

| Part | Definition |
|---|---|
| label | The visible text above the bar, from the prop `label`. It gives the name of the bar. See [Proposed terms](#proposed-terms) |
| bar | The native `progress` element. It holds the track and the filled part. Its name comes from the label |
| track | The full length of the bar, from 0 to `max` |
| filled part | The part of the track from 0 to the value |
| value text | A `span` element with `aria-hidden="true"`, placed after the `progress` element. Its text comes from the prop `text` or the template. A screen reader hears the same text from `aria-valuetext`. See [Proposed terms](#proposed-terms) |
| detail | A `p` element under the bar, from the prop `detail`. With no `detail`, the component writes no element. With a `detailTemplate`, it has `data-ui-counter`, and `data-text` with the template. With a `detailStart`, it also has `data-start` |
| stop | A quiet native `button` after the value text. Only with `stopLabel`, and `hidden` until the script runs. `aria-describedby` names the label, so a screen reader reads which task it stops |

- The ProgressBar has no slot. Each text comes from a prop.
- The bar takes the width of its container that the value text does not use.
- The label sits above the bar, 8 px (`space.3`) over it (Q-8). A long word breaks inside the box (`overflow-wrap: anywhere`), so the page reflows at 320 CSS px (WCAG 1.4.10).
- The root has `data-variant` with the look, also for `plain`.
- The `detail` takes the full width under the row of the bar, 8 px (`space.3`) under that row. A long text wraps.
- The style sets the look of the track and the filled part on the parts of the native element: `::-webkit-progress-bar`, `::-webkit-progress-value` and `::-moz-progress-bar`.
- The `progress` element alone paints the track. `::-webkit-progress-bar` is transparent, because with 2 layers of `color.chart-context` the filled part has less than 3:1 on the track (DS-2).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `value` | `number` | No value | The value. A bar needs it, unless it has `indeterminate`. The component keeps it between 0 and `max`. With a `template`, the bar starts at 0 and does not use `value` (Q-11) |
| `label` | `string`, required | None | The visible text above the bar. It is also the accessible name of the bar |
| `text` | `string`, required | None | The value text, for example a percent or a step count. It also sets `aria-valuetext`. With a `template`, the template gives the text and the bar does not use `text` (Q-11) |
| `max` | `number` | `100` | The value of the full bar |
| `indeterminate` | `boolean` | `false` | The end of the work is not known. The bar then does not use `value`. Core refuses it with a `template` (Q-22) |
| `stopLabel` | `string` | No value | The text of a button that stops the work, such as "Cancel" (Q-23) |
| `template` | `string` | No value | The value text while the page scrolls. `{percent}` becomes the percent read. With it, the bar follows the scroll |
| `detail` | `string` | No value | The text under the bar |
| `detailTemplate` | `string` | No value | The `detail` while the page scrolls. `{part}` becomes the number of the part in view, and `{total}` the count of the Parts. It needs a `detail` |
| `detailStart` | `string` | No value | The `detail` while the page is before the first Part. It needs a `detailTemplate` |
| `variant` | `plain`, `dotted` | `plain` | The look of the bar |

| Event | Payload | When |
|---|---|---|
| `stop` | None | The user presses the button of `stopLabel` |

- The event is a Document Object Model (DOM) `CustomEvent` that bubbles. See [Events](README.md#events).
- One function of the core package keeps the value between 0 and `max`. The Astro, Svelte and React libraries and the behaviour `progress` call the same function. It gives these results:

| Input | Result |
|---|---|
| `max` is 0 or below 0 | The build fails with an error that names the prop `max` |
| `value` is `NaN` or has no value, and the bar has no `indeterminate` | The build fails with an error that names the prop `value` |
| `value` is below 0 | The component writes 0 |
| `value` is above `max` | The component writes `max` |
| `value` is from 0 to `max` | The component writes `value` with no change |

- No prop is renamed. Each name is a term of the vocabulary or a plain word.
- The vocabulary defines `label` as the visible text of a control. Here the label is visible, but the ProgressBar is not a control. See [Proposed terms](#proposed-terms).
- The prop `text` is not the token role `text`, which is a colour. The spec calls the part "value text". See [Proposed terms](#proposed-terms).

## States

| State | When it applies | Look and rule |
|---|---|---|
| indeterminate | The bar has `indeterminate` | A broken line: 8 px of ink, then 16 px of the track. It moves 1 time to the end side in 2 s, as the working text, and then stands still (Q-22, M-3). With reduced motion and in forced colours it stands still from the start (M-5). In the look `dotted`, the track shows no dots |

- The bar has no `hover`, `focus-visible`, `pressed` or `disabled` state. It is not a control. The button of `stopLabel` has the states of a quiet [Button](Button.md).
- A value between 0 and `max` and a full bar are not states of the vocabulary. The section "Fixtures" gives them.
- The state `loading` is not the agent state `working`. A component that waits for data is `loading`.

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.sans` | `--ui-font-sans` | Geist, with tabular figures | T-1 | The value text. Tabular figures keep the width of each digit the same while the value changes |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The value text and the label (Q-5) |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The label (Q-13) and the `detail` (K-12) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The value text (Q-14) and the filled part (Q-3) |
| `color.chart-context` | `--ui-color-chart-context` | Grey ink: 45% of the text colour | K-9 | The track (Q-2) |
| `space.2` | `--ui-space-2` | 5 px | L-1, K-3 | The height of the bar (Q-1) |
| `space.3` | `--ui-space-3` | 8 px | L-1, L-3 | The gap from the bar to the value text (Q-6) |
| `duration.working`, `easing.working` | `--ui-duration-working`, `--ui-easing-working` | 2 s, linear | M-3 | The move of the broken line |
| `space.8` | `--ui-space-8` | 89 px | L-1 | The least width of the bar. A long value text wraps next to it |
| `space.3` | `--ui-space-3` | 8 px | L-1, K-4 | The gap from the label to the bar (Q-8) |
| None | None | Square, no radius | L-5, K-9 | The corners of the track and the filled part. Q-4 is closed |

- The bar has no border. L-4 gives a border to each control, and the ProgressBar is not a control.
- The corners are square (L-5). A radius of 5 px on a bar of 5 px (Q-1) is a pill, and L-5 rejects a pill radius.
- The track does not use `color.subtle`. C-6 keeps the subtle grey for the control edge and icons, and the ProgressBar is not a control.

### The look `dotted`

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink, as in the look `plain` | C-1, C-2, K-12 | The fill of the filled part |
| `color.page` | `--ui-color-page` | The page colour | C-1, C-2, K-12 | The dots in the filled part |
| `color.track` | `--ui-color-track` | Light `#B6B6B3`, dark `#535353`, print `#929292`: 27% ink, in print 45% | C-1, C-2, C-8, K-12 | The dots of the track |
| `space.3` | `--ui-space-3` | 8 px | L-1 | The height of the bar, and the size from which the grid comes |
| `type.label.*` | `--ui-type-label-*` | 13 px, weight 500, letter spacing 0.08em, capitals | T-2, Q-17 | The `detail`, in both looks |

- The bar is 8 px high. The grid comes from that height: a dot is ÷ 4 (2 × 2 px), the period is ÷ 2 (4 px) in both directions, and the first dot starts ÷ 8 (1 px) from the start and from the top. So the bar has 2 rows of dots.
- The track has no fill. The ground shows between its dots.
- The filled part is solid, with dots in the same grid. Its end follows the value and can cut a dot. It does not go to the next dot.
- The width of the bar is a multiple of the period, so the track has whole dots only. The bar can be up to 4 px narrower than its place.
- The top of the bar is 8 px under the label, on a whole pixel. The bar is not centred on the line of the value text, because then it starts on a half pixel and the dots are soft.
- `color.track` is opaque. A browser changes some dots of a gradient with alpha by 1 level.
- The dots are one gradient for each row, not a tile that repeats. WebKit draws a small tile soft on a screen with 2 pixels for each CSS pixel.
- With forced colours, `dotted` has the solid bar of `plain` in the system colours, 8 px high.
- In print, the filled part is ink with white dots.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `progress` element, with no ARIA role. The visible label above the bar gives its name (Q-8, Q-12). The native element gives the role and the value. `aria-valuetext` gives the value text from `text`, because no native attribute gives it. The value text `span` has `aria-hidden="true"`, so a screen reader does not read it 2 times. The element is not a live region, so a screen reader does not hear each step of the scroll. The value text shows the value in figures, so colour is never the only sign. The import source has no bar with no value. The ProgressBar always writes `value`, so it never shows a bar with no value (Q-9). A sighted user sees the same name as a screen reader user |
| DS-2 | The filled part and the track are marks. They need 3:1 in each mode. The filled part needs 3:1 on the track. The track needs 3:1 on the ground only if its end carries the value. `color.seal` on `color.page` 4.52 and 5.02 to 1, on `color.surface` 4.17 and 4.62 to 1 (C-5). `color.text` on `color.page` 17.66 and 16.44 to 1 (C-5). `color.line` on `color.page` 1.35 and 1.42 to 1: decoration only (L-4). C-5 has no row for `color.text` on `color.chart-context`. On the screen in Chromium, the filled part has 2.52:1 on the track in light mode and 1.97:1 in dark mode, so it does not meet 3:1 (Q-15). In print it meets 3:1. The value text needs 4.5:1, because 13 px is not large text. The value text is `color.text` (Q-14): on `color.page` 17.66 and 16.44 to 1, on `color.surface` 16.29 and 15.12 to 1 (C-5). In the look `dotted`, the filled part has the same ink. It has 9.56:1 on the dots of the track in light mode and 7.06:1 in dark mode. The dots of the track have 1.85:1 on the light page and 2.33:1 on the dark page, under 3:1. The value does not depend on them: the filled part is solid and the track is not, and the value text gives the number (Q-18) |
| DS-3 | The style uses only the variables of the section "Tokens". The track of `plain` uses `color.chart-context` (K-9, Q-2), and the track of `dotted` uses `color.track` (K-12) |
| DS-4 | The spec uses the terms ProgressBar, `progress`, `loading`, `working`, label, fixture, Button and `text`. The term value text is a proposal. See [Proposed terms](#proposed-terms) |
| DS-5 | Not a control. The native `progress` element is not in the tab order, so it has no focus ring |
| DS-6 | Not a control. The ProgressBar has no target size |
| DS-7 | The import source has no transition. The behaviour sets the value once for each frame of scroll. That change follows the scroll of the user, so it is not an animation. The value changes at once, with no transition (Q-7). The ProgressBar has no bar with no value, so it has no native animation (Q-9) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `value: 30`, `label: "Read so far"`, `text: "30%"`, `template: "{percent}%"` | A bar that follows the scroll of the page |
| `empty` | `value: 0`, `label: "Read so far"`, `text: "0%"` | An empty bar with no template. No behaviour runs on it |
| `full` | `value: 100`, `label: "Read so far"`, `text: "100%"` | A full bar with no template. No behaviour runs on it |
| `long` | `value: 5`, `max: 8`, `label: "Parts of the long guide that you read so far"`, `text: "63% of the long guide"`, `template: "{percent}% of the long guide"` | A long label and a long value text, with `max` other than 100 |
| `plain` | `value: 2`, `max: 9`, `label: "Parts that are done"`, `text: "22%"`, `detail: "Part 2 of 9"`, `variant: "plain"` | A text under a `plain` bar |
| `indeterminate` | `indeterminate: true`, `label: "Order list of the stores"`, `text: "Reading"` | Work with no known end |
| `stopLabel` | `value: 3`, `max: 9`, `label: "Stores in the report"`, `text: "3 of 9"`, `stopLabel: "Cancel"` | A button that stops the work |
| `dottedIndeterminate` | As `indeterminate`, with `stopLabel: "Cancel"` and `variant: "dotted"` | Both in the look `dotted` |
| `dotted` | `value: 11`, `label: "Read so far"`, `text: "11%"`, `detail: "Part 2 of 9"`, `variant: "dotted"` | The look `dotted`, with a value that ends in a dot |
| `dottedEmpty` | `value: 0`, `label: "Read so far"`, `text: "0%"`, `variant: "dotted"` | The dots of the track only |
| `dottedFull` | `value: 100`, `label: "Read so far"`, `text: "100%"`, `variant: "dotted"` | A filled part over the full track |
| `dottedStart` | `value: 0`, `label: "Read so far"`, `text: "0%"`, `template: "{percent}%"`, `detail: "Start"`, `detailTemplate: "Part {part} of {total}"`, `detailStart: "Start"`, `variant: "dotted"` | A bar on a page with a landing area before part 1 |
| `dottedLong` | As `long`, with `detail: "Part 1 of the long guide, which has 9 parts"`, `detailTemplate: "Part {part} of the long guide, which has {total} parts"` and `variant: "dotted"` | A `dotted` bar that follows the scroll, with a long `detail` that names the part in view |

- The fixture names are the names of the core contract, so a story has the same id in each library.
- `default` and `long` show a value between 0 and `max` when the behaviour runs: the filled part is `value` ÷ `max` of the track (K-9). With no script, they show 0.
- `empty` shows `value` 0: the track has no filled part (K-9).
- `full` shows `value` equal to `max`: the filled part fills the track (K-9).
- In a story, the behaviour replaces the value and the text of `default` and `long` on load. The story then shows the percent read of the story page.
- A test with no script reads the start values of a bar with a `template`. For `default`: `value="0"`, `max="100"`, the value text "0%" and `aria-valuetext="0%"`. For `long`: `value="0"`, `max="8"` and the value text "0% of the long guide".
- The story `LongText` shows a value text of 50 letters at 320 px: the bar is 89 px wide and the text wraps next to it.
- A test reads `aria-valuetext="0%"` on `empty` and `aria-valuetext="100%"` on `full`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gives the height of the bar | Owner answer, 2026-12-22: option B. The bar is 5 px high, `space.2`, the size of the mark of K-3 |
| Q-2 | Closed. No rule gives the colour of the track | Owner answer, 2026-12-22: option B, the recommendation after the design review. The track is grey ink at 45% of the text colour, `color.chart-context` (K-9). Option A fails in print (C-8) |
| Q-3 | Closed. Is the filled part the one value that matters (K-9), and so the seal? P-2 and C-3 give one seal button for each page, and the seal marks the one value that matters | Owner answer, 2026-12-22: option B. The filled part is ink, `color.text`. A reading bar on each page would use the one seal of the page (P-2, C-3) |
| Q-4 | Closed by L-5. L-5 keeps chart bars square, and a radius of 5 px is a pill at each height of Q-1, which L-5 rejects | The corners are square (L-5). No option is open |
| Q-5 | Closed. No rule gives the type role and the colour of the value text | Owner answer, 2026-12-22: the value text is Small of T-2 (`type.small.*`): 13 px, weight 400, no letter spacing, with no change of case. The colour of the value text is `color.text` (Q-14) |
| Q-6 | Closed. No rule gives the place of the value text and its gap to the bar | Owner answer, 2026-12-22: option A. The value text is after the bar, on the same line, 8 px (`space.3`) |
| Q-7 | Closed. M-3 has no row for a change of the value. Does the filled part move? | Owner answer, 2026-12-22: option A. No motion. The value changes at once |
| Q-8 | Closed. The label is for a screen reader only. A sighted user sees no name for the bar | Owner answer, 2026-12-22: option B. The label shows above the bar, 8 px (`space.3`, L-1, K-4), in the type role of Q-5. The bar takes its name from that visible text |
| Q-9 | Closed. The vocabulary has the state `loading`. The import source has no bar with no value | Owner answer, 2026-12-22: option B. No bar with no value. `value` stays required. The owner asked for such a bar on 2026-12-29, so Q-22 replaces it |
| Q-10 | Closed. The behaviour `progress` rounds half up. The `percent` of the behaviour `charts` rounds half to even | Owner answer, 2026-12-22: option A. The behaviour `progress` keeps half up |
| Q-11 | Closed. A bar with a `template` starts at 0 and takes its text from the template, so it does not use `value` and `text`. Both props are required in the import source | Owner answer, 2026-12-22: option B. `value` and `text` stay required. A bar with a `template` does not use them |
| Q-12 | Closed. The bar takes its name from the visible label. No answer says how | Owner answer, 2026-12-22: option A. A native `label` element with `for`, and the id of the bar from `partId` of the core package |
| Q-13 | Closed. No rule gives the colour of the visible label | Owner answer, 2026-12-22: option A. The label is `color.muted` (C-1, C-2) |
| Q-14 | Closed. Q-5 gives the value text the Small role. No answer gives its colour | Owner answer, 2026-12-22: option B. The value text is `color.text`, because the value is the content |
| Q-15 | Open. In Chromium, the filled part has 2.52:1 on the track in light mode and 1.97:1 in dark mode. DS-2 needs 3:1. The `progress` element and its part `::-webkit-progress-bar` each paint `color.chart-context`, which has alpha, so the 2 layers add up and the track is darker than the token | A, the recommendation: paint the track 1 time, and measure the contrast again. B: a lighter ink for the track. C: keep the look, because the value text shows the same value |
| Q-16 | Closed. C-3 allows one colour, the seal. Which colour has the filled part of `dotted`? | Owner answer, 2026-12-22: the colour is free. So the filled part is ink, `color.text`, as in `plain` (Q-3), and it needs no new colour |
| Q-17 | Closed. The style of the `detail` | Owner answer, 2026-12-22: option L. The `detail` has the Label role of T-2 |
| Q-18 | Closed. The dots of the track have less than 3:1 on the page | Owner answer, 2026-12-22: option T1. The dots are 27% of the text colour |
| Q-19 | Closed. Does the label show above a `dotted` bar? | Owner answer, 2026-12-22: option V. The label shows above the bar, because it gives the context |
| Q-20 | Closed. Q-7 gives no motion. How do the pixels of `dotted` move? | Owner answer, 2026-12-22: as in a bar that the owner showed. The filled part grows with the scroll of the page, with no transition, and the `detail` names the part in view (K-12) |
| Q-21 | To confirm. On a landing area, the `detail` named part 1 while the PartNav marked no part | Built, to confirm: the prop `detailStart` gives the text. With no `detailStart`, nothing changes |
| Q-22 | How does a bar with no known end look? | Open. Option A, built until the owner answers: a broken line that moves 1 time in 2 s, as the working text of M-3, and then stands still. Option B: a line that moves until the work ends. Option B needs a control that stops it (WCAG 2.2.2) |
| Q-23 | Where is the button that stops the work, and what is its name? | Open. Option A, built: a quiet button after the value text, with the prop `stopLabel` and the event `stop` of the [Composer](Composer.md). Option B: a button under the bar |

- The id of the bar comes from `partId` of the core package. The function that keeps the value in range is `progress.clampValue`. The behaviour `progress` puts the template text in `aria-valuetext` too.
- The line colour fails in print: there it is ink, so the filled part has 1:1 on the track (C-8). With `color.chart-context`, the filled part has 3:1 or more on the track in print. On the screen it has less (Q-15).
- The bar of `plain` is centred on the line of the value text (21 px). So the bar is 8 px under the label with no row gap.
- The core function `progressBarProblems` refuses an empty label, an empty value text, a bad `max`, a `value` of `NaN` and a `detailStart` with no `detailTemplate`. The build fails with the problem.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| value text | anatomy | The text next to a ProgressBar that shows its value. A screen reader does not read it |
| label (changed definition) | anatomy | The visible text that names a control or a ProgressBar |
