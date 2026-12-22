---
description: "The spec of the Button: a native button that never submits a form, with the variants plain and chip, a separate prop for the seal look and an optional pressed state."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Button

Bottom line: a Button is a native button with a text label that runs one task on the page and never submits a form.

## Purpose

- A Button runs one task on the page when the user activates it. It is `type="button"`, so it never submits a form.
- The variant `plain` is a single button, for example the button of a CopyButton. The variant `chip` is one chip of a FilterBar.
- A separate prop turns on the seal look (K-1). One seal button for each view does the most important action. Every other Button is quiet (K-1). The name of the prop is [Q-8](#questions-to-the-owner).
- When `pressed` has a value, the Button is a toggle. It writes `aria-pressed="true"` or `aria-pressed="false"`.
- When `pressed` has no value, the Button writes no `aria-pressed` attribute. Then it is not a toggle.
- A chip that is turned on has an ink fill, as the checked box of K-4 (K-1). No rule gives the turned-on look of a `plain` toggle: see Q-12.
- The Button holds no logic. A behaviour, for example `filters`, reads `data-value` and sets `aria-pressed` on each chip.
- Each library writes only the first value of `aria-pressed`. After the first render, the behaviour owns it, and a library does not write it again from its own state.
- The style selects the turned-on look with `[aria-pressed="true"]`, not with a class or a `data-` attribute.
- The Button writes `data-variant` with its variant. It writes no style attribute and no inline handler.
- Keyboard: Tab moves the focus to the Button. Enter and Space activate it. The native element gives these keys.
- Screen reader: it reads the label as the name, and the role "button". For a toggle, it also reads "pressed" or "not pressed".

## Anatomy

| Part | Definition |
|---|---|
| label | The visible text of the Button, from the prop `label`. It is also the accessible name |
| focus ring | The 2 px ring on `:focus-visible`, 2 px outside the edge (L-4, K-2) |

- The Button has no slot. The import source gives no icon slot: see Q-5.
- The box of the Button has a fill and a 1 px border inside its size. A filled Button has a transparent border (L-4).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible text of the Button |
| `variant` | `plain` or `chip` | `plain` | The named look of the Button. Both variants stay as they are (K-1) |
| Name: [Q-8](#questions-to-the-owner) | `boolean` | `false` | Turns on the seal look of K-1. With `false`, a `plain` Button is a quiet button (K-1). The look of a `chip` is Q-1. Whether a `chip` can take the seal look is Q-13 |
| `pressed` | `boolean` | No value | Sets `aria-pressed`. Use it only for a toggle |
| `value` | `string` | No value | Sets `data-value`, for a behaviour that reads the value |
| `disabled` | `boolean` | No value | Sets the native `disabled` attribute. See Q-3 |

- `label`, `variant`, `pressed` and `value` keep their import source names. Each is an approved term or a plain word.
- The import source has no prop for the seal look. K-1 adds it, and Q-8 asks for its name.
- The core contract adds the prop `disabled`. The import source has no prop for it. The row stays open until the owner answers Q-3.
- The import source has no prop for an icon or the large control. This spec adds none: see Q-4 and Q-5.

## States

| State | When it applies | Look and rule |
|---|---|---|
| hover | The pointer is on the Button | Seal button: 106% brightness. Quiet button: ink at 11% (K-2). The fill fades in 150 ms (K-2, M-3) |
| focus-visible | The Button has the keyboard focus | A 2 px ring in the focus colour, 2 px outside the edge. The layout does not move (K-2, L-4) |
| pressed | `pressed` is `true`: the user has turned on the toggle | A `chip`: an ink fill, as the checked box of K-4 (K-1). The colour of the label on the ink fill is Q-9. A `plain` toggle: no rule, see Q-12 |
| disabled | `disabled` is `true`. Q-3 is open | 40% opacity, no pointer (K-2) |

- K-2 also gives a look while the user holds the Button down. Seal button: 94% brightness. Quiet button: ink at 15%.
- The vocabulary has no term for that state, and `pressed` means "turned on". See "Proposed terms".
- A Button never gets smaller when the user holds it down (K-2). Do not use a scale transform.
- No rule gives the hover look of a chip that is turned on: see Q-10.

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `height.control` | `--ui-height-control` | 34 px | L-3, K-1 | The height, with the border |
| `space.4` | `--ui-space-4` | 13 px | L-1, L-3, K-1 | P: the space from the side edge to the label |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The border. The CSS inline padding is `calc(var(--ui-space-4) - var(--ui-border-width))`: 12 px |
| `radius.control` | `--ui-radius-control` | 8 px, continuous corner | L-5, K-1 | The corner |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The label |
| `type.button` | `--ui-type-button-*` | 16 px, line height 26 px, weight 450, letter spacing 0 | T-2, K-1 | The label, centred, with greyscale smoothing |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3, K-2 | The fade of each change of state |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2, K-1, K-4 | The label of a quiet button, and the ink fill of a chip that is turned on |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground. Light `#E5E4E0` on the page, `#DCDBD8` on the surface. Dark `#272727` on the page, `#2E2E2E` on the surface | K-1, C-5 | The fill of a quiet button |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% | K-2 | The quiet button on hover |
| `color.fill.quiet-pressed` | `--ui-color-fill-quiet-pressed` | Ink at 15% | K-2 | The quiet button while the user holds it down |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | K-1, C-1, C-2, C-3 | The fill of the seal button |
| `color.on-seal` | `--ui-color-on-seal` | Light `#FFFFFF`, dark `#0D0D0D` | C-1, C-2 | The label of the seal button |
| No path | None | 106% and 94% brightness | K-2 | The seal button on hover and while held down: see Q-6 |
| No path: [Q-9](#questions-to-the-owner) | None | No rule | K-1, K-4 | The label on the ink fill of a chip that is turned on |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | L-4 | The edge of a chip, only if Q-1 gives option B |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon, only if Q-5 gives option A |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | Icon to label, only if Q-5 gives option A |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | M-1, C-1, C-2 | The icon of a quiet button, only if Q-5 gives option A |
| `height.large` | `--ui-height-large` | 55 px | L-3, K-1 | The large control, only if Q-4 gives option A. P is `space.5` (21 px), the corner is `radius.large` (13 px) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `<button type="button">`. No ARIA role. `aria-pressed` only for a toggle. Tab, Enter and Space come from the native element. The label is the accessible name. The pressed look of a `chip` is a change of lightness, not of hue. With option A of Q-1, the ink fill against the quiet fill is 15.28:1 light and 13.70:1 dark on the page (C-5). With option B, the ink fill against the page is 17.66:1 light and 16.44:1 dark (C-5). So colour is not its only sign, and `aria-pressed` gives the state to a screen reader. The pressed look of a `plain` toggle is Q-12. With `disabled`, the native `disabled` attribute removes the Button from the tab order. A screen reader reads it as unavailable |
| DS-2 | Test these pairs in each mode: `color.text` on `color.fill.quiet` (C-5: 15.28, 14.04, 13.70 and 12.46 to 1), the label on the seal (`color.on-seal` on `color.seal`: 4.97 and 5.44 to 1), `color.focus` on `color.page` and on `color.surface` (4.52, 4.17, 5.02 and 4.62 to 1). C-5 has no row for text on ink at 11% and 15%, for the seal at 106% and 94%, or for the label on the ink fill (Q-9). The test must compute them. Code computed the light seal at 106% (`#C85200`) with a white label at 4.50:1, at the limit of 4.5:1 |
| DS-3 | The style uses only the variables of the section "Tokens". The brightness of K-2 has no token path yet: see Q-6 |
| DS-4 | The spec uses the terms Button, `plain`, `chip`, `pressed`, label, focus ring, CopyButton, FilterBar and `filters`. 2 terms are missing: see "Proposed terms" |
| DS-5 | On `:focus-visible`, a 2 px outline in `color.focus` with an offset of 2 px (L-4, K-2). Do not remove the outline with no ring in its place |
| DS-6 | The target size is 34 px high (L-3). The width is the label plus 13 px on each side. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. A Button with the native `disabled` attribute keeps the same size, but the user cannot activate it |
| DS-7 | Reduced motion stops the 150 ms fade of the fill (M-5). The Button has no other motion, because it never shrinks (K-2) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `label: "Save"` | The default variant `plain`, a quiet button, with no `aria-pressed` |
| `plain` | `label: "Save"`, `variant: "plain"` | The variant `plain` |
| `chip` | `label: "North"`, `variant: "chip"`, `pressed: false`, `value: "north"` | A toggle that is not pressed: `aria-pressed="false"` |
| `pressed` | `label: "South"`, `variant: "chip"`, `pressed: true`, `value: "south"` | A toggle that is pressed: `aria-pressed="true"` and the ink fill |
| `disabled` | `label: "Save"`, `disabled: true` | The state `disabled`: see Q-3 |
| `long` | `label: "Save the full text of the note and go back to the list of notes"` | A long label: see Q-7 |

- The fixture names are the names of the core contract. The fixture `pressed` uses the term `pressed`.
- The import source has no fixture for the seal look. A fixture for it waits on the prop name of Q-8.
- The tests check the 3 values of `pressed` in each library: `default` writes no `aria-pressed`, `chip` writes `aria-pressed="false"` and `pressed` writes `aria-pressed="true"`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-4 | How do `plain` and `chip` map to the seal and quiet buttons of K-1? | Answered B, 2026-12-21: rule K-1. A separate prop turns on the seal look. `plain` and `chip` stay as they are. See [SQ-4](README.md#questions-to-the-owner) |
| SQ-5 | What is the look of a chip in the state `pressed`? | Answered B, 2026-12-21: rule K-1. A chip that is turned on has an ink fill, as the checked box of K-4. See [SQ-5](README.md#questions-to-the-owner) |
| Q-1 | No rule gives the edge and the fill of a chip | A: the quiet fill and a transparent border, as the quiet button of K-1 and L-4. B: no fill and a 1 px edge in `color.subtle`, as the outline button of L-4. K-2 then gives no hover look for it |
| Q-2 | No rule gives the size of a chip. The drift check of L-5 fails on a pill corner | A: the control of L-3: 34 px high, P 13 px, corner 8 px, `type.button`. B: the small control of L-3: 21 px high, P 8 px, corner 5 px (L-5), `type.small`. Then the target is under 24 px, and DS-6 needs the spacing exception of WCAG 2.5.8 |
| Q-3 | K-2 gives a disabled look. The core contract has the prop `disabled`. The import source has no disabled prop | A: keep the prop `disabled` of the core contract (`boolean`, optional, no default) with the native attribute. B: remove the prop `disabled`. A page leaves out a Button that the user cannot use |
| Q-4 | K-1 gives a large control. The import source has no prop for it | A: add a prop for the control and the large control: 55 px, P 21 px, gap 13 px, corner 13 px. The vocabulary needs a term for the prop first. B: no large control in the Button |
| Q-5 | M-1 gives an icon of 16 px, 8 px from the label. The import source has no icon slot | A: add an icon slot. The icon of a quiet button is muted (M-1). An icon alone needs a text label for a screen reader. B: no icon, text label only |
| Q-6 | K-2 gives 106% and 94% brightness for the seal button. No token path holds them | A: the token package adds 2 paths for the 2 ratios. B: the style writes the 2 ratios in `filter`, as an exception to DS-3 |
| Q-7 | K-1 gives a height of 34 px. No rule says what a long label does | A: the label stays on one line and the Button gets wider. The container wraps the buttons. B: the label wraps, and 34 px is the least height |
| Q-8 | K-1 gives a separate prop for the seal look. The vocabulary has no name for it | A: the prop `seal` (`boolean`), with a new vocabulary term. B: another name that the owner gives |
| Q-9 | K-1 gives an ink fill to a chip that is turned on. No rule gives the colour of the label on that fill | A: the page colour of C-1 and C-2 (`color.page`): 17.66:1 light and 16.44:1 dark, the pair of text on the page (C-5). B: the surface colour (`color.surface`): 16.29:1 light and 15.12:1 dark (C-5) |
| Q-10 | K-2 gives the hover look of the quiet button and of the seal button. No rule gives the hover look of a chip that is turned on | A: no change on hover, so the ink fill stays. B: a brightness change, as the seal button of K-2 |
| Q-11 | No rule says which look wins when the seal prop is on and `pressed` is `true` | A: a seal button is never a toggle, so the seal prop and `pressed` do not go together. B: the ink fill of K-1 wins while `pressed` is `true` |
| Q-12 | K-1 gives the ink fill to a chip that is turned on. `pressed` is also allowed on a `plain` Button, and no rule gives its turned-on look | A: the ink fill of K-1, as a chip. B: `pressed` only on a `chip` |
| Q-13 | K-1 gives the seal look to the most important action of a view. No rule says if a `chip` can take it | A: the seal prop only on a `plain` Button. B: a `chip` can also take it |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| held | state | A control that the pointer or a key holds down now. The look stops when the user lets go. Do not use: active (for a hold), pressed (for a hold). If approved, `color.fill.quiet-pressed` becomes `color.fill.quiet-held` |
| seal | prop | The prop of a Button that turns on the seal look of K-1. Only if Q-8 gives option A |
