---
description: "A short message at the edge of the page after an action of the user, such as Link copied. It can have a button to undo the action. It is not for an error."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Toast

## Use it when

- An action is done and the page does not show it clearly, such as "Link copied".
- The user can undo the action. Give an `actionLabel`, such as "Undo".

## Use something else when

- The action failed: use an ErrorNote. It stays in its place on the page.
- The user must answer first: use a Dialog.
- The text is a part of the page: use a Callout.
- The state lasts, and the user must see it from each page: use a StatusBar.

## Needs

- 1 empty Toast at the end of the page, with only `closeLabel`. All messages use it.
- A script that calls `toastMessages.showToast(element, { message, actionLabel })` of `@odere-pro/ui-components-kit-core`.
- A listener for the event `action` that does the undo. The Toast only closes.

## Slots

- `buttonIcon`: the icon of the action, such as `arrowUndo16` of `@odere-pro/ui-components-kit-icons` with `set:html`.

## Accessibility

- A screen reader reads the message, and the focus does not move.
- The message stays until the user closes it or a new message comes. So no user loses the undo to a time limit.
- Put the undo in another place on the page too. A new message takes the place of the old one.

## Mistakes

- A script that adds the Toast to the page with its message. A screen reader can miss it, so render the empty Toast first.
- 2 Toasts on 1 page. They have the same place, so 1 covers the other.
- A Toast while a Dialog is open. It is behind the Dialog, and the user cannot use it. Close the Dialog first.
- An `actionLabel` with no `message`. The build stops.
