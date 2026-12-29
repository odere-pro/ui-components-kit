---
description: "A control that starts an action on the page, such as save, delete, run or open a Dialog. To go to another page, use a Link."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Button

## Use it when

- The user starts an action on the page, such as save, run or delete.
- The user turns a choice on or off. Set `pressed` to its state.
- The user opens and closes a part of the page. Set `aria-expanded` to its state: the Button has the ink fill while the part is open.
- The user sends a form. Put the Button in the `form` and set `submit`.
- The app needs time to send. Give the words for that time in `sendingLabel`, such as "Saving the order", and set `sending` until the answer comes.
- The page opens a Dialog. Give the Button the attribute `data-ui-dialog-open` with the `id` of the Dialog.

## Use something else when

- The user goes to another page: use a Link.
- The user copies a text: use a CopyButton. It tells the user the result.
- The user picks from a list of actions: use a Menu.
- 2 or more buttons belong together: put them in a ButtonGroup.
- The user turns an option of a form on or off: use a Checkbox.
- The user picks 1 answer of a form: use an OptionGroup.
- The user copies a command in a sentence: use an InlineCommand.
- The user changes the dark and the light mode: use a ModeSwitch.
- The page shows the keys of an action: use a Kbd.
- The user moves through the pages of a list: use a Pager.

## Slots

- `default`: an icon before the label. Use a string of `@odere-pro/ui-components-kit-icons` with `set:html`.
- `labelContent`: a label with more than 1 text style. Give the same words in `label`.

## Needs

- To show the words with no new page, call `buttonSending.setSending(button, true)` of `@odere-pro/ui-components-kit-core`, and then `false`. In the event `submit`, `event.submitter` is the Button.

## Accessibility

- `label` is always the accessible name, also with `iconAlone`.
- With `submit`, a press and Enter in a field send the form. The browser first checks the required fields. Listen to `submit` on the `form`, not to `click`.
- With `sending`, the Button keeps the focus and ignores each press, so the form goes out only once. Tell the result in a Toast.
- Without `submit`, the Button never sends a form.
- A disabled Button takes no focus. Tell the reason in a text near it.

## Mistakes

- More than 1 `seal` on a page. The seal marks the one main action, so the other buttons stay quiet.
- A label that does not name the action, such as "OK". Write "Save the name".
- `submit` together with `pressed`, `current` or the variant `chip`. The build stops.
- `sending` with no `sendingLabel`, or `sendingLabel` with `pressed`, `iconAlone` or the variant `chip`. The build stops.
- `disabled` while the app sends. The Button loses the focus, and nobody hears why.
- `seal` together with `pressed` or with the variant `chip`. The build stops.
- `aria-expanded` together with `pressed`. A screen reader then reads 2 states for 1 press.
