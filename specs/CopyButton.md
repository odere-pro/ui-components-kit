---
description: "The spec of the CopyButton: a quiet button over a code block that copies the code and tells the result in its label."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# CopyButton

Bottom line: the CopyButton is a quiet button over the code block of its slot, and it copies the text of that code block.

## Purpose

- The user copies a command or a piece of code with one press.
- A page uses it around each code block that a user can copy, for example a command in a guide.
- The button copies the text of the first `pre` element of the slot. The behaviour `copy` removes the white space at the start and at the end.
- When the copy works, the label shows the text of `done`.
- When the browser has no copy API, or refuses the write, the label shows the text of `error`. That text tells the user to select the text and copy it with the keyboard.
- The label returns to the text of `label` 1500 ms after the result. The import source gives this delay as a parameter of the behaviour `copy`, not as a prop.
- A second press starts a second delay. The first delay still ends at its own time and resets the label.
- If the slot holds no `pre` element, the behaviour does not bind, and the button does nothing.
- Keyboard: Tab moves the focus to the button. Enter or Space copies the code. The focus stays on the button after the copy.
- Screen reader: the button name is its visible label. The label changes to the result text, so the name changes with it.
- Screen reader: the import source has no live region. The CopyButton adds a VisuallyHidden live region with `aria-live="polite"`, from WCAG 4.1.3 in [the accessibility principles](../docs/design/principles/accessibility.md).
- The live region gets the result text at the same time as the label. It clears when the label resets, so the reset is not announced.
- The button does not show in print. The code block shows.

## Anatomy

| Part | Definition |
|---|---|
| slot | The place for the code block. The CopyButton holds the slot, the button and the live region |
| code block | The `pre` element in the slot. The behaviour `copy` reads its text |
| button | A native `button` element with `type="button"`, over the code block. Its place is [Q-1](#questions-to-the-owner) |
| icon | The `copy` icon before the label. After a good copy, the `checkmark` icon (M-2). The icon has `aria-hidden="true"` |
| label | The visible text of the button: the text of `label`, `done` or `error` |
| live region | A VisuallyHidden element with `aria-live="polite"` that holds the result text |
| focus ring | The ring of the button on `:focus-visible` |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string` | None: required | The visible text of the button before a copy |
| `done` | `string` | None: required | The text of the label after a good copy |
| `error` | `string` | None: required | The text of the label when the copy fails. It tells the user what to do next (K-5) |

- `error` replaces the prop name of the import source. The vocabulary lists that name as a "Do not use" word for `error`.
- `done` and `error` are the 2 closed agent states of the vocabulary. Here they name the result of one copy. See [Q-4](#questions-to-the-owner).
- The CopyButton has no `variant` prop. It always has the look of the quiet button of K-1 (P-2, P-3). [SQ-4](README.md#questions-to-the-owner) decides the name of that look in [the Button spec](Button.md).

## States

| State | When it applies |
|---|---|
| hover | The pointer is on the button. The fill changes to ink at 11% (K-2) |
| focus-visible | The button has the keyboard focus. The focus ring shows (K-2, L-4) |
| label shows `done` | The copy worked. The label shows the text of `done` and the `checkmark` icon for 1500 ms |
| label shows `error` | The copy did not work. The label shows the text of `error` for 1500 ms. The icon is [Q-2](#questions-to-the-owner) |

- K-2 also gives the look of a press: the time while the user holds the button down. The fill is ink at 15%. The vocabulary has no state term for it. See "Proposed terms".
- The CopyButton has no `disabled` state. The import source gives no prop for it.
- The button never shrinks when the user presses it (K-2).
- Colour never shows a result alone. The text and the icon change (DS-1).

## Tokens

The component style reads only `--ui-*` variables. The look of the button is the quiet button of [the Button spec](Button.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground | K-1, C-6 | The fill of the button |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% | K-2 | The fill on hover |
| `color.fill.quiet-pressed` | `--ui-color-fill-quiet-pressed` | Ink at 15% | K-2 | The fill while the user presses the button |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The label and the code text |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2, M-1, K-1 | The icon: a quiet button has a muted icon |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | The edge of the code block. It has no fill (L-4) |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The transparent edge of the button, and the edge of the code block |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px, outside the edge | L-4, K-2 | The offset of the focus ring |
| `size.control.medium` | `--ui-size-control-medium` | 34 px | L-3, K-1 | The height of the button |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-1, L-4 | Padding P of the button. In CSS, P minus `--ui-border-width` |
| `space.4` | `--ui-space-4` | 13 px | L-5, L-3 | Padding P of the code block. No rule states it: L-5 puts the radius 1 step below P, and the code block radius is 8 px. See Q-5 |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | The gap from the icon to the label |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon |
| `radius.control` | `--ui-radius-control` | 8 px, continuous corner | L-5, K-1 | The corners of the button and of the code block |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The label |
| `type.button` | `--ui-type-button` | 16 px, line height 26 px, weight 450, letter spacing 0 | T-2, K-1 | The label, centred |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1 | The code text |
| `type.code` | `--ui-type-code` | 13 px, line height 26 px, weight 400, letter spacing 0 | T-2 | The code text |
| `motion.hover` | `--ui-motion-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3, K-2 | The fade of the fill between states |
| No path yet | None | No rule | [Q-1](#questions-to-the-owner) | The place of the button over the code block |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `button` element with `type="button"`. Tab reaches it, and Enter or Space copies. The visible label is the name. The icon has `aria-hidden="true"`. A VisuallyHidden live region with `aria-live="polite"` reads the result. The focus stays on the button. Text and icon show the result, not colour |
| DS-2 | Test these pairs in each mode. Text on the quiet fill on the page and on the surface: 15.28 and 14.04 light, 13.70 and 12.46 dark (C-5). Muted icon on the quiet fill on the surface: 4.84 light, 4.20 dark (C-5). The hover fill and the press fill have no row in C-5: test text and icon on them. The focus ring on the page and the surface (C-5). The code text on the page and the surface (C-5). The line edge is decoration only (L-4) |
| DS-3 | The style uses only the `--ui-*` variables of the section "Tokens". The CSS padding is a `calc()` of 2 variables |
| DS-4 | The spec uses the approved terms. It renames one prop of the import source. "Proposed terms" lists the missing terms |
| DS-5 | The button shows a focus ring of 2 px with an offset of 2 px in `color.focus` on `:focus-visible` (L-4, K-2) |
| DS-6 | The button is 34 px high (L-3, K-1). Its width is 2 × 13 px plus the icon, the gap and the label. Both are more than 24 px |
| DS-7 | Reduced motion stops the 150 ms fade of the fill (M-5). The label and the icon change at once in each mode. The reset after 1500 ms is a behaviour, not a transition, so it stays |

- The look follows K-1, K-2, L-3, L-4, L-5, T-1, T-2, M-1, M-2, M-3 and M-5.
- All text uses greyscale smoothing (T-2).
- A copy button is not the one main action of a view, so it is quiet, never the seal (P-2, P-3, C-3).

## Fixtures

| Fixture | `label` | `done` | `error` | Slot |
|---|---|---|---|---|
| `default` | Copy | Copied | Select the text | A `pre` with the command `make check` |
| `long` | Copy the command | The command is copied | Select the text of the command and copy it with the keyboard | A `pre` with the command `make check` |
| `wideCode` | Copy | Copied | Select the text | A `pre` with one line wider than the code block. It tests [Q-1](#questions-to-the-owner) and [Q-3](#questions-to-the-owner) |
| `writeRefused` | Copy | Copied | Select the text | A `pre` with the command `make check`. The test makes the write fail, so the label shows the text of `error` |
| `noCode` | Copy | Copied | Select the text | Text with no `pre`. The behaviour does not bind |

- `default` and `long` keep the fixture names of the import source, so a story has the same id in each library.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the place of the button over the code block: the corner and the offset | A: top right corner, 8 px (`space.3`) inside the edge, 1 step in of the control row of L-3. B: top right corner, 13 px (`space.4`) inside the edge, the padding P of the code block (L-3), so the button aligns with the code. C: a row above the code block, at the right, 8 px (`space.3`) above the edge (L-1), so the button never covers code |
| Q-2 | K-5 and P-7 ask for the error icon and the word "Error" before an error message. Does this apply to the result `error` of a copy? | A: yes, the label shows the `error_circle` icon (M-2) and the word "Error" before the text of `error`. B: no, the label shows the `copy` icon and the text of `error` only, because that text tells the user what to do next (K-5) |
| Q-3 | No rule gives the overflow of a long line of code. The reflow row of the accessibility principles lets only a Table scroll in its own box | A: the code block wraps its lines, as the reflow row asks. B: the code block scrolls in its own box, and the reflow row adds the code block as a second exception |
| Q-4 | The props `done` and `error` use the 2 closed agent states of the vocabulary for the result of one copy | A: keep `done` and `error`, and add the copy result to the 2 definitions. B: add 2 new terms for the copy result to the vocabulary, then rename the 2 props |
| Q-5 | No rule states the padding of a code block. L-5 gives its radius, 8 px, and puts the radius 1 step below P | A: 13 px (`space.4`), from the L-5 step. B: the theme style of the code block sets it, and the CopyButton does not |

- [SQ-4](README.md#questions-to-the-owner) also applies: it decides the name of the quiet look of the button.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| icon | anatomy | A drawing of M-2 in a control or alone, at the size of M-1 |
| code block | anatomy | A `pre` element that holds code in the code role of T-2 |
| live region | anatomy | A part that a screen reader reads when its text changes, with no move of the focus |
| press | state | The time while the user holds a control down. It has the look of K-2. It is not the state `pressed` |
