---
description: "The spec of the Button: a native button with the variants plain and chip, the props seal, large and iconAlone, an icon slot, a slot for rich label content, an optional pressed state, an optional submit and other words while the app sends."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# Button

Bottom line: a Button is a native button with a text label that runs one task on the page. With the prop `submit` it submits its form.

## Purpose

- A Button runs one task on the page when the user activates it. It is `type="button"`, so it submits no form.
- With the prop `submit`, the Button is `type="submit"`: it submits the form that it is in, with no script. Enter in a one-line field of the form also submits it, and the browser checks the fields first.
- A submit Button is a `plain` Button with no `pressed` and no `current`: it is not a toggle and not an item in a list. It can have `seal`. The core contract refuses the other cases.
- While the app sends, the Button shows other words, such as "Saving the order" (K-2). The prop `sendingLabel` gives the words and the prop `sending` shows them. See [While the app sends](#while-the-app-sends).
- The variant `plain` is a single button, for example the button of a CopyButton. The variant `chip` is one chip of a FilterBar.
- The prop `seal` turns on the seal look (K-1). One seal button for each page does the most important action. An open dialog has one more seal button for its main action (C-3). Every other Button is quiet (K-1).
- Only a `plain` Button takes `seal`, and a seal Button takes no `pressed` value (Q-11, Q-13). The core contract refuses the other cases, and a Button with an empty label.
- The prop `large` makes the large control of K-1 and L-3.
- The prop `iconAlone` shows only the icon of the slot. The label is visually hidden and stays the accessible name (M-1, K-1). If the slot has no icon, the Button shows its label, so no Button is empty.
- When `pressed` has a value, the Button is a toggle. It writes `aria-pressed="true"` or `aria-pressed="false"`.
- When `pressed` has no value, the Button writes no `aria-pressed` attribute. Then it is not a toggle.
- A button that opens and closes a part is a toggle too. It has `aria-expanded`, not `aria-pressed` (Q-16). The part that composes the Button writes `aria-expanded`, because the Button has no prop for it.
- No Button has `aria-pressed` and `aria-expanded` together. A screen reader would read 2 states for 1 press (Q-16).
- A Button that is turned on has an ink fill, as the checked box of K-4 (K-1). This is true for a chip and for a `plain` toggle (Q-12), and for a Button with `aria-expanded="true"` (Q-16). The label on the ink fill is `color.page` (Q-9). Hover does not change the ink fill (Q-10). In print, the seal and the ink fill keep their colours, so the turned-on state shows on paper (C-8).
- The Button holds no logic. A behaviour, for example `filters`, reads `data-value` and sets `aria-pressed` on each chip.
- Each library writes only the first value of `aria-pressed`. After the first render, the behaviour owns it, and a library does not write it again from its own state.
- The style selects the turned-on look with `[aria-pressed="true"]` and `[aria-expanded="true"]`, not with a class or a `data-` attribute.
- The Button writes `data-variant` with its variant, `data-seal` when `seal` is `true` and `data-large` when `large` is `true`. It writes no style attribute and no inline handler.
- Keyboard: Tab moves the focus to the Button. Enter and Space activate it. The native element gives these keys.
- Screen reader: it reads the label as the name, and the role "button". For a toggle, it also reads "pressed" or "not pressed". For a Button with `aria-expanded`, it reads "expanded" or "collapsed".

## Anatomy

| Part | Definition |
|---|---|
| label | The visible text of the Button, from the prop `label`. It is also the accessible name. If the slot `labelContent` is filled, both come from the slot |
| sending label | The words that show in place of the label while the app sends, from the prop `sendingLabel`. Both labels are in the same place, and only one is visible |
| label content | An optional slot `labelContent` that shows in place of the text of `label`, for a label with more than one text style. For example, a file name in the mono font and its counts |
| icon | An optional icon in the default slot, before the label (Q-5). 16 px in the control and 20 px in the large control (M-1). It has `aria-hidden="true"`, so the label stays the name |
| focus ring | The 2 px ring on `:focus-visible`, 2 px outside the edge (L-4, K-2) |

- The icon is muted on a quiet button (M-1). On the seal fill it is `color.on-seal`, and on the ink fill it is `color.page`.
- The slot `labelContent` has one form in each library. Astro: the named slot `labelContent`. Svelte: the snippet `labelContent`. React: the prop `labelContent`, a React node. It does not have the name `label`, because a snippet or a React prop with that name would replace the prop `label`.
- The slot `labelContent` holds text only: `span` and `code` elements. It holds no link, no button and no other control, because a control in a `button` is not valid HTML.
- With the slot `labelContent`, the accessible name comes from the content, and the Button does not write `label` in the markup. `label` is then the plain text of the same name: the same words, in the same order. It stays required, so each Button has its name as one text in the code.
- A visually hidden word of the content is a word of the name. A sign with `aria-hidden="true"` is not. The story of the part that fills the slot checks the accessible name.
- A label that does not fit wraps to the next line. 34 px is the least height (Q-7).
- The text of `label` is in a `span` with `data-part="label"`. A Button is never wider than its place, and a word that is wider than the Button breaks. In a row that does not wrap, a normal word does not break.
- The box of the Button has a fill and a 1 px border inside its size. A filled Button has a transparent border (L-4).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible text of the Button |
| `variant` | `plain` or `chip` | `plain` | The named look of the Button. Both variants stay as they are (K-1) |
| `seal` | `boolean` | `false` | Turns on the seal look of K-1. With `false`, a Button is a quiet button (K-1). Only on a `plain` Button, and never with `pressed` (Q-11, Q-13) |
| `large` | `boolean` | `false` | The large control of K-1 and L-3: 55 px high (Q-4) |
| `submit` | `boolean` | `false` | The Button submits the form that it is in: `type="submit"`. Only on a `plain` Button, and never with `pressed` or `current` |
| `sendingLabel` | `string` | No value | The words that the Button shows while the app sends, such as "Saving the order". With this prop, the Button is as wide as the longer one of its 2 labels, also at rest. Only on a `plain` Button, and never with `pressed` or `iconAlone` |
| `sending` | `boolean` | `false` | The app sends now. The Button shows `sendingLabel` and ignores each press. It needs `sendingLabel` |
| `iconAlone` | `boolean` | `false` | Shows only the icon of the slot, in a square control of 34 by 34 px, or 55 by 55 px with `large`. The label is only for a screen reader (K-1, M-1) |
| `pressed` | `boolean` | No value | Sets `aria-pressed`. Use it only for a toggle |
| `value` | `string` | No value | Sets `data-value`, for a behaviour that reads the value |
| `disabled` | `boolean` | No value | Sets the native `disabled` attribute (Q-3) |
| `describedBy` | `string` | No value | Sets `aria-describedby`: the `id` of each element that describes the Button, with a space between 2 ids. A screen reader reads that text after the name (DS-1) |
| `current` | `boolean` | No value | Sets `aria-current="true"`: the Button of the item that the user sees now, in a list of buttons. The look does not change: the part that holds the list gives the look. Never with `pressed` and never on a seal Button (BT-6) |
| `hidden` | `boolean` | No value | Sets the native `hidden` attribute. The Button is not on the page and not in the accessibility tree until the page or a behaviour removes the attribute (BT-6) |

- `value` stays `data-value` on a submit Button. The form does not send it. In the event `submit`, `event.submitter` is the Button, so a form with 2 submit Buttons reads `event.submitter.dataset.value`.
- The native attributes `form`, `formaction` and `formnovalidate` work, as each other attribute of the page.
- The import source has no `current` and no `hidden` on its Button. Both write a native attribute, so a part can compose a Button in a list of items.
- The import source has no `describedBy`. It writes the native attribute `aria-describedby`, so a part that composes a Button can point at its own text.
- `label`, `variant`, `pressed` and `value` keep their import source names. Each is an approved term or a plain word.
- The import source has no prop for the seal look. K-1 adds it, with the name `seal` (Q-8).
- The core contract adds the prop `disabled`, with the native attribute (Q-3). The import source has no prop for it.
- The import source has no prop for an icon or the large control. This spec adds the icon slot and the prop `large` (Q-4, Q-5).

## States

| State | When it applies | Look and rule |
|---|---|---|
| hover | The pointer is on the Button | Seal button: 106% brightness. Quiet button: ink at 11% (K-2). The fill fades in 150 ms (K-2, M-3) |
| focus-visible | The Button has the keyboard focus | A 2 px ring in the focus colour, 2 px outside the edge. The layout does not move (K-2, L-4) |
| pressed | `pressed` is `true`: the user has turned on the toggle | An ink fill, as the checked box of K-4 (K-1), with the label in `color.page` (Q-9). The same for a `chip` and a `plain` toggle (Q-12). Hover and hold do not change it (Q-10). In forced colours, the fill and the text have the system colours of a selected text, the edge is `ButtonBorder` and the focus ring is `CanvasText` |
| open | The Button has `aria-expanded="true"`: the part that it opens shows | The look of the state `pressed`, in each mode, in print and in forced colours (K-1, Q-16). With `aria-expanded="false"`, the look of a quiet button |
| disabled | `disabled` is `true` | 40% opacity, no pointer (K-2) |
| sending | `sending` is `true` | The words of `sendingLabel` in place of the label. The fill stays, also on hover and while the user holds the Button down. The size does not change (K-2) |

- K-2 also gives a look while the user holds the Button down. Seal button: 94% brightness. Quiet button: ink at 15%.
- The vocabulary has no term for that state, and `pressed` means "turned on". See "Proposed terms".
- A Button never gets smaller when the user holds it down (K-2). Do not use a scale transform.

## While the app sends

- The label is a grid with 2 `span` elements in 1 cell: the label, then the words with `data-part="sending"`. The one that does not apply has `visibility: hidden`, so it keeps its width and a screen reader does not read it.
- `sending` writes `data-sending` and `aria-disabled="true"`. It does not write the native `disabled`, because a disabled Button loses the focus. The focus stays, and the accessible name is now the new words.
- A press, Enter and Space do nothing while the app sends, and Enter in a field does not submit the form again. A Button of the page cannot stop `form.requestSubmit()` in the code of the app.
- In Svelte and React, the app sets the prop `sending`. A page of Astro calls `buttonSending.setSending(button, true)` of the core package, and then `false` when the answer comes. The call needs a Button with a `sendingLabel`.
- An Astro page that draws the Button with `sending` shows the state, but only the call stops the presses, because the Button of Astro has no script.
- A screen reader reads the new name when the user reads the Button. Not each screen reader tells a new name at once, so the page tells the result in a `role="status"`, such as a [Toast](Toast.md) (WCAG 4.1.3).
- With the slot `labelContent`, the content is the first of the 2 labels.

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `height.control` | `--ui-height-control` | 34 px | L-3, K-1 | The height, with the border |
| `space.4` | `--ui-space-4` | 13 px | L-1, L-3, K-1 | P: the space from the side edge to the label |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4 | The border. The CSS inline padding is `calc(var(--ui-space-4) - var(--ui-border-width))`: 12 px |
| `radius.control` | `--ui-radius-control` | 8 px, continuous corner | L-5, K-1 | The corner |
| `space.5` | `--ui-space-5` | 21 px | L-1, L-3, K-1 | P of the large control |
| `radius.large` | `--ui-radius-large` | 13 px, continuous corner | L-5, K-1 | The corner of the large control |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The label |
| `type.button.*` | `--ui-type-button-*` | 16 px, line height 26 px, weight 450, letter spacing 0 | T-2, K-1 | The label, centred, with greyscale smoothing |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3, K-2 | The fade of each change of state |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2, K-1, K-4 | The label of a quiet button, and the ink fill of a chip or a `plain` toggle that is turned on |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground. Light `#E5E4E0` on the page, `#DCDBD8` on the surface. Dark `#272727` on the page, `#2E2E2E` on the surface | K-1, C-5 | The fill of a quiet button |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% | K-2 | The quiet button on hover |
| `color.fill.quiet-pressed` | `--ui-color-fill-quiet-pressed` | Ink at 15% | K-2 | The quiet button while the user holds it down |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | K-1, C-1, C-2, C-3 | The fill of the seal button |
| `color.on-seal` | `--ui-color-on-seal` | Light `#FFFFFF`, dark `#0D0D0D` | C-1, C-2 | The label of the seal button |
| No path | None | 106% and 94% brightness | K-2 | The seal button on hover and while held down. The style writes them in `filter` (Q-6) |
| `color.page` | `--ui-color-page` | Light `#F5F4F0`, dark `#171717` | K-1, K-4, C-5 | The label and the icon on the ink fill of a Button that is turned on (Q-9) |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon. No token yet (SQ-6): the icon carries its own size |
| `space.3` | `--ui-space-3` | 8 px | K-1, M-1 | Icon to label |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | M-1, C-1, C-2 | The icon of a quiet button |
| `height.large` | `--ui-height-large` | 55 px | L-3, K-1 | The large control. P is `space.5` (21 px), the gap is `space.4` (13 px), the corner is `radius.large` (13 px), the icon is 20 px |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `<button type="button">`, or `<button type="submit">` with `submit`. No ARIA role. `aria-pressed` only for a toggle that is on or off. `aria-expanded` only for a toggle that opens and closes a part, and never with `aria-pressed`. `aria-describedby` only from `describedBy`. `aria-current="true"` only from `current`, and never with `aria-pressed`: a current item is not a toggle. `hidden` removes the Button from the page and from the tab order: the rule `[hidden]` in `@layer reset` of `packages/css/styles/theme/base.css` sets `display: none !important`, which wins over the `inline-flex` of the Button. The page that uses the Button puts an element with each `id` on the page: the contract cannot see the page, so the story of the part checks the description. Tab, Enter and Space come from the native element. The label is the accessible name. The pressed look is a change of lightness, not of hue. The ink fill against the quiet fill is 15.28:1 light and 13.70:1 dark on the page (C-5). So colour is not its only sign, and `aria-pressed` gives the state to a screen reader. The icon has `aria-hidden="true"`. With `disabled`, the native `disabled` attribute removes the Button from the tab order. A screen reader reads it as unavailable |
| DS-2 | Test these pairs in each mode: `color.text` on `color.fill.quiet` (C-5: 15.28, 14.04, 13.70 and 12.46 to 1), the label on the seal (`color.on-seal` on `color.seal`: 4.97 and 5.44 to 1), `color.focus` on `color.page` and on `color.surface` (4.52, 4.17, 5.02 and 4.62 to 1). The label on the ink fill is `color.page` on `color.text`: 17.66:1 light and 16.44:1 dark (C-5, Q-9). C-5 has no row for text on ink at 11% and 15% or for the seal at 106% and 94%. The test must compute them. Code computed the light seal at 106% (`#C85200`) with a white label at 4.50:1, at the limit of 4.5:1 |
| DS-3 | The style uses only the variables of the section "Tokens". The brightness of K-2 and the 40% opacity are raw values in the style, as the owner chose (Q-6) |
| DS-4 | The spec uses the terms Button, `plain`, `chip`, `pressed`, `current`, `hidden`, label, focus ring, CopyButton, FilterBar and `filters`. 1 term is missing: see "Proposed terms" |
| DS-5 | On `:focus-visible`, a 2 px outline in `color.focus` with an offset of 2 px (L-4, K-2). Do not remove the outline with no ring in its place |
| DS-6 | The target size is 34 px high, or 55 px with `large` (L-3). With `iconAlone` the width is the same as the height. Without it, the width is the label plus 13 px on each side, or 21 px with `large`. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8. A Button with the native `disabled` attribute keeps the same size, but the user cannot activate it |
| DS-7 | Reduced motion stops the 150 ms fade of the fill (M-5). The Button has no other motion, because it never shrinks (K-2) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `label: "Save"` | The default variant `plain`, a quiet button, with no `aria-pressed` |
| `plain` | `label: "Save"`, `variant: "plain"` | The variant `plain` |
| `seal` | `label: "Save"`, `seal: true` | The seal button of K-1 |
| `large` | `label: "Save"`, `large: true` | The large control: 55 px |
| `largeSeal` | `label: "Save"`, `large: true`, `seal: true` | A large seal button |
| `iconAlone` | `label: "Send"`, `iconAlone: true` | The Button with its icon alone. The story fills the icon slot |
| `chip` | `label: "North"`, `variant: "chip"`, `pressed: false`, `value: "north"` | A toggle that is not pressed: `aria-pressed="false"` |
| `pressed` | `label: "South"`, `variant: "chip"`, `pressed: true`, `value: "south"` | A toggle that is pressed: `aria-pressed="true"` and the ink fill |
| `plainPressed` | `label: "Pin"`, `pressed: true` | A `plain` toggle that is pressed: the ink fill (Q-12) |
| `disabled` | `label: "Save"`, `disabled: true` | The state `disabled` |
| `long` | `label: "Save the full text of the note and go back to the list of notes"` | A long label that wraps, at least 34 px high (Q-7) |
| `submit` | `label: "Save the name"`, `submit: true`, `seal: true` | The Button that submits its form: `type="submit"` |
| `readyToSend` | `label: "Save the order"`, `sendingLabel: "Saving the order"`, `submit: true`, `seal: true` | A Button that can send, at rest: the label shows, and the Button is as wide as the longer words |
| `sending` | The props of `readyToSend`, `sending: true` | The Button while the app sends |
| `described` | `label: "Accept"`, `describedBy: "change-1"` | A Button that a text with the `id` `change-1` describes: `aria-describedby="change-1"` |
| `current` | `label: "Button.astro"`, `current: true` | The Button of the file that the user sees now: `aria-current="true"` |
| `hidden` | `label: "Save"`, `hidden: true` | A Button that a behaviour shows later: the native `hidden` attribute |

- The fixture names are the names of the core contract. The fixture `pressed` uses the term `pressed`.
- The stories add the icon slot to the fixtures `default` and `large`.
- The stories `SealIconAlone` and `LargeIconAlone` show the icon alone on a seal Button and on a large Button.
- The story `LongWord` shows 1 word of 53 letters at 320 px: the word breaks and the page does not scroll to the side.
- The story `LabelContent` fills the slot `labelContent` and checks the accessible name. A Button with no `labelContent` shows the text of `label`.
- The tests check the 3 values of `pressed` in each library: `default` writes no `aria-pressed`, `chip` writes `aria-pressed="false"` and `pressed` writes `aria-pressed="true"`.
- The tests check `submit`: `submit` writes `type="submit"`, `default` writes `type="button"`, and `submit` with `variant: "chip"`, `pressed` or `current` is a problem.
- The story `Submit` presses the Button and presses Enter in a field, and the form submits 1 time each. An empty required field stops it.
- The story `ReadyToSend` measures the width before and after, and checks the name, the focus and that a press sends the form only 1 time.
- The tests check `sending`: no words, a `chip`, a toggle and `iconAlone` are each a problem.
- The case `expanded` is not a fixture of the core contract, because `aria-expanded` is not a prop. The story composes 2 Buttons: one with `aria-expanded="false"` and one with `aria-expanded="true"`.
- The tests check `expanded` in each library. The open Button has the same fill, label colour and icon colour as `plainPressed`, at rest, on hover and while held. The closed Button has the look of `default`.
- The tests check `describedBy`: `described` writes `aria-describedby="change-1"`, `default` writes no `aria-describedby`, and an empty `describedBy` writes no `aria-describedby`.
- The tests check `current` and `hidden`: `current` writes `aria-current="true"`, `hidden` writes `hidden`, `default` writes neither, and `current` with `pressed` or `seal` is a problem.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| SQ-4 | How do `plain` and `chip` map to the seal and quiet buttons of K-1? | Answered B, 2026-12-21: rule K-1. A separate prop turns on the seal look. `plain` and `chip` stay as they are. See [SQ-4](README.md#questions-to-the-owner) |
| SQ-5 | What is the look of a chip in the state `pressed`? | Answered B, 2026-12-21: rule K-1. A chip that is turned on has an ink fill, as the checked box of K-4. See [SQ-5](README.md#questions-to-the-owner) |
| Q-1 | No rule gives the edge and the fill of a chip | A: the quiet fill and a transparent border, as the quiet button of K-1 and L-4. B: no fill and a 1 px edge in `color.subtle`, as the outline button of L-4. K-2 then gives no hover look for it. Open: the build uses option A, the recommended option, until the owner answers |
| Q-2 | No rule gives the size of a chip. The drift check of L-5 fails on a pill corner | A: the control of L-3: 34 px high, P 13 px, corner 8 px, `type.button.*`. B: the small control of L-3: 21 px high, P 8 px, corner 5 px (L-5), `type.small.*`. Then the target is under 24 px, and DS-6 needs the spacing exception of WCAG 2.5.8. Open: the build uses option A, the recommended option, until the owner answers |
| Q-3 | K-2 gives a disabled look. The core contract has the prop `disabled`. The import source has no disabled prop | A: keep the prop `disabled` of the core contract (`boolean`, optional, no default) with the native attribute. B: remove the prop `disabled`. A page leaves out a Button that the user cannot use. Open: the build uses option A, the recommended option, until the owner answers |
| Q-4 | K-1 gives a large control. The import source has no prop for it | A: add a prop for the control and the large control: 55 px, P 21 px, gap 13 px, corner 13 px. The vocabulary needs a term for the prop first. B: no large control in the Button. Answered A, 2026-12-22: the prop `large` |
| Q-5 | M-1 gives an icon of 16 px, 8 px from the label. The import source has no icon slot | A: add an icon slot. The icon of a quiet button is muted (M-1). An icon alone needs a text label for a screen reader. B: no icon, text label only. Answered A, 2026-12-22: an icon slot |
| Q-6 | K-2 gives 106% and 94% brightness for the seal button. No token path holds them | A: the token package adds 2 paths for the 2 ratios. B: the style writes the 2 ratios in `filter`, as an exception to DS-3. Answered B, 2026-12-22: the style writes the 2 ratios in `filter`. See the verdict on the component token names in [taste.md](../docs/references/taste.md) |
| Q-7 | K-1 gives a height of 34 px. No rule says what a long label does | A: the label stays on one line and the Button gets wider. The container wraps the buttons. B: the label wraps, and 34 px is the least height. Answered B, 2026-12-22: the label wraps, and 34 px is the least height |
| Q-8 | K-1 gives a separate prop for the seal look. The vocabulary has no name for it | A: the prop `seal` (`boolean`), with a new vocabulary term. B: another name that the owner gives. Answered A, 2026-12-22: the prop `seal`, with the vocabulary term `seal` |
| Q-9 | K-1 gives an ink fill to a chip that is turned on. No rule gives the colour of the label on that fill | A: the page colour of C-1 and C-2 (`color.page`): 17.66:1 light and 16.44:1 dark, the pair of text on the page (C-5). B: the surface colour (`color.surface`): 16.29:1 light and 15.12:1 dark (C-5). Answered A, 2026-12-22: `color.page` |
| Q-10 | K-2 gives the hover look of the quiet button and of the seal button. No rule gives the hover look of a chip that is turned on | A: no change on hover, so the ink fill stays. B: a brightness change, as the seal button of K-2. Answered A, 2026-12-22: no change on hover. The owner confirmed it again on 2026-12-22 (the final pick of the W2-1 set) |
| Q-11 | No rule says which look wins when the seal prop is on and `pressed` is `true` | A: a seal button is never a toggle, so the seal prop and `pressed` do not go together. B: the ink fill of K-1 wins while `pressed` is `true`. Answered A, 2026-12-22: a seal Button is never a toggle |
| Q-12 | K-1 gives the ink fill to a chip that is turned on. `pressed` is also allowed on a `plain` Button, and no rule gives its turned-on look | A: the ink fill of K-1, as a chip. B: `pressed` only on a `chip`. Answered A, 2026-12-22: the ink fill, as a chip |
| Q-13 | K-1 gives the seal look to the most important action of a page. No rule says if a `chip` can take it | A: the seal prop only on a `plain` Button. B: a `chip` can also take it. Answered A, 2026-12-22: the seal prop only on a `plain` Button |
| Q-14 | M-1 asks for a text label with an icon alone. The Button always showed its label | See [Composer](Composer.md) Q-1. Answered A, 2026-12-22 ("Accept recommended"): the prop `iconAlone` |
| Q-15 | No rule gives the look of a Button while the app sends its form. [forms.md](../docs/design/forms.md) lists it as open | A (recommended): the label changes to a text of the app, such as "Saving the order", and nothing moves. B: the label stays, and the icon `spinner_ios` turns before it. It needs a rule for the motion. Answered A, 2026-12-27: new words, and the Button is as wide as its longer label |
| Q-16 | K-1 gave the ink fill to a Button that is turned on. A Button that opens a part had the same look open and closed | A: the ink fill of K-1 for `aria-expanded="true"` too. B: a quiet fill and a change of the icon. C: no change. Answered A, 2026-12-27: "all toggle buttons must have toggle state", with the option "Ink fill when on" |
| Q-17 | A bar of an app has some icon toggles, such as one for each panel. The panels are open at the start, so each toggle has the ink fill of K-1. These fills are the strongest marks of the page | A: no change. The ink fill stays, as the answer to Q-16 says. B (recommended): an option for an icon toggle in a bar. While it is on, it has the fill Ink at 15% (`color.fill.quiet-pressed`) and a line of 3 px (`space.1`) in `color.text` at its bottom edge. The icon has the text colour. The line has 3:1 or more, so the state does not depend on the fill alone (WCAG 1.4.11). C: the fill Ink at 15% with no line. The change to the fill of an off toggle is then too small to see. Open: the look has not changed. B needs a rule in K-1 first. It also needs an exception in L-4, because a component has a fill or a visible border, not both |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| held | state | A control that the pointer or a key holds down now. The look stops when the user lets go. Do not use: active (for a hold), pressed (for a hold). If approved, `color.fill.quiet-pressed` becomes `color.fill.quiet-held` |
