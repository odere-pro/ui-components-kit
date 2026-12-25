---
description: "A control that starts an action on the page: save, delete, run, open a dialog."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Button

## Use it when

- The user starts an action on the page, such as save, run or delete.
- The user turns a choice on or off. Set `pressed` to its state.
- The page opens a Dialog. Give the Button the attribute `data-ui-dialog-open` with the `id` of the Dialog.

## Use something else when

- The user goes to another page: use a Link.
- The user copies a text: use a CopyButton. It tells the user the result.
- The user picks from a list of actions: use a Menu.
- 2 or more buttons belong together: put them in a ButtonGroup.

## Slots

- `default`: an icon before the label. Use a string of `@odere-pro/ui-components-kit-icons` with `set:html`.
- `labelContent`: a label with more than 1 text style. Give the same words in `label`.

## Accessibility

- `label` is always the accessible name, also with `iconAlone`.
- The Button never submits a form. Listen to `click`, or call `form.requestSubmit()`.
- A disabled Button takes no focus. Tell the reason in a text near it.

## Mistakes

- More than 1 `seal` on a page. The seal marks the one main action, so the other buttons stay quiet.
- A label that does not name the action, such as "OK". Write "Save the name".
- `seal` together with `pressed` or with the variant `chip`. The build stops.
