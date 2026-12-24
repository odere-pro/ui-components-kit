---
description: 'The spec of the Toast: a short message after an action of the user, with a state mark and one optional quiet button such as Undo.'
tags: [spec, component]
timestamp: 2026-12-22T12:46:00Z
---

# Toast

Bottom line: a Toast is a short message after an action of the user, such as "Run stopped". It can have one quiet button, such as Undo. It never takes the focus.

## Purpose

- The Toast confirms that an action is done, and gives the user the way back (K-4).
- Do not use it for a failure. An [ErrorNote](ErrorNote.md) stays in its place on the page. Do not use a Toast for a text that the user must read.
- The page renders one Toast at the end of the page, with no message. It is a region with `role="status"`. So a screen reader reads each new message, and the focus does not move (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- The behaviour `toastMessages` of the core package puts a message in the region: the page calls `toastMessages.showToast(root, { message, actionLabel })`. The function `toastMessages.closeToast(root)` takes it away with no event. A new message takes the place of the old one. The library shows one message at a time.
- The message stays until the user closes it, uses its button, or a new message comes. So no user loses the Undo to a time limit (WCAG 2.2.1, Q-1).
- The Undo must also be in another place on the page, because a Toast can go away.
- The Toast writes no `style` attribute and no inline event handler.
- Keyboard: the region is last in the Document Object Model (DOM) order, so Shift+Tab from the end of the page gets to its buttons. The focus never moves to it by itself.
- When the close button or the action closes the Toast, the focus goes back to the element that had it before. If that element is gone, the page moves the focus (WCAG 2.4.3).
- While a message shows, the behaviour adds the height of the Toast to the scroll padding and to the end of the page. So the Toast never covers a control that has the focus (WCAG 2.4.11). If the new Toast covers the focused control, the page scrolls until the control is free.
- When a new message has no action and the focus was on the action, the focus moves to the close button.
- A held Enter does not press the control that gets the focus back.
- Limit: do not show a Toast while a [Dialog](Dialog.md) stays open. The page behind the Dialog is inert. So a screen reader does not read the message, and no user can press Undo or close the Toast. The page does one of these:
  - If the action is done, let the Dialog close, and show the Toast then. A call of `showToast` in the listener of `confirm` is in time, because the Dialog closes before the message goes into the region.
  - If the page keeps the Dialog open with `preventDefault()`, call `dialogOpening.closeDialog(root)` first, and then `toastMessages.showToast()`.
  - If the Dialog must stay open, write the message in its slot, in an element with `role="status"` that is there from the start. For a wrong value, use the message of the [Field](Field.md).
- Screen reader: it reads the message when it comes. The buttons are outside the text that the region reads.
- In print, a Toast does not show.
- The Toast holds no fixed text. Each text comes from the page.

## Anatomy

| Part    | Element                                      | `data-part`            | Definition                                                                                                  |
| ------- | -------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| root    | `div`                                        | `root`                 | The card. With no message, it has no fill, no edge and no size, and its buttons have the `hidden` attribute |
| mark    | `span` with `aria-hidden="true"`             | `mark`                 | The square of 5 px in the colour of the state done                                                          |
| message | `div` with `role="status"`                   | `message`              | The message                                                                                                 |
| actions | `div`                                        | `actions`              | The row of the 2 buttons                                                                                    |
| action  | A quiet [Button](Button.md)                  | The parts of that spec | The one action, such as Undo. Only with `actionLabel`                                                       |
| close   | A quiet [Button](Button.md) with `iconAlone` | The parts of that spec | Closes the Toast (Q-1)                                                                                      |

- The region `role="status"` is in the page before the first message. So the card never has the `hidden` attribute: a screen reader does not read a region that was not there.
- The parts are in one row. When the row is too narrow, the buttons go under the text.
- A long message wraps. The mark stays on its first line. When the card is higher than the viewport less 21 px at each end, it scrolls inside itself (WCAG 1.4.10).
- The slot `buttonIcon` holds the icon of the action, for example the arrow of Undo. It shows with each action.

## Props

| Prop          | Values             | Default  | Definition                                                              |
| ------------- | ------------------ | -------- | ----------------------------------------------------------------------- |
| `message`     | `string`           | No value | The message. With no value, the card does not show                      |
| `actionLabel` | `string`           | No value | The label of the action, such as "Undo". With no value, no action shows |
| `closeLabel`  | `string`, required | None     | The label of the button that closes the Toast                           |

| Event     | Payload | When                                                 |
| --------- | ------- | ---------------------------------------------------- |
| `action`  | None    | The user activates the action. The Toast then closes |
| `dismiss` | None    | The user closes the Toast                            |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses an empty `closeLabel`. An `actionLabel` with no `message` shows nothing.

## States

| State | When it applies     | Look and rule                                                                        |
| ----- | ------------------- | ------------------------------------------------------------------------------------ |
| empty | There is no message | The card does not show (K-4)                                                         |
| open  | There is a message  | A card with a 1 px line and a soft shadow (K-4). It rises 10 px as it fades in (M-3) |
| print | The page prints     | No Toast (C-8)                                                                       |

- The states of the buttons are in the Button spec (K-2).

## Tokens

The component style reads only `--ui-*` variables.

| Token path                                         | Variable                                                          | Value                            | Rule          | Use                                                                                             |
| -------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------- | ------------- | ----------------------------------------------------------------------------------------------- |
| `color.surface`                                    | `--ui-color-surface`                                              | The card ground                  | K-4, C-1, C-2 | The fill                                                                                        |
| `border.width`, `color.line`                       | `--ui-border-width`, `--ui-color-line`                            | 1 px                             | K-4, L-4      | The line around the card                                                                        |
| `color.text`                                       | `--ui-color-text`                                                 | Ink in each mode                 | C-1, C-2      | The message                                                                                     |
| `color.agent.done`                                 | `--ui-color-agent-done`                                           | The colour of the state done     | C-4           | The mark (Q-3)                                                                                  |
| `radius.large`                                     | `--ui-radius-large`                                               | 13 px                            | L-3, L-5      | The corners                                                                                     |
| `space.5`                                          | `--ui-space-5`                                                    | 21 px                            | L-3           | The padding at the start side, and the space to the edge of the viewport (Q-2)                  |
| `space.3`                                          | `--ui-space-3`                                                    | 8 px                             | L-3           | The padding on the other sides, and between the 2 buttons. The line is around the padding (L-4) |
| `space.4`                                          | `--ui-space-4`                                                    | 13 px                            | L-3           | Between the mark, the text and the buttons, also when the buttons go under the text             |
| `space.2`                                          | `--ui-space-2`                                                    | 5 px                             | K-3           | The size of the mark                                                                            |
| `height.control`                                   | `--ui-height-control`                                             | 34 px                            | L-3           | The mark and the first line sit in the middle of this height                                    |
| `space.9`                                          | `--ui-space-9`                                                    | 144 px                           | L-1           | The width of the text at which the buttons go under it                                          |
| `width.measure`                                    | `--ui-width-measure`                                              | The measure of L-2               | L-2           | The largest width of the text, and of the card from 880 px                                      |
| `type.body.*`                                      | `--ui-type-body-*`                                                | 16 px on 26 px                   | T-2           | The message                                                                                     |
| `duration.enter`, `easing.enter`, `distance.enter` | `--ui-duration-enter`, `--ui-easing-enter`, `--ui-distance-enter` | 200 ms, 10 px                    | M-3           | The Toast comes in. It goes at once                                                             |
| `shadow.soft`                                      | `--ui-shadow-soft`                                                | 8 px down, 21 px blur, 12% black | K-4, L-4      | The shadow under the card                                                                       |

## Design rules

| ID   | How the component meets the rule                                                                                                                                                                                                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DS-1 | A region with `role="status"` that is on the page from the start (WCAG 4.1.3). Native buttons. The focus does not move to the Toast. There is no time limit (WCAG 2.2.1). The page keeps free space for the Toast, so it does not cover the focused control (WCAG 2.4.11) |
| DS-2 | `color.text` on `color.surface`: 16.29 and 15.12 to 1 (C-5). The mark is decoration, as the mark of a Badge (C-6). It has 2.85 to 1 on the light surface and 4.84 to 1 on the dark surface                                                                                |
| DS-3 | The style uses only the variables of the section "Tokens".                                                                                                                                                                                                                |
| DS-4 | Toast, action and mark are terms of the vocabulary ([Q-5](#questions-to-the-owner))                                                                                                                                                                                       |
| DS-5 | Each button has its own 2 px ring in `color.focus` (L-4, K-2)                                                                                                                                                                                                             |
| DS-6 | Each button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8                                                                                                                                                                              |
| DS-7 | The Toast rises 10 px as it fades in. Reduced motion sets the duration to 0 s (M-5)                                                                                                                                                                                       |

## Fixtures

| Fixture       | Props                                                                                                                                    | What it shows                             |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `default`     | `{ message: "Run stopped", actionLabel: "Undo", closeLabel: "Close" }`                                                                   | A message with an action                  |
| `empty`       | `{ closeLabel: "Close" }`                                                                                                                | The region with no message. Nothing shows |
| `messageOnly` | `{ message: "Link copied", closeLabel: "Close" }`                                                                                        | A message with no action                  |
| `long`        | `{ message: "The agent put back the 14 lines of the weekly report that you rejected before", actionLabel: "Undo", closeLabel: "Close" }` | A message that wraps                      |

## Questions to the owner

| ID  | Question                                                                                                          | Options                                                                                                                                                                                                                                                                                                         |
| --- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q-1 | No rule says how long a Toast stays. The guide shows no button to close it                                        | A: it stays until the user closes it or a new message comes, and it has a quiet button to close. B: it goes after a fixed time, and stops the time while the pointer or the focus is in it. Answered A, 2026-12-22 ("Accept recommended"): K-4, because a time limit on Undo fails WCAG 2.2.1 for a slow reader |
| Q-2 | No rule gives the place on the page or the space to its edge                                                      | A: the bottom of the viewport at the start side, 21 px from each edge. On a phone, the full width less 21 px at each side. B: the bottom at the centre. Answered A, 2026-12-22 ("Accept recommended"): K-4. The full width starts below 880 px, the step of the Frame                                           |
| Q-3 | The guide shows a mark in the colour of the state done. C-4 gives this colour to the state of an agent            | A: the mark, always in the colour of the state done, because a Toast only confirms. B: no mark. Answered A, 2026-12-22 ("Accept recommended"): K-4                                                                                                                                                              |
| Q-4 | No token gives the soft shadow                                                                                    | See [Menu](Menu.md) Q-1. Answered A, 2026-12-22 ("Accept recommended"): `shadow.soft` for both                                                                                                                                                                                                                  |
| Q-5 | K-4 uses the word toast. The approved vocabulary for UI elements does not allow it and has "notification message" | A: the name Toast, and the word goes into `ste_keep` of `devkit.toml`. B: the name Notification, and K-4 changes. Answered A, 2026-12-22 ("Accept recommended"): the word is in the vocabulary and in `ste_keep`                                                                                                |
