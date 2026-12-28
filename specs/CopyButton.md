---
description: "The spec of the CopyButton: a quiet button in a code block that copies the code and tells the result in its label."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# CopyButton

Bottom line: the CopyButton is a quiet button in the top right corner of the code block of its slot, and it copies the text of that code block.

## Purpose

- The user copies a command or a piece of code with one press.
- A page uses it around each code block that a user can copy, for example a command in a guide.
- The button copies the text of the first `pre` element of the slot. The behaviour `copy` removes the empty lines at the start and the white space at the end. It keeps the indent of the first line, so the lines of the code stay aligned.
- The code can have colours. The page or its highlighter puts parts of the code in `span` elements with the attribute `data-code`: `option`, `name`, `string` or `comment` (C-11, Q-10).
- The library has no highlighter. It gives the colours only, so it gets no new dependency. A `span` with no `data-code` keeps the text colour (Q-10).
- The `span` elements do not change the copied text, because the behaviour reads the text of the `pre` element.
- When the copy works, the label shows the text of `done`.
- With `language`, the block shows the name of its language on its top edge, such as "bash" (Q-12). It is a text for the reader. The button does not copy it.
- With `labelHidden`, the button shows only its icon, and the label is for a screen reader. Use it for a command in a cell of a [Table](Table.md) (Q-13). The result still shows: the icon changes, and the live region reads the text. When the copy fails, the label shows, because it tells the user what to do.
- The text to copy has no part that the reader must replace, such as `<name>`. The page writes a true example. A test of the page checks it, not the component.
- When the browser has no copy API, or refuses the write, the label shows the text of the failed copy. That text tells the user to select the text and copy it with the keyboard.
- The label returns to the text of `label` 1500 ms after a good copy. The delay is an option of the behaviour `copy`, not a prop.
- Each press and each result cancels the delay of the press before it, so each result shows for its full time. The text of `error` stays until the next press (Q-6, WCAG 2.2.1).
- If the slot holds no `pre` element, or the script does not run, the behaviour does not bind. Then the import source shows a button that does nothing (WCAG 4.1.2). So each library renders the button with the `hidden` attribute, and the behaviour removes it when it binds (Q-9). The cleanup of the behaviour hides the button again and puts the first label back. The reset layer makes `hidden` win over the `display` of a component class.
- Keyboard: Tab moves the focus to the button. Enter or Space copies the code. The focus stays on the button after the copy.
- Screen reader: the button name is its visible label. The label changes to the result text, so the name changes with it.
- Screen reader: the import source has no live region. The CopyButton adds a live region, from WCAG 4.1.3 in [the accessibility principles](../docs/design/principles/accessibility.md). The CopyButton writes its own `span` element with `aria-live="polite"`. At load it holds one VisuallyHidden component with an empty `text`, so the load markup is the live `span` around one empty VisuallyHidden `span`. The behaviour writes the result text into the inner `span`. VisuallyHidden has no `aria-live` of its own.
- On each result, the behaviour clears the live region, then sets the result text on the next frame. So a second press with the same result is announced again.
- The live region gets the result text at the same time as the label. It clears when the label resets, so the reset is not announced.
- The behaviour owns the label, the icon and the live text after the first render. Each library renders the first markup only (Q-8). The button holds the 3 icons, and the attribute `data-state` (`done` or `error`) shows one of them.
- The button does not show in print. The code block shows.

## Anatomy

| Part | Definition |
|---|---|
| slot | The place for the code block. The CopyButton holds the slot, the button and the live region |
| code block | The `pre` element in the slot. The behaviour `copy` reads its text |
| button | A native `button` element with `type="button"`, in the top right corner of the code block, 8 px (`space.3`) inside its edge. The code keeps free space at its end for the longer of `label` and `done`. The text of a failed copy is longer, and the user must then select the code. So while the copy failed, the button is in a row under the block, at the end, and the code gets that space back. The button never covers code (Q-1, Q-11) |
| language | A `span` with `data-part="language"` on the top edge of the block, at its start, on the colour of the ground. Only with `language` (Q-12) |
| icon | The `copy` icon before the label. After a good copy, the `checkmark` icon. After a failed copy, the `error_circle` icon (M-2, Q-2). The icon has `aria-hidden="true"` |
| label | The visible text of the button: the text of `label`, of `done`, or of `errorLabel`, a colon, one space and `error` |
| description | A VisuallyHidden component after the label and one space, with the text of `description`. Only when `description` is not empty |
| live region | A `span` element with `aria-live="polite"` that the CopyButton writes. It holds a VisuallyHidden component with the result text. It takes no room, so the CopyButton ends at the edge of the code block |
| focus ring | The ring of the button on `:focus-visible` |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string` | None: required | The visible text of the button before a copy |
| `done` | `string` | None: required | The text of the label after a good copy |
| `error` | `string` | None: required | The text of the label when the copy fails. It tells the user what to do next (K-5) |
| `errorLabel` | `string` | None: required | The word in front of `error` when the copy fails, for example "Error" (K-5, Q-2). The fixtures use the label of the agent state `error` |
| `description` | `string` | None | A longer name of the button, for example the name of the code. A screen reader reads it after the label. Use it when a page has more than one CopyButton (Q-7, WCAG 2.4.6) |
| `language` | `string` | No value | The name of the language on the edge of the block (Q-12) |
| `labelHidden` | `boolean` | `false` | The button shows only its icon. The label is for a screen reader (Q-13) |

- The spec called the text of the failed copy `error`, in place of the prop name of the import source. The vocabulary lists that name as a "Do not use" word for `error`.
- `done` and `error` are the 2 closed agent states of the vocabulary. Their definitions also name the result of one copy (Q-4).
- `copyButtonProblems` of the core package refuses an empty `label`, `done`, `error` or `errorLabel`.
- The CopyButton has no `variant` prop. It always has the look of the quiet button of K-1 (P-2, P-3). [SQ-4](README.md#questions-to-the-owner) is answered (2026-12-21, K-1): the seal look is a separate prop of [the Button](Button.md), and the CopyButton never turns it on.

## States

| State | When it applies |
|---|---|
| hover | The pointer is on the button. The fill changes to ink at 11% (K-2) |
| focus-visible | The button has the keyboard focus. The focus ring shows (K-2, L-4) |
| label shows `done` | The copy worked. The label shows the text of `done` and the `checkmark` icon for 1500 ms |
| label shows `error` | The copy did not work. The label shows `errorLabel`, a colon, one space and `error`, for example "Error: Select the text", with the `error_circle` icon until the next press (K-5, Q-2, Q-6). Each word comes from a prop, because a component holds no fixed text |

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
| `color.code.option` | `--ui-color-code-option` | C-11 gives each mode | C-11 | An option of a command, such as `--all` (Q-10) |
| `color.code.name` | `--ui-color-code-name` | C-11 gives each mode | C-11 | A key, a keyword or the name of a variable (Q-10) |
| `color.code.string` | `--ui-color-code-string` | C-11 gives each mode | C-11 | A string or a value (Q-10) |
| `color.code.comment` | `--ui-color-code-comment` | C-11 gives each mode | C-11 | A comment (Q-10) |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2, M-1, K-1 | The icon: a quiet button has a muted icon |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | The edge of the code block. It has no fill (L-4) |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The transparent edge of the button, and the edge of the code block |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px, outside the edge | L-4, K-2 | The offset of the focus ring |
| `height.control` | `--ui-height-control` | 34 px | L-3, K-1 | The height of the button |
| `space.4` | `--ui-space-4` | 13 px | L-3, K-1, L-4 | Padding P of the button. In CSS, P minus `--ui-border-width` |
| `space.4` | `--ui-space-4` | 13 px | L-5, L-3 | Padding P of the code block (Q-5). In CSS, P minus `--ui-border-width` |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | The gap from the icon to the label |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon |
| `radius.control` | `--ui-radius-control` | 8 px, continuous corner | L-5, K-1 | The corners of the button and of the code block |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The label |
| `type.button.*` | `--ui-type-button-*` | 16 px, line height 26 px, weight 450, letter spacing 0 | T-2, K-1 | The label, centred |
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1 | The code text |
| `type.code.*` | `--ui-type-code-*` | 13 px, line height 26 px, weight 400, letter spacing 0 | T-2 | The code text |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3, K-2 | The fade of the fill between states |
| `space.3` | `--ui-space-3` | 8 px | L-3 | From the edge of the code block to the button, at the top and at the end (Q-11). The start of the language (Q-12) |
| `type.small.*` | `--ui-type-small-*` | 13 px | T-2 | The language, in `color.muted` (Q-12) |
| `color.page` | `--ui-color-page` | The ground | C-1, C-2 | Behind the language, so the edge does not cross it. On a Card, it is `color.surface` (Q-12) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `button` element with `type="button"`. Tab reaches it, and Enter or Space copies. The visible label is the name. The icon has `aria-hidden="true"`. A `span` with `aria-live="polite"` around a VisuallyHidden component reads the result. Before the behaviour binds, the button is hidden (Q-9, WCAG 4.1.2). The focus stays on the button. Text and icon show the result, not colour |
| DS-2 | Test these pairs in each mode. `color.text` on `color.fill.quiet`, on the page and on the surface: 15.28 and 14.04 light, 13.70 and 12.46 dark (C-5). `color.muted` for the icon on `color.fill.quiet` on the surface: 4.84 light, 4.20 dark (C-5). The hover fill and the press fill have no row in C-5: test text and icon on them. `color.focus` on `color.page` and on `color.surface` (C-5). The code text on the page and the surface (`color.text` on `color.page` and on `color.surface`, C-5). The line edge is decoration only (L-4) |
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
| `default` | Copy | Copied | Select the text | A `pre` element with the text `make check` |
| `described` | Copy | Copied | Select the text | A `pre` element with the text `make check`. `description` is "the check command" |
| `long` | Copy the command | The command is ready to paste | Select the text of the command and copy it with the keyboard | A `pre` element with the text `make check` |
| `labelHidden` | Copy | Copied | Select the text | A `pre` element with the text `make check`. `labelHidden` is `true`, so the button shows its icon alone at 34 by 34 px (Q-13) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `wideCode` | As `default` | A `pre` element with the text `node scripts/spec-check.mjs specs/Badge.md specs/Button.md specs/CopyButton.md specs/Kicker.md specs/Lead.md specs/Link.md`: one line wider than the code block. The code block wraps the line (Q-3), and the button covers no code, also with the label of `error` (Q-1, Q-11) |
| `writeRefused` | As `default` | A `pre` element with the text `make check`. The test makes the write fail, so the label shows "Error: Select the text" |
| `noCode` | As `default` | A `p` element with the text `make check`, and no `pre`. The behaviour does not bind, so the button stays hidden (Q-9). The content of the slot stays at the start |
| `copied` | As `default` | A `pre` element with the text `make check`. The test presses the button, so the label shows "Copied" |
| `longCopied` | As `long` | A `pre` element with the text `make check`. The test presses the button, so the label shows "The command is ready to paste" |
| `codeColours` | As `default` | A `pre` element with the 2 lines `# Check one spec` and `make spec one NAME="Badge" --quiet`. 4 `span` elements have the 4 values of `data-code`: the comment, `NAME`, `"Badge"` and `--quiet`. The words `make spec one` have the text colour (Q-10) |
| `twoButtons` | 2 CopyButtons with the props of `default`. The `description` is "the check command" in the first and "the build command" in the second | Each button has its own name for a screen reader (Q-7) |
| `oneLine` | As `default` | The block is 52 px high. The button is 8 px from its top and its end, and 10 px from its bottom (Q-11) |
| `language` | As `default`, `language: "bash"` | The word "bash" on the top edge. The copied text does not hold it (Q-12) |
| `inCell` | As `default`, `labelHidden: true`, in a cell of a Table | The button with its icon alone, at 34 by 34 px. The name for a screen reader is "Copy" (Q-13) |

- `default` and `long` keep the fixture names of the import source, so a story has the same id in each library.
- The tests check `codeColours` in each library and each mode: the contrast of each colour is 4.5:1 or more, and the copied text has no markup. In forced colours, each part has the text colour of the system.
- The tests check `twoButtons` in each library: the 2 accessible names are different. A page with 2 or more CopyButtons gives each one a `description` (WCAG 2.4.6).
- The text of `error` says what to do next (K-5). Each fixture sets `errorLabel` to "Error".
- The column "Slot" and the column "Shows" of a case give a tree of elements, not an HTML string. Each story builds that tree in the syntax of its library, with the same elements and the same text, and passes it as the slot: the default slot in Astro, the `children` snippet in Svelte and the `children` prop in React.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the place of the button over the code block: the corner and the offset | A: top right corner, 8 px (`space.3`) inside the edge, 1 step in of the control row of L-3. B: top right corner, 13 px (`space.4`) inside the edge, the padding P of the code block (L-3), so the button aligns with the code. C: a row above the code block, at the right, 8 px (`space.3`) above the edge (L-1), so the button never covers code. Answered C, 2026-12-22: a row above the code block, at the right. Replaced by Q-11, 2026-12-28 |
| Q-2 | K-5 and P-7 ask for the error icon and the word "Error" before an error message. Does this apply to the result `error` of a copy? | A: yes, the label shows the `error_circle` icon (M-2) and the word "Error" before the text of `fallback`. B: no, the label shows the `copy` icon and the text of `fallback` only, because that text tells the user what to do next (K-5). Answered A, 2026-12-22, later sheet (CB-2): the `error_circle` icon and the word "Error" before the text, as K-5. The word comes from the prop `errorLabel` |
| Q-3 | No rule gives the overflow of a long line of code. The reflow row of the accessibility principles lets only a Table scroll in its own box | A: the code block wraps its lines, as the reflow row asks. B: the code block scrolls in its own box, and the reflow row adds the code block as a second exception. Then the box needs `tabindex="0"`, a role and a name, so that a keyboard user can scroll it (WCAG 2.1.1). Answered A, 2026-12-22: the code block wraps |
| Q-4 | The props `done` and `error` use the 2 closed agent states of the vocabulary for the result of one copy | A: keep `done` and `error`, and add the copy result to the 2 definitions. B: add 2 new terms for the copy result to the vocabulary, then rename the 2 props. C: keep `done`, and keep `fallback`, the name of the core contract, for the text of the failed copy. Answered A, 2026-12-22: keep `done` and `error` |
| Q-5 | No rule states the padding of a code block. L-5 gives its radius, 8 px, and puts the radius 1 step below P | A: 13 px (`space.4`), from the L-5 step. B: the theme style of the code block sets it, and the CopyButton does not. Answered A, 2026-12-22: 13 px (`space.4`) |
| Q-6 | The label resets 1500 ms after a result, and an old delay can reset the label of a second press early. The error text then goes before the user can act on it (WCAG 2.2.1) | A: each press cancels the old delay, and the error text stays until the next action. B: keep the timing of the import source. Answered A, 2026-12-22: each press cancels the old delay, and the error text stays until the next action |
| Q-7 | A page with more than one CopyButton has more than one button with the name of `label` (WCAG 2.4.6) | A: an optional prop for a longer name or a description of the code. B: no prop. The page gives each `label` its own text. Answered A, 2026-12-22: the optional prop `description` |
| Q-8 | No rule says if the label, the icon and the live text come from the state of the framework or from the behaviour | A: the behaviour owns them, and each library renders the first markup only. B: each library keeps them in its own state. Answered A, 2026-12-22: the behaviour owns them |
| Q-9 | Before the behaviour binds, or with no `pre` in the slot, the button does nothing (WCAG 4.1.2). [ModeSwitch](ModeSwitch.md) Q-6 asks the same | A: each library renders the button with the `hidden` attribute, and the behaviour removes it when it binds. B: the button shows, as in the import source. Answered A, 2026-12-22: hidden until the behaviour binds |
| Q-10 | Code had 1 colour, and a reader could not see the options and the values of a long command. No rule gave colours for code | A: colour tokens in the library, and the app brings the highlighter. B: a highlighter in the library. C: no colours. Answered A, 2026-12-27: "Colour tokens in the kit". A command keeps the text colour, because C-3 permits no seal text. The owner confirmed the values of C-11 on 2026-12-28: "correct" |
| Q-11 | Closed. The button had a row of its own above the block. That row took space, and it was not clear which block it copies | Owner answer, 2026-12-28: "copy button must be in the code block". This replaces C of Q-1. The place is option A of Q-1: 8 px inside the edge. The site had 5 px, and 8 px is within 1 px of the middle of a block with 1 line |
| Q-12 | Closed. A page has blocks in 3 languages, and the reader could not tell them apart | Owner answer, 2026-12-28: "Accept all". The prop `language`, a small word on the top edge |
| Q-13 | Closed. A Copy label in each row of a table repeats 43 times | Owner answer, 2026-12-28: "Accept all". The prop `labelHidden`, with the icon alone |

- [SQ-4](README.md#questions-to-the-owner) is answered (2026-12-21, K-1). The CopyButton has the quiet look, so it needs no prop for it.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| icon | anatomy | A drawing of M-2 in a control or alone, at the size of M-1 |
| code block | anatomy | A `pre` element that holds code in the code role of T-2 |
| live region | anatomy | A part that a screen reader reads when its text changes, with no move of the focus |
| press | state | The time while the user holds a control down. It has the look of K-2. It is not the state `pressed` |
