---
description: "A button that opens a short list of actions, for the actions that have no place of their own on the page."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Menu

## Use it when

- An item has 2 or more actions that the user needs only at times: copy, pin and delete.
- A row or a card has no space for a button for each action. Set `iconAlone` and fill the slot `icon`.

## Use something else when

- There is 1 action, or an action that the user needs often: use a Button.
- The entries go to other pages: use an AppNav or a Link.
- The user picks a value: use a Select.
- The actions are those of the full app, and the user finds them by name: use a SearchDialog.

## Needs

- A listener for the event `choose` that does the action. `event.detail.value` is the `value` of the entry.

## Slots

- `icon`: the icon of the button. Use a string of `@odere-pro/ui-components-kit-icons` with `set:html`.

## Accessibility

- `label` is always the name of the button, also with `iconAlone`. Name the item: "More actions of the run".
- The arrow keys, Home, End and the first letter move through the entries. Escape closes the list.
- The focus is back on the button before `choose` goes out. A Dialog that you open there gives the focus back to it.

## Mistakes

- `iconAlone` with an empty slot `icon`. The button then shows its label.
- An `icon` that the library does not have. The build stops. The names have an underscore, such as `chat_multiple`.
- Fewer than 2 items, or 2 items with the same `value`. The build stops.
- A delete with no question. Open a Dialog with `destructive` in the listener.
