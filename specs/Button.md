---
description: "The spec of the Button: a native button that never submits a form, with the variants plain and chip and an optional pressed state."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Button

Bottom line: a Button is a native button with a text label that runs one task on the page and never submits a form.

## Purpose

- A Button runs one task on the page when the user activates it. It is `type="button"`, so it never submits a form.
- The variant `plain` is a single button, for example the button of a CopyButton. The variant `chip` is one chip of a FilterBar.
- When `pressed` has a value, the Button is a toggle. It writes `aria-pressed="true"` or `aria-pressed="false"`.
- When `pressed` has no value, the Button writes no `aria-pressed` attribute. Then it is not a toggle.
- The Button holds no logic. A behaviour, for example `filters`, reads `data-value` and sets `aria-pressed` on each chip.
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
| `variant` | `plain` or `chip` | `plain` | The named look of the Button. SQ-4 maps it to the seal and quiet buttons of K-1 |
| `pressed` | `boolean` | No value | Sets `aria-pressed`. Use it only for a toggle |
| `value` | `string` | No value | Sets `data-value`, for a behaviour that reads the value |

- Each prop name is an approved term or a plain word. No prop has a new name.
- The import source has no prop for the disabled state, an icon or the large control. This spec adds none: see Q-3, Q-4 and Q-5.

## States

| State | When it applies | Look and rule |
|---|---|---|
| hover | The pointer is on the Button | Seal button: 106% brightness. Quiet button: ink at 11% (K-2). The fill fades in 150 ms (K-2, M-3) |
| focus-visible | The Button has the keyboard focus | A 2 px ring in the focus colour, 2 px outside the edge. The layout does not move (K-2, L-4) |
| pressed | `pressed` is `true`: the user has turned on the toggle | No rule gives this look: see SQ-5 |
| disabled | Only if the owner adds the prop: see Q-3 | 40% opacity, no pointer (K-2) |

- K-2 also gives a look while the user holds the Button down. Seal button: 94% brightness. Quiet button: ink at 15%.
- The vocabulary has no term for that state, and `pressed` means "turned on". See "Proposed terms".
- A Button never gets smaller when the user holds it down (K-2). Do not use a scale transform.

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `size.control.medium` | `--ui-size-control-medium` | 34 px | L-3, K-1 | The height, with the border |
| `space.4` | `--ui-space-4` | 13 px | L-1, L-3, K-1 | P: the space from the side edge to the label |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The border. The CSS inline padding is `calc(var(--ui-space-4) - var(--ui-border-width))`: 12 px |
| `radius.control` | `--ui-radius-control` | 8 px, continuous corner | L-5, K-1 | The corner |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The label |
| `type.button` | `--ui-type-button-*` | 16 px, line height 26 px, weight 450, letter spacing 0 | T-2, K-1 | The label, centred, with greyscale smoothing |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |
| `motion.hover` | `--ui-motion-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3, K-2 | The fade of each change of state |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The label of a quiet button |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground. Light `#E5E4E0` on the page, `#DCDBD8` on the surface. Dark `#272727` on the page, `#2E2E2E` on the card | K-1, C-5 | The fill of a quiet button |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% | K-2 | The quiet button on hover |
| `color.fill.quiet-pressed` | `--ui-color-fill-quiet-pressed` | Ink at 15% | K-2 | The quiet button while the user holds it down |
| `color.accent` | `--ui-color-accent` | Light `#BD4D00`, dark `#D96629` | C-1, C-2, C-3 | The fill of the seal button, if SQ-4 gives one |
| `color.on-accent` | `--ui-color-on-accent` | Light `#FFFFFF`, dark `#0D0D0D` | C-1, C-2 | The label of the seal button |
| No path | None | 106% and 94% brightness | K-2 | The seal button on hover and while held down: see Q-6 |
| `color.control` | `--ui-color-control` | Light `#868583`, dark `#6D6D6D` | L-4 | The edge of a chip, only if Q-1 gives option B |
| `color.strong` | `--ui-color-strong` | Light `#0D0D0D`, dark `#F5F5F5` | L-4 | The edge of a pressed chip, only if SQ-5 gives option A |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon, only if Q-5 gives option A |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | Icon to label, only if Q-5 gives option A |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | M-1, C-1, C-2 | The icon of a quiet button, only if Q-5 gives option A |
| `size.control.large` | `--ui-size-control-large` | 55 px | L-3, K-1 | The large control, only if Q-4 gives option A. P is `space.5` (21 px), the corner is `radius.card` (13 px) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `<button type="button">`. No ARIA role. `aria-pressed` only for a toggle. Tab, Enter and Space come from the native element. The label is the accessible name. The pressed look must not use colour as its only sign (SQ-5) |
| DS-2 | Test these pairs in each mode: text on the quiet fill (C-5: 15.28, 14.04, 13.70 and 12.46 to 1), the label on the seal (4.97 and 5.44 to 1), the focus ring on the page and the surface (4.52, 4.17, 5.02 and 4.62 to 1). C-5 has no row for text on ink at 11% and 15%, or for the seal at 106% and 94%. The test must compute them. The light seal at 106% with a white label can be near 4.5 to 1 |
| DS-3 | The style uses only the variables of the section "Tokens". The brightness of K-2 has no token path yet: see Q-6 |
| DS-4 | The spec uses the terms Button, `plain`, `chip`, `pressed`, label, focus ring, CopyButton, FilterBar and `filters`. One term is missing: see "Proposed terms" |
| DS-5 | On `:focus-visible`, a 2 px outline in `color.focus` with an offset of 2 px (L-4, K-2). Do not remove the outline with no ring in its place |
| DS-6 | The target size is 34 px high (L-3). The width is the label plus 13 px on each side. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | Reduced motion stops the 150 ms fade of the fill (M-5). The Button has no other motion, because it never shrinks (K-2) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `label: "Copy"` | The default variant `plain`, with no `aria-pressed` |
| `plain` | `label: "Copy"`, `variant: "plain"` | The variant `plain` |
| `chip` | `label: "Fail"`, `variant: "chip"`, `pressed: false`, `value: "fail"` | A toggle that is not pressed: `aria-pressed="false"` |
| `chipPressed` | `label: "Pass"`, `variant: "chip"`, `pressed: true`, `value: "pass"` | A toggle that is pressed: `aria-pressed="true"` |
| `long` | `label: "Copy each line of the full result into a new note"` | A long label: see Q-7 |

- The import source calls the fixture `chipPressed` by another name. This spec renames it with the term `pressed`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-4 | How do `plain` and `chip` map to the seal and quiet buttons of K-1? | See [README.md](README.md#questions-to-the-owner) |
| SQ-5 | What is the look of a chip in the state `pressed`? | See [README.md](README.md#questions-to-the-owner) |
| Q-1 | No rule gives the edge and the fill of a chip | A: the quiet fill and a transparent border, as the quiet button of K-1 and L-4. B: no fill and a 1 px edge in `color.control`, as the outline button of L-4. K-2 then gives no hover look for it |
| Q-2 | No rule gives the size of a chip. The drift check of L-5 fails on a pill corner | A: the control of L-3: 34 px high, P 13 px, corner 8 px, `type.button`. B: the small control of L-3: 21 px high, P 8 px, corner 5 px (L-5), `type.small`. Then the target is under 24 px, and DS-6 needs the spacing exception of WCAG 2.5.8 |
| Q-3 | K-2 gives a disabled look. The import source has no disabled prop | A: add the prop `disabled` (`boolean`, default `false`) with the native attribute. B: no prop. A page leaves out a Button that the user cannot use |
| Q-4 | K-1 gives a large control. The import source has no prop for it | A: add a prop for the control and the large control: 55 px, P 21 px, gap 13 px, corner 13 px. The vocabulary needs a term for the prop first. B: no large control in the Button |
| Q-5 | M-1 gives an icon of 16 px, 8 px from the label. The import source has no icon slot | A: add an icon slot. The icon of a quiet button is muted (M-1). An icon alone needs a text label for a screen reader. B: no icon, text label only |
| Q-6 | K-2 gives 106% and 94% brightness for the seal button. No token path holds them | A: the token package adds 2 paths for the 2 ratios. B: the style writes the 2 ratios in `filter`, as an exception to DS-3 |
| Q-7 | K-1 gives a height of 34 px. No rule says what a long label does | A: the label stays on one line and the Button gets wider. The container wraps the buttons. B: the label wraps, and 34 px is the least height |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| held | state | A control that the pointer or a key holds down now. The look stops when the user lets go. Do not use: active (for a hold), pressed (for a hold). If approved, `color.fill.quiet-pressed` becomes `color.fill.quiet-held` |
