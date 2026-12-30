---
description: "The spec of the Menu: a button that opens a short list of actions, with the keyboard use of the menu button pattern."
tags: [spec, component]
timestamp: 2026-12-22T12:44:00Z
---

# Menu

Bottom line: a Menu is a quiet button that opens a short list of actions. The user picks one action, and the list closes.

## Purpose

- The Menu holds the actions that have no place on the page, for example copy, pin and delete.
- Do not use it for links to pages. The [AppNav](AppNav.md) shows them. Do not use it to choose a value in a form. The [Select](Select.md) does that.
- A Menu and a [Toast](Toast.md) share the look of K-4 only. Their use, their focus and their role are different, so they are 2 components.
- The Menu follows the menu button pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA).
- The trigger is a quiet [Button](Button.md) with `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`.
- The list has `role="menu"` and `aria-labelledby` with the id of the trigger. Each entry is a native `button` with `role="menuitem"` and `tabindex="-1"`.
- The behaviour `menuList` of the core package owns the open state. The trigger has the `hidden` attribute until the behaviour binds.
- `divider` puts a line above an entry, for example above an action that the user cannot undo (Q-9). The line has `role="separator"`, and the arrow keys go past it.
- `current` marks the entry that applies now, for example the order of a list (Q-10). A press still sends `choose`. The page then gives the new `current`. In a form, use a [Select](Select.md).
- `set` names the set of choices that an entry belongs to, such as "Order" (Q-10). The entries of a set have `role="menuitemradio"` and `aria-checked`, in a `div` with `role="group"` and the name of the set. The name does not show. A screen reader reads it.
- Each set has 1 current entry or none. A menu can hold 2 or more sets, and actions with no set. An action with `current` has `aria-current="true"`. Give the entries a `set` when the user picks 1 of them.
- The list opens under the trigger, at its start side. If no space is below, it opens above. It stays 8 px or more inside the viewport. A list that is too high scrolls inside itself, and a long label wraps.
- The list closes when the user picks an entry, presses Escape, presses Tab, or clicks outside it. It also closes when the focus goes to another part, for example with a voice command.
- The focus is on the trigger before `choose` goes out. So a Dialog that the page opens gives the focus back to the trigger (Web Content Accessibility Guidelines (WCAG) 2.4.3).
- The list is a native popover, so it is on top of each other part of the page, and no parent cuts it.
- The Menu writes no `style` attribute and no inline event handler. The behaviour sets the place of the list with a property of the element.
- In print, the Menu does not show.
- The Menu holds no fixed text. Each text comes from a prop.

Keyboard:

| Control | What the user presses | What happens |
|---|---|---|
| The trigger | Enter, Space or Down Arrow | The list opens, and the focus moves to the first entry |
| The trigger | Up Arrow | The list opens, and the focus moves to the last entry |
| An entry | Down Arrow or Up Arrow | The focus moves to the next or the previous entry, and goes round at the end |
| An entry | Home or End | The focus moves to the first or the last entry |
| An entry | A letter | The focus moves to the next entry that starts with the letter |
| An entry | Enter or Space | The list closes, the focus goes back to the trigger, and then the entry sends `choose`. On a disabled entry, nothing happens |
| An entry | Escape | The list closes, and the focus goes back to the trigger |
| An entry | Tab | The list closes, and the focus moves on from the trigger |

- Screen reader: it reads the label of the trigger, that it opens a menu, and if the menu is open. Then it reads each entry and its place in the list. For a choice, it also reads the name of the set and if the choice is on.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the trigger and the list |
| trigger | A quiet [Button](Button.md) | The parts of that spec | Opens the list |
| list | `div` with `role="menu"` and `popover="manual"` | `list` | The card with the entries |
| entry | `button` with `role="menuitem"`, or `role="menuitemradio"` in a set | `entry` | One action or one choice: an optional icon and a label |
| set | `div` with `role="group"` and `aria-label` | `set` | The entries of 1 set of choices. It has no look of its own |
| divider | `div` with `role="separator"` | `divider` | The line above an entry with `divider` |
| check | `span` | `check` | The icon `checkmark` at the end of the current entry |

- The Menu has the slot `icon` for the icon of the trigger, as the Button.
- A long label wraps inside the entry. The entry then grows from its least height of 34 px.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The label of the trigger |
| `iconAlone` | `boolean` | `false` | The trigger shows only the icon of the slot, 34 by 34 px. A screen reader reads the label (Q-7) |
| `items` | Array of `{ value, label, icon, disabled, divider, current, set }`, required | None | The entries, in their order. 2 or more |
| `items[].value` | `string`, required | None | The action, for the page |
| `items[].label` | `string`, required | None | The visible text |
| `items[].icon` | `string` | No value | The name of an icon of M-2 |
| `items[].disabled` | `boolean` | No value | The user cannot use the entry now. It has `aria-disabled="true"` and keeps its place in the arrow order |
| `items[].divider` | `boolean` | No value | A line above the entry. On the first entry, it shows nothing (Q-9) |
| `items[].current` | `boolean` | No value | The entry applies now (Q-10). 1 entry or none in each set, and 1 or none outside the sets |
| `items[].set` | `string` | No value | The name of the set of choices, for a screen reader (Q-10). The entries of a set are next to each other |

| Event | Payload | When |
|---|---|---|
| `choose` | `{ value }` | The user picks an entry that is not disabled |

- The event is a Document Object Model (DOM) `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses a set with its entries in 2 places, a set with a `divider` on an entry after its first one, and 2 current entries in 1 set or outside the sets.
- Core refuses less than 2 entries, 2 entries with the same `value`, and an entry with an empty `value` or `label`. The Astro component refuses the name of an icon that `@odere-pro/ui-components-kit-icons` does not have.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | Only the trigger shows, as a quiet button (K-1) |
| open | The user opened the list | The list grows from 92% and 6 px lower (M-3). The card has a 1 px line and a soft shadow (K-4). The trigger has the ink fill (K-1, Q-8) |
| hover | The pointer is over an entry | Ink at 7% fades in (K-4, M-3) |
| focus-visible | An entry has the keyboard focus | The 2 px ring in `color.focus`, inside the edge of the entry (L-4, Q-3) |
| pressed | The user holds an entry down | Ink at 15% (K-4). While the focus ring shows, ink at 7%, so the ring keeps 3:1 (L-4) |
| current | The entry has `current` | The label has the weight 500, as in the [AppNav](AppNav.md). The icon `checkmark` is at the end, in the text colour (K-4) |
| disabled | The entry has `disabled` | The icon and the label have 40% opacity, no pointer (K-2). The focus ring keeps its full colour, because the user can reach the entry |
| print | The page prints | No Menu (C-8) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | K-4, C-1, C-2 | The fill of the list |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px | K-4, L-4 | The line around the list, and the line above an entry |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label of an entry |
| `color.muted` | `--ui-color-muted` | The muted ink | M-1 | The icon of an entry |
| `color.fill.quiet`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-pressed` | Ink at 7% and 15% | K-4 | The fill of an entry under the pointer and pressed (Q-4) |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px in | L-4 | The focus ring |
| `radius.large` | `--ui-radius-large` | 13 px | L-3, L-5 | The corners of the list |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of an entry |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The least height of an entry |
| `space.2` | `--ui-space-2` | 5 px | L-1 | The padding of the list (Q-2), and the space above and below a line |
| `space.3` | `--ui-space-3` | 8 px | L-3, L-1 | The padding of an entry, the icon to the label, the trigger to the list, and the least space to the edge of the viewport (Q-2) |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon of an entry |
| `type.label.weight` | `--ui-type-label-weight` | 500 | T-2 | The label of the current entry |
| `type.body.*` | `--ui-type-body-*` | 16 px on 26 px | T-2 | The label of an entry |
| `duration.menu`, `easing.menu`, `distance.menu`, `scale.menu` | `--ui-duration-menu`, `--ui-easing-menu`, `--ui-distance-menu`, `--ui-scale-menu` | 450 ms, 6 px, 92% | M-3 | The list opens. It closes at once |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3, K-2 | The fade of the fill |
| `shadow.soft` | `--ui-shadow-soft` | 8 px down, 21 px blur, 12% black | K-4, L-4 | The shadow under the list |
| `space.9` | `--ui-space-9` | 144 px | K-4 | The least width of the list (Q-5) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The menu button pattern: `aria-haspopup`, `aria-expanded`, `role="menu"`, and `role="menuitem"` or `role="menuitemradio"` on native `button` elements, with one place in the Tab order (WCAG 2.1.1, 4.1.2). Escape closes the list and gives the focus back (WCAG 2.4.3). The focused entry is never under another part (WCAG 2.4.11) |
| DS-2 | `color.text` on `color.surface`: 16.29 and 15.12 to 1. `color.text` on the quiet fill of the surface: 14.04 and 12.46 to 1. The muted icon on that fill: 4.84 and 4.20 to 1, and it needs 3 to 1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". |
| DS-4 | Menu, trigger, list, entry, open and closed are terms of the vocabulary |
| DS-5 | The trigger has the ring of the Button. An entry has its 2 px ring inside its edge, so the list does not cut it (Q-3) |
| DS-6 | The trigger and each entry are 34 px high (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The list opens with the motion of a menu. Reduced motion sets the durations to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "More", items: [{ value: "copy", label: "Copy the link", icon: "link" }, { value: "pin", label: "Pin the run", icon: "pin" }, { value: "delete", label: "Delete the run", icon: "delete" }] }` | 3 entries with icons |
| `disabled` | `{ label: "More", items: [{ value: "copy", label: "Copy the link", icon: "link" }, { value: "delete", label: "Delete the run", icon: "delete", disabled: true }] }` | An entry that the user cannot use now |
| `iconAlone` | `{ label: "More actions of the run", iconAlone: true, items: … }`, with the entries of `default` and an icon in the slot | A trigger with an icon alone |
| `divider` | As `default`, with `divider: true` on the last entry | The line above the last entry |
| `current` | `{ label: "Order of the list", items: [{ value: "newest", label: "Newest first", current: true }, { value: "store", label: "By store" }, { value: "total", label: "By total" }] }` | The current entry |
| `sets` | `{ label: "View of the orders", items: [{ value: "newest", label: "Newest first", set: "Order", current: true }, { value: "total", label: "By total", set: "Order" }, { value: "all", label: "All stores", set: "Stores", divider: true }, { value: "own", label: "Only your store", set: "Stores", current: true }, { value: "copy", label: "Copy the list", icon: "copy", divider: true }] }` | 2 sets of choices and an action |
| `long` | `{ label: "More", items: [{ value: "report", label: "Send the weekly report of each store to the team", icon: "share_ios" }, { value: "stop", label: "Stop", icon: "stop" }] }` | A label that wraps |

- The stories show each fixture open. The story `Closed` shows the trigger alone, after the user picked an entry.
- The tests check the trigger in each library (Q-8). It has the ink fill while the list is open. It has the quiet fill after a choice, Escape or a press outside.
- The story `AtTheEnd` shows a list with no space below it and no space at its end side.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-4 and L-4 ask for "a soft shadow". No rule and no token gives its values. The guide uses 8 px down, 21 px blur and 12% black in the card, and 8% ink in the motion sample | A: one shadow token for the Menu and the [Toast](Toast.md): 8 px, 21 px, 12% black. B: 8% ink. C: a review board, also for the shadow of the [Dialog](Dialog.md). Answered A, 2026-12-22 ("Accept recommended"): `shadow.soft` |
| Q-2 | L-3 gives a popover a padding of 21 px, and a control a padding of 13 px. The guide draws 5 px in the list and 8 px in an entry, and 8 px from the trigger to the list | A: the values of the guide, with a row for a menu in L-3. B: the values of L-3. Answered A, 2026-12-22 ("Accept recommended"): the 2 rows of a menu in L-3 |
| Q-3 | L-4 puts the focus ring 2 px outside the edge. In the list, the padding is 5 px, so the ring of 4 px fits, but it touches the next entry | A: the ring inside the edge of the entry, as in a side slot of a frame. B: the ring outside. Answered A, 2026-12-22 ("Accept recommended"): L-4 |
| Q-4 | K-2 gives ink at 11% for the hover of a quiet button. An entry has no fill at rest. The guide uses 7% | A: 7% on hover, because the entry starts with no fill. B: 11%. Answered A, 2026-12-22 ("Accept recommended"): K-4 |
| Q-5 | No rule gives the width. The guide has 233 px in one place and 189 px in another | A: the width of the longest label, with 144 px (`space.9`) as the least width. B: a fixed width of 233 px. Answered A, 2026-12-22 ("Accept recommended"): K-4 |
| Q-6 | No rule says how an action that the user cannot undo looks in the list | A: the same look, last in the list. The page asks with a [Dialog](Dialog.md) or gives an Undo. B: the error colour on the icon. Answered A, 2026-12-22 ("Accept recommended"): K-4. A state colour shows the state of an agent (C-4) |
| Q-7 | A Menu often has a trigger with an icon alone. The [Button](Button.md) always shows its label | See [Composer](Composer.md) Q-1. Answered A, 2026-12-22 ("Accept recommended"): the Button has the prop `iconAlone` |
| Q-8 | The trigger had the same look with the list open and closed | A: the ink fill of K-1 while the list is open. B: the quiet fill. Answered A, 2026-12-27: "all toggle buttons must have toggle state", with the option "Ink fill when on" |
| Q-9 | How does a line between 2 entries look? | Open. Option A, built until the owner answers: 1 px in `color.line` from edge to edge of the list, with 5 px above and below. Option B: more space and no line |
| Q-10 | How does an entry show that it applies now? | Open. The prop `set` gives each choice `menuitemradio` and `aria-checked`, so a screen reader tells its state. The look still needs an answer. Option A, built: the weight 500 of the AppNav and a check at the end, for a choice and for an action. Option B: the line at the start of the current Link. Option C: the name of the set shows above its entries, as a Label |
