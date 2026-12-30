---
description: "The spec of the Dialog: a native modal dialog that asks one question, with a quiet cancel button and one main button."
tags: [spec, component]
timestamp: 2026-12-22T12:34:00Z
---

# Dialog

Bottom line: a Dialog asks the user one question on top of the page. It has a title, a text, a quiet button to cancel and one main button. The user must answer or close it. With `closeLabel`, it shows content and has only a close button.

## Purpose

- A Dialog asks before an action that the user cannot undo, or asks for a small input that the action needs.
- Do not use a Dialog for a change of an agent. After the user accepts a change, no dialog asks again (A-1). An Undo is better than a question.
- The Dialog is a native `dialog` element that opens with `showModal()`. The browser makes the rest of the page inert and keeps the focus inside. This is the dialog pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA).
- The Dialog has `aria-labelledby` with the id of the title. With a `text`, it also has `aria-describedby` with the id of the text.
- The behaviour `dialogOpening` of the core package opens and closes it. A control with `data-ui-dialog-open` and the `id` of the Dialog opens it. That control has the `hidden` attribute until the behaviour binds. So no page shows a control that does nothing.
- One Dialog is open at a time. A Dialog never opens a second Dialog.
- The main button sends `confirm`. The page does the action. If the page calls `preventDefault()`, the Dialog stays open, for example while a field is invalid. The page then moves the focus to the first invalid [Field](Field.md) (Web Content Accessibility Guidelines (WCAG) 3.3.1).
- The cancel button and the Escape key send `dismiss`. The Dialog then closes.
- A click outside the Dialog does not close it, so the user does not lose an input.
- Enter in a one-line form field sends `confirm`, as the main button does. Enter in a form field of a Popover inside the Dialog sends nothing.
- A held Enter or Space does not send an event again. It also does not press the control that gets the focus back.
- After the Dialog closes, the focus is on the control that opened it (WCAG 2.4.3). A page that opens the Dialog from its own code calls `dialogOpening.openDialog(root)`. It calls `dialogOpening.closeDialog(root)` after it stopped `confirm`.
- When the browser closes the Dialog itself, for example on a second Back gesture, the Dialog also sends `dismiss`.
- `closeLabel` makes a Dialog that asks nothing, for example the details of an order (Q-8). It has one button at its top end, which sends `dismiss`. Enter in a form field then sends no event. The button stays in view while the content scrolls. When the content has a [Table](Table.md) with `stickyHead`, the content ends 13 px before the button. So the button covers no column.
- Before `open` was a prop, the HTML attribute `open` drew the Dialog in the flow of the page. It is now the prop, and the Dialog opens as a window over the page.
- `open` lets the page open and close the Dialog from its own state (Q-9). The Dialog still closes itself after an answer, so the page sets `open` to `false` after `confirm` and `dismiss`. In Svelte, `bind:open` does it. Without `bind:`, Svelte can give the old value again after a change of another prop, and the Dialog then opens again. In Astro, `open` opens the Dialog when its script starts, and a script then calls `dialogOpening.setOpen(root, isOpen)`.
- `wide` is for content that needs the space, such as a table (Q-10).
- The Dialog writes no `style` attribute and no inline event handler.
- Keyboard: when the Dialog opens, the focus moves to the first form field. With no form field, it moves to the main button, or to the close button. If `destructive` is `true`, it moves to the cancel button.
- Keyboard: Tab and Shift+Tab move through the controls of the Dialog only. Escape closes it.
- When the Dialog closes, the focus goes back to the control that opened it (WCAG 2.4.3). If that control is gone, the page moves the focus.
- Screen reader: it reads the role, the title and the text when the Dialog opens.
- On paper, a Dialog does not show. On a screen page with the print mode, it shows: a Dialog that is open and hidden would lock the page.
- The Dialog holds no fixed text. Each text comes from a prop or the slot.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `dialog` | `root` | The dialog itself |
| title | `h2` | `title` | The question, from the prop `title` |
| text | `p` | `text` | What happens after the answer, from the prop `text` |
| content | `div` around the default slot | `content` | More content, for example a [Field](Field.md). Only when the page fills the slot |
| actions | `div` | `actions` | The row of the 2 buttons. Not with `closeLabel` |
| close | A quiet [Button](Button.md) with the icon `dismiss` alone | The parts of that spec | Closes the Dialog. Only with `closeLabel`. It is first in the DOM, and the root has `data-close-only` |
| cancel | A quiet [Button](Button.md) | The parts of that spec | Closes the Dialog with no action |
| main | A seal [Button](Button.md) | The parts of that spec | Does the action |

- The Document Object Model (DOM) order is title, text, content, cancel, main. The buttons sit at the end side of the row.
- When the row is too narrow for the 2 labels, the buttons wrap. The main button stays last.
- When the content is higher than the viewport, the Dialog scrolls inside itself. The page behind it does not scroll.
- In a viewport that is too low for the question, the Dialog opens with the focused button in view. So the focus is always visible (WCAG 2.4.7). The screen reader reads the title and the text, and the user scrolls up to see them.
- The space between 2 fields in the slot is 21 px (K-4, L-3).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `id` | `string`, required | None | The `id` of the `dialog` element. The control that opens it names this `id` |
| `title` | `string`, required | None | The question or the action, such as "Delete the branch?" |
| `text` | `string` | No value | What happens after the answer |
| `confirmLabel` | `string` | No value | The label of the main button. It names the action, such as "Delete the branch". A Dialog needs it, or `closeLabel` |
| `cancelLabel` | `string` | No value | The label of the quiet button. It goes with `confirmLabel` |
| `closeLabel` | `string` | No value | The name of the one close button (Q-8). It takes the place of `confirmLabel` and `cancelLabel` |
| `destructive` | `boolean` | `false` | The user cannot undo the action. The first focus is then on the cancel button. The look does not change |
| `open` | `boolean` | No value | The page opens and closes the Dialog (Q-9). With no value, only a control or a script opens it |
| `wide` | `boolean` | `false` | 8 columns, and 672 px or more (Q-10) |

| Event | Payload | When |
|---|---|---|
| `confirm` | None | The user activates the main button. The page can cancel the event to keep the Dialog open |
| `dismiss` | None | The user activates the cancel button or the close button, or presses Escape. Not when the page closes it |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses an empty `id` or `title`. It refuses a Dialog with no button, and `closeLabel` together with `confirmLabel`, `cancelLabel` or `destructive`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | The browser does not show the `dialog` element (K-8) |
| open | The user opened it | The card of K-8 in the centre of the viewport, over the scrim of Q-4 |
| hover | The pointer is over the close button of `closeLabel` | Ink at 11% fades in over the surface, as a quiet Button (K-2, M-3) |
| pressed | The user holds the close button down | Ink at 15% over the surface (K-2) |
| print | The page prints | No Dialog, as each action of the page (C-8) |

- The other states are those of the buttons (K-2). The close button has the surface under its fill, so no text shows through it while the content scrolls.
- With `closeLabel`, the browser keeps a control that gets the focus 55 px below the top edge, so the close button does not cover it (WCAG 2.4.11).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | C-1, C-2, K-6 | The fill (Q-2) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The title and the text |
| `space.6` | `--ui-space-6` | 34 px | K-8 | The padding P |
| `space.4` | `--ui-space-4` | 13 px | K-8 | The title to the text |
| `space.5` | `--ui-space-5` | 21 px | K-8, L-3 | The text to the slot and to the actions, between 2 fields, and the least space to the edge of the viewport (Q-6) |
| `space.3` | `--ui-space-3` | 8 px | K-8, K-1 | Between the 2 buttons. From the close button to a control that gets the focus |
| `radius.dialog` | `--ui-radius-dialog` | 21 px | K-8, L-5 | The corners |
| `width.dialog` | `--ui-width-dialog` | 420 px | K-8 | The least width from 880 px |
| `width.measure` | `--ui-width-measure` | The measure of L-2 | L-2 | The largest width of the text, and the least width of a wide Dialog |
| `color.fill.quiet`, `color.fill.quiet-hover`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-hover`, `--ui-color-fill-quiet-pressed` | The quiet fill | K-1 | The close button, on `color.surface`, so no content shows through it |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.h3.*`, `type.body.*` | `--ui-type-h3-*`, `--ui-type-body-*` | The roles of T-2 | T-2 | The title and the text (Q-1) |
| `duration.enter`, `easing.enter`, `distance.enter` | `--ui-duration-enter`, `--ui-easing-enter`, `--ui-distance-enter` | 200 ms, 10 px | M-3 | The Dialog opens (Q-5) |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the fill of the close button |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The height of the close button, in the space that a scroll keeps above a control |
| `shadow.dialog` | `--ui-shadow-dialog` | 13 px down, 34 px blur, 16% black | L-4, K-8 | The shadow under the Dialog |
| `color.scrim` | `--ui-color-scrim` | Black at 34% in light mode and 55% in dark mode | C-10, S-3 | The layer between the page and the Dialog |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `dialog` with `showModal()`, `aria-labelledby` and `aria-describedby`. The browser gives the role, `aria-modal`, the inert page and the Escape key. The focus moves in, stays in and goes back (WCAG 2.1.2, 2.4.3). The quiet button is a visible way out. The page checks a legal, financial or data action before it does it (WCAG 3.3.4) |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). The pairs of the buttons are in the Button spec |
| DS-3 | The style uses only the variables of the section "Tokens". The width formula of Q-6 uses `--ui-width-dialog`, `--ui-space-*` variables and numbers of the grid |
| DS-4 | Dialog, destructive, actions, main and cancel are terms of the vocabulary |
| DS-5 | Each button and each control in the slot has its own 2 px ring in `color.focus` (L-4, K-2). A Dialog that scrolls does not cut the ring |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The Dialog rises 10 px as it fades in, and closes at once. The fill of the close button fades on hover. Reduced motion sets the duration to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ id: "send-report", title: "Send the report?", text: "The report goes to the 14 stores of the list.", confirmLabel: "Send the report", cancelLabel: "Cancel" }` | A question. The first focus is on the main button |
| `destructive` | `{ id: "delete-branch", title: "Delete the branch?", text: "The branch has 3 commits that are not merged.", confirmLabel: "Delete the branch", cancelLabel: "Cancel", destructive: true }` | A question before an action that the user cannot undo. The first focus is on the cancel button |
| `long` | `{ id: "delete-branches", title: "Delete each branch that has no open task in the last four weeks?", text: "The list has 14 branches. Each branch has commits that are not merged. You cannot get the commits back after this step.", confirmLabel: "Delete the 14 branches", cancelLabel: "Keep the branches", destructive: true }` | A long title, text and labels |
| `closeLabel` | `{ id: "about-prices", title: "How the prices work", text: "Each price has the tax in it. A store can set its own price for a week.", closeLabel: "Close" }` | The one close button, with the first focus |
| `wide` | `{ id: "about-orders", title: "How an order goes to a store", text: "The van takes the order at 7:00. The store gets a message when the van leaves, and one more when it is 15 minutes away.", closeLabel: "Close", wide: true }` | The wide size |
| `open` | `{ id: "keep-draft", title: "Keep the draft?", text: "You left the order of the store in Lund before you sent it.", confirmLabel: "Keep the draft", cancelLabel: "Leave it", open: true }` | A Dialog that the page opens |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `withField` | `{ id: "name-branch", title: "Name the branch", confirmLabel: "Make the branch", cancelLabel: "Cancel" }`, with one [Field](Field.md) in the slot | The first focus on the field |
| `mobile` | As `long`, in a viewport of 390 px | The width on a phone |
| `details` | A wide Dialog with `closeLabel` and a [Table](Table.md) in the slot | The state of the page opens it 3 times. The focus goes back each time |
| `closes` | As `default` | The 2 events, and the Dialog that closes |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the type role of the title. The guide uses 26 px in weight 500, the values of H3 | A: H3 with the element `h2`, because the Dialog is its own part of the page. B: H4, as the title of a card. Answered A, 2026-12-22 ("Accept recommended"): K-8 |
| Q-2 | K-8 gives no fill. The guide uses the fill of a card | A: `color.surface`, as a card. B: `color.page`. Answered A, 2026-12-22 ("Accept recommended"): K-8 |
| Q-3 | L-4 lets only a menu and a toast have a shadow. The guide gives the Dialog a shadow of 13 px and 34 px at 16% black, and no line | A: a shadow with a new token, and L-4 names the Dialog as a third exception. B: a 1 px line and no shadow. Answered A, 2026-12-22 ("Accept recommended"): `shadow.dialog` |
| Q-4 | No rule gives a scrim. S-3 forbids a blurred layer. The browser draws its own grey layer when the style gives none | A: a flat scrim with a new token for each mode, chosen on a review board. B: no scrim. Answered A, 2026-12-22 ("Accept recommended"): `color.scrim` (C-10). The owner still picks the 2 shares on the review board |
| Q-5 | M-3 gives no motion for a dialog | A: the motion of new content: it rises 10 px in 200 ms, and closes at once. B: the motion of a menu. C: no motion. Answered A, 2026-12-22 ("Accept recommended"): M-3 |
| Q-6 | K-8 gives "5 columns or less" and no pixel value. The guide draws 420 px. On a phone, 5 columns of 13 are too narrow | A: 5 columns of the grid of L-2, computed from the viewport. On the top bar step (880 px, Frame Q-2) the full width less 21 px at each side. B: a fixed width of 420 px. Answered A, 2026-12-22 ("Accept recommended"): K-8. The full width starts below 880 px, the step of the Frame. To confirm: from 880 px, the Dialog is 420 px wide or more, because 5 columns are only 279 px there |
| Q-7 | L-5 and K-8 name a sheet with the same corners. No rule says what a sheet is | A: no sheet in the first version. A phone shows the Dialog in the centre. B: on a phone, the Dialog sits at the bottom edge. Answered A, 2026-12-22 ("Accept recommended"): K-8 |
| Q-8 | Where is the close button of a Dialog that asks nothing? | Open. Option A, built until the owner answers: an icon at the top end, as in the window of a Figure. It stays in view while the content scrolls. Option B: a quiet button with its label in the row of the actions |
| Q-9 | Who closes a Dialog that the page opened with `open`? | Open. Option A, built: the Dialog closes itself, as before, and the page follows the event. Option B: the Dialog stays open until the page sets `open` to `false` |
| Q-10 | How wide is a wide Dialog? | Open. Option A, built: 8 columns of the grid of L-2, and 672 px (`width.measure`) or more. Option B: 1 fixed width |
