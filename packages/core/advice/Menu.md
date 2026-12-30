---
description: "A button that opens a short list of actions for 1 item, such as copy, pin and delete. A Popover opens a panel with any other content."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Menu

## Use it when

- An item has 2 or more actions that the user needs only at times, such as copy, pin and delete.
- A row or a card has no space for a button for each action. Set `iconAlone` and fill the slot `icon`.
- The user changes how a part shows, such as the order of a list. Give the entries the same `set`, such as "Order". Set `current` on the entry that applies now, and move it after `choose`.

## Use something else when

- There is 1 action, or an action that the user needs often: use a Button.
- The entries go to other pages: use an AppNav or a Link.
- The user picks a value in a form: use a Select.
- The actions are those of the full app, and the user finds them by name: use a SearchDialog.
- Up to about 5 actions have space next to each other: use a ButtonGroup.
- The panel holds a form or details: use a Popover.
- The label shows a text in its place in the page: use a Disclosure.
- The list holds the sections of a part: use a PartMenu.
- The chips show fewer rows of a table: use a FilterBar.

## Needs

- A listener for the event `choose` that does the action. `event.detail.value` is the `value` of the entry.

## Slots

- `icon`: the icon of the button. Use a string of `@odere-pro/ui-components-kit-icons` with `set:html`.

## Accessibility

- `label` is always the name of the button, also with `iconAlone`. Name the item: "More actions of the run".
- The arrow keys, Home, End and the first letter move through the entries. Escape closes the list.
- The focus is back on the button before `choose` goes out. A Dialog that you open there gives the focus back to it.
- In a `set`, a screen reader reads each entry as 1 choice, tells if it is on and reads the name of the set.
- With no `set`, the `current` entry has `aria-current`. Not each screen reader reads it, so say the choice in another place too, such as the label of the button. It goes past a `divider`.

## Mistakes

- A `divider` between each 2 entries. Use 1 or 2 lines, for example above a delete.
- 1 choice of 2 or more with `current` and no `set`. A screen reader then reads the choices as actions.
- `iconAlone` with an empty slot `icon`. The button then shows its label.
- An `icon` that the library does not have. The build stops. The names have an underscore, such as `chat_multiple`.
- Fewer than 2 items, or 2 items with the same `value`. The build stops.
- A delete with no question. Open a Dialog with `destructive` in the listener.
