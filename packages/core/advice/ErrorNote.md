---
description: "An error at the place where it happened: what went wrong, what the user can do, and an optional button to try again. It stays until the problem is solved."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ErrorNote

## Use it when

- A view, a run or a request failed, and the user must know it, such as "The orders did not load".
- The error stays on the page until the user solves it.

## Use something else when

- A value of a form is wrong: use the prop `message` of the Field.
- The list loaded and has no rows: use an EmptyState.
- The text is a warning before a step: use a Callout.
- The message confirms an action: use a Toast.
- A form has several errors: use an ErrorSummary, and show each one at its field.
- The fault is of a part of the app, and it matters on each page: show it in a StatusBar too.
- The text is more detail, not an error: use a Disclosure.
- The user wrote the text in a chat: use a ChatBubble.

## Needs

- With `buttonLabel`, a listener for the event `retry` that starts the work again. The button only sends the event.

## Slots

- `buttonIcon`: an icon of 16 px in the button. It shows only with `buttonLabel`.

## Accessibility

- A screen reader reads the word, the message and the detail. The button has the message as its description.
- The ErrorNote is not a live region. When a script adds it later, put it in an element with `role="alert"`.

## Mistakes

- A message with no next step, such as "The request failed". Add what the user can do.
- An `errorLabel` with no full stop. The word and the message then run together: write "Error.".
- A code or a log in `message`. Put one short fact in `detail`.
- A Toast for a failure. The next message takes its place.
