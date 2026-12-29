---
description: "A question or a form of 1 or 2 values on top of the page, that the user must answer before the work goes on. The page behind it is not in use."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Dialog

## Use it when

- An action deletes or changes something, such as an order, and the user cannot undo it. Set `destructive`.
- The user gives 1 or 2 values before an action, such as a name.
- The user reads the details of 1 thing and goes back, such as the items of an order. Set `closeLabel` in place of `confirmLabel` and `cancelLabel`, and `wide` for a table.

## Use something else when

- The user can undo the action: do it, and show a Toast with an undo button.
- The message needs no answer: use a Toast or a Callout.
- The user picks 1 action from a list: use a Menu.
- The form is long: give it a page of its own.
- The user must still use the page behind it: use a Popover.
- An agent plans a change, and the user reads the diff first: use a ChangePreview.
- The user writes to an agent: use a Composer.

## Needs

- A control that opens it: a Button with the attribute `data-ui-dialog-open` and the `id` of the Dialog. A script can call `dialogOpening.openDialog(element)` of `@odere-pro/ui-components-kit-core`.
- In place of a control, your page can hold the state in `open`. The Dialog closes itself, so set `open` to `false` after `confirm` and `dismiss`.
- A listener for the event `confirm` that does the action. The Dialog only asks.

## Slots

- `default`: the fields of a short form, or the content of a Dialog with `closeLabel`, under the text.

## Accessibility

- The focus goes into the Dialog when it opens, and back to the control when it closes.
- With `destructive`, the first focus is on the cancel button.
- Give each field in the slot a label.

## Mistakes

- A `confirmLabel` such as "Yes". Name the action: "Delete the run".
- `open` that stays `true` after the Dialog closed. The next `true` is no change, so the Dialog does not open again.
- `closeLabel` on a form. The user then has no button that sends it.
- A Dialog for each small action. The user stops to read them.
- A wrong value in the form that closes the Dialog. Call `event.preventDefault()` in the listener of `confirm` to keep it open.
- A Toast while a Dialog is open. It is behind the Dialog, and a screen reader does not read it.
