---
description: "The spec of the SearchDialog: a search window over the page that opens with a key shortcut or a button, with filters and results in groups."
tags: [spec, component]
timestamp: 2026-12-23T16:20:00Z
---

# SearchDialog

Bottom line: a SearchDialog is a window on top of the page with a search field and results in groups. Cmd+K on a Mac and Ctrl+K elsewhere open it, and so does its button. Enter opens the marked result.

## Purpose

- The user goes to a page or a record, or starts an action, from any place of the app.
- Do not use it for the actions of 1 item: use a [Menu](Menu.md). Do not use it for the rows of a table: use a [FilterBar](FilterBar.md).
- The window is a native `dialog` that opens with `showModal()`, with the look and the behaviour of the [Dialog](Dialog.md) (K-8). It asks no question, so it has no title and no main button.
- The field and the list follow the combobox pattern with an open listbox of the Authoring Practices for Accessible Rich Internet Applications (ARIA). The focus stays in the field, and `aria-activedescendant` names the marked result.
- The behaviour `searchWindow` of the core package owns the window. The logic of the list is `option-list` of core, which the field with a list of options uses too.
- The SearchDialog holds no fixed text. Each text comes from a prop. The sign of the Command key is a symbol, not a text.
- The SearchDialog writes no `style` attribute and no inline event handler.

### The shortcut

- The shortcut is Cmd and the letter on a Mac, and Ctrl and the letter elsewhere. On a Mac, Ctrl+K deletes text in a field, so the window leaves that key to the field.
- It works from each place of the page, also from a field. The same keys close the window. A held key acts 1 time.
- The window does not take the keys in 4 cases: a listener of the page used the event (`defaultPrevented`), another modal is open, an input method composes a text, or the place of the SearchDialog does not show.
- On a keyboard with other letters, such as Cyrillic, the place of the key counts.
- The Web Content Accessibility Guidelines (WCAG) 2.1.4 cover a shortcut that is only 1 letter, digit or sign: a user who speaks to the computer or presses a key by accident starts it. A shortcut with Cmd or Ctrl does not have this risk. The prop `shortcut` changes the letter, and `off` switches the shortcut off.
- The button has `aria-keyshortcuts`. The keys on the button are hidden from a screen reader, because that attribute gives them.
- With `slashKey`, the sign `/` opens the window too (Q-18). It does nothing in a field, in an editable text, while a modal is open, or with Cmd, Ctrl or Alt. The sign counts, not the place of the key, because a Swedish keyboard writes `/` with Shift.
- `slashKey` is off by default. `/` is a shortcut of 1 sign, so WCAG 2.1.4 asks for a way to turn it off. A page that sets `slashKey` gives the user that setting. A change of the prop counts from the next key.

### A place that can be hidden

- A dialog in a part with `display: none` does not open. A side slot of a [Frame](Frame.md) is such a part when the user collapses it, so a SearchDialog in it stops to work.
- So the page puts the SearchDialog in a part that always shows, such as the main slot, and sets `omitButton` (Q-19).
- The page then puts its own search [Button](Button.md) in each place that needs one, such as the left slot and the start of the main slot. Each one has the attribute `data-ui-search-open` with the `id` of the SearchDialog.
- The behaviour `searchWindow` opens the window on a press of such a Button. After the window closes, the focus goes back to it.
- The page moves no element. A script that moves an element of Svelte or React breaks the next update of the library.

### A result in a filtered table

- A result can go to a row that a [FilterBar](FilterBar.md) hides. The FilterBar then turns on its first chip, so the row shows ([FilterBar](FilterBar.md) Q-6).

### Open and close

- Escape, the close button, the shortcut, a press next to the window and the choice of a result close the window. A press next to a Dialog does not close it, because the user can lose an input. Here nothing is lost: the text stays.
- The text and the filter stay for the next time. The text is then selected, so the user can write over it at once.
- After the window closes, the focus is at the place where it was before (WCAG 2.4.3). If that place is gone, the focus is on the button.
- The page under the window does not scroll.
- The window starts at a fixed distance from the top of the viewport. So the field does not move when the number of results changes.

### The keys of the filters

- The filters are a toolbar with 1 Tab stop. In the row, Left Arrow and Right Arrow move the focus, and Enter or Space presses a filter.
- In the field, Left Arrow and Right Arrow move in the text. A shortcut that changes the filter from the field would take these keys from the text (WCAG 2.1.1). With `filterKeys`, they change the filter only when they cannot move in the text: see [The keys at the end of the window](#the-keys-at-the-end-of-the-window).
- Down Arrow on a filter goes back to the field and marks the first result, so the user does not go back with Shift+Tab.
- The filters are Buttons with `aria-pressed`, as in the FilterBar. The filter that is on has the ink fill (K-1). 1 filter is on at a time. A radio group would change the results with each arrow key, and a server would get a request for each step.

Keyboard:

| Focus | What the user presses | What happens |
|---|---|---|
| The page | Cmd+K or Ctrl+K | The window opens, and the focus is in the field |
| The field | Down Arrow or Up Arrow | Marks the next or the previous result, and goes round at the end |
| The field | Enter | Opens the marked result. With no marked result, nothing happens |
| The field | Cmd+Enter on a Mac, Ctrl+Enter elsewhere | Opens a marked link in a new tab, and the window stays open. An action does not start |
| The field | Left Arrow, Right Arrow, Home or End | Moves in the text, and no result is marked |
| The field, with `filterKeys` | Right Arrow at the end of the text, or Left Arrow at its start | Turns on the next or the previous filter, and goes round at the end. The focus stays in the field |
| The field, with `filterKeys` | `/`, with no text | Goes to the filter that is on |
| The field | Option+Enter on a Mac, Alt+Enter elsewhere | Opens the actions of the marked result, if it has any |
| The field | Tab | Goes to the close button, then to the filters |
| The field, with `composeLabel` | Tab | Closes the window and sends `compose` with the text |
| The field, with `composeLabel` | Shift+Tab | Goes to the close button. From there, Tab goes to the filters and to the Buttons at the end |
| A filter | Left Arrow, Right Arrow, Home or End | Goes to another filter |
| A filter | Enter or Space | Turns the filter on |
| A filter | Down Arrow | Goes to the field and marks the first result |
| A filter, with `filterKeys` | `/` | Goes to the field and writes the sign |
| The actions of a result | Escape | Only the list of actions closes. The focus is in the field, and the result stays marked |
| The window | Escape, Cmd+K or Ctrl+K | The window closes |

- When the user writes, the first result is marked, so Enter opens it. With an empty field, no result is marked, so Enter does nothing by accident. With `markFirst`, the first result is marked at once, also with an empty field.
- Screen reader: it reads the name of the window and of the field. It then reads each marked result, with its group. 1 polite status region gives the number of results, the text for no result and the text for loading. When the window opens on a text with no result, the region says it again.

### The keys at the end of the window

The owner asked for the keys of the picture on 2026-12-27 (Q-12). Esc works in each window. A prop turns on each other key, and each prop is optional. So a window with none of them works as before.

| Label in the picture | Key | Prop | What it does |
|---|---|---|---|
| Close | Esc | None | Closes the window. It works in each window |
| Change type | Left Arrow, Right Arrow | `filterKeys` | Turns on another filter from the field |
| Filters | `/` | `filterKeys` | Goes to the row of filters |
| Actions | Option+Enter on a Mac, Alt+Enter elsewhere | `actionsLabel` | Opens the actions of the marked result |
| Compose | Tab | `composeLabel` | Starts a message with the text of the field |

Left Arrow and Right Arrow:

- They change the filter only when they do nothing in the text. For Right Arrow, the caret is at the end. For Left Arrow, it is at the start. An empty field is at its start and at its end. With a part of the text selected, they move in the text.
- A held key does not change the filter. So a user who holds Left Arrow to go to the start of the text stays in the same filter.
- From right to left, Left Arrow goes to the next filter.
- A key with Shift, Alt, Control or Command keeps its use in the browser.
- The status region reads the label of the filter and the number of results.

The sign `/`:

- It works only with an empty field, so a text can hold the sign. WCAG 2.1.4 permits a shortcut of 1 sign that works only while its control has the focus.
- The sign that the key writes counts, not the place of the key. On a Swedish or a German keyboard, `/` needs Shift.
- With `slashKey` and `filterKeys`, the first `/` opens the window and the second one goes to the row of filters. The first one writes no sign in the field, so the field is still empty for the second one.

The actions of a result:

- An item with `actions` has a list of 2 actions or more. The list has the look and the keys of a [Menu](Menu.md), and it opens at the end side of the result.
- After a choice, the window closes, the focus goes back, and then the SearchDialog sends `chooseAction`. This is the order of `choose`.
- The marked result shows a button with the icon `more_horizontal`. It opens the same list for a pointer. On a touch screen, it shows on each result with `actions`.
- ARIA permits no button in an `option`. So that button has `aria-hidden="true"` and `tabindex="-1"`. A screen reader gets `aria-keyshortcuts="Alt+Enter"` on the result, and the Button `actionsLabel` at the end of the window.
- That Button has `aria-disabled="true"` while the marked result has no `actions`.
- A screen reader on a touch screen cannot mark a result with no press. So each action is also on the page of its result.

Compose:

- Tab closes the window, the focus goes back, and then the SearchDialog sends `compose` with the text. The text can be empty. The page then moves the focus to its [Composer](Composer.md).
- Tab is the key that leaves a field in each other window. So `composeLabel` needs a clear sign: the Button at the end of the window shows the key, and the field has `aria-describedby` with that row. A screen reader then reads the keys when the window opens.
- No control is lost: Shift+Tab goes to the close button, and from there Tab goes through each control (WCAG 2.1.1, 2.1.2).
- While an input method composes a text, Tab goes to the input method.

### Results

- A result with a `href` is a native link. Cmd and a press opens it in a new tab, and the window stays open.
- Cmd+Enter or Ctrl+Enter gives the marked link a click with the same key. Chromium then decides, as for a press. WebKit ignores the key of a click that a script sends, so the link also has the target of a new tab during that click. The hints do not show these keys.
- A result with a `value` is an action. The window closes, the focus goes back, and then the SearchDialog sends `choose`. So the page can open a Dialog.
- The library finds each result that has all words of the text, in any order. Capitals and accents do not count.
- With `remote`, the page finds the results. Each change of the text or the filter sends `searchText`, and the window shows `loadingText`. The page then calls `showResults(root, groups, text)`. An answer to an older text changes nothing. After a fault, the page calls `showMessage(root, message)`. The next opening or the next change of the text then asks again.
- When more results come for the same text, the marked result stays marked, and the list does not jump (Q-20). It is the result with the same `href` or `value`. If it is gone, the first result is marked. If the user took the mark away, no result gets it.
- A page can give only the first results of many. It then sets `total`, or gives it as the fourth argument: `showResults(root, groups, text, total)`. While `total` is larger than the number of results that the page gave, `cutText` shows under the list (Q-21). The status region says it after the number of results, and when the window opens with a list that is cut.
- A result can show the keys that start it from any place of the app (`keys`). The page owns these keys. The list only shows them and gives `aria-keyshortcuts` to the result. The text of the user does not search in them.
- With `loading`, the first results are not there yet. The first opening sends `searchText` with an empty text. Until `showResults` comes, each change of the text sends it again.
- `showResults` makes the rows from data, never from HTML. It drops a result whose address has another protocol than `http`, `https`, `mailto` or `tel`.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it). The SearchDialog has its advice already. This section gives only what changes there.

**Purpose:** A search window over the page that Cmd+K or a button opens, to find a page or start an action.

**Intent:** The user wants to go to a place or start an action from each page, with the keyboard only.

### Use it when

- The user starts an action by its name, such as "New order". Give the result a `value`.
- The results have types. Set `filters`, and set `filterKeys` so that the arrow keys change the type.
- A result has 2 or more actions of its own. Set its `actions` and `actionsLabel`.
- The text of the search can become a message to an agent. Set `composeLabel`.

### Use something else when

- The user only writes messages to an agent: use a Composer.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| Menu | Use something else when | The actions are those of the full app, and the user finds them by name: use a SearchDialog. |
| AppNav | Use something else when | The app has more places than the list can show: add a SearchDialog. |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the button and the window |
| link | A [Link](Link.md) | The parts of that spec | Goes to `searchPage`. It shows only until the behaviour binds, so only with no script |
| trigger | A quiet [Button](Button.md) with the search icon | The parts of that spec, and `keys` | Opens the window. It is hidden until the behaviour binds |
| window | `dialog` with the class of the Dialog | `window` | The window itself |
| head | `div` | `head` | The field and the close button |
| field | `label` with an `input` and `role="combobox"` | `field` | The search field |
| close | A quiet [Button](Button.md) with an icon alone | The parts of that spec | Closes the window |
| filters | `div` with `role="toolbar"` | `filters` | The row of chips, only with `filters` |
| message | `p` | `message` | The text for no result or for loading, in the place of the list |
| results | `div` with `role="listbox"` | `results` | The list. It scrolls inside itself |
| group | `div` with `role="group"` | `group` | The results of 1 kind, with their label |
| group label | `span` | `group-label` | The visible label of the group |
| result | `a` or `button` with `role="option"` | `result` | 1 result: an icon, the words and an end text |
| words | `span` | `words`, `name`, `divider`, `context` | The name, then a middle dot and the muted context |
| end text | `span` | `end` | A short text at the end side, such as a state |
| result keys | `span` with `aria-hidden="true"` | `keys` | The keys of the result as key signs, from `keys`. They do not show on a touch screen |
| cut note | `p` with `aria-hidden="true"` | `cut` | `cutText` under the list, only while the page has more results than it gave |
| hints | `p` | `hints`, `hint`, `keys` | The keys of the window, only with `hints` and not on a touch screen |
| result mark | `span` | `mark` | The 5 px square of a [Badge](Badge.md) at the corner of the icon, only with `mark`. The word `markLabel` is in a [VisuallyHidden](VisuallyHidden.md) after the name |
| more | `button` with `aria-hidden="true"` | `more` | Opens the actions of the result for a pointer, only with `actions` |
| enter | `kbd` with `aria-hidden="true"` | `enter` | The sign of Enter at the end of the marked result, only with `markFirst` and not on a touch screen |
| end row | `div` | `end-row` | Holds the hints, then the Button `actionsLabel`. The Button `composeLabel` is at the end side. The 2 Buttons also show on a touch screen, with no keys |

- The order in the Document Object Model (DOM) is the visual order.
- A long name wraps. The end text is 40% of the row at most, so the name keeps the larger part. Below 440 px, the end text goes under the name.
- In a viewport that is lower than 480 px, for example at a zoom of 400%, the full window scrolls and the field stays at the top (WCAG 1.4.10, 2.4.11).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The label of the button and the name of the window |
| `fieldLabel` | `string`, required | None | The name of the field. It also shows in the empty field |
| `closeLabel` | `string`, required | None | The name of the close button |
| `resultsLabel` | `string`, required | None | The name of the list |
| `count` | `string` with `{shown}`, required | None | The number of results for a screen reader. `{total}` gives the number of all results |
| `emptyText` | `string`, required | None | The text when nothing matches |
| `groups` | List of `{ label, items }`, required | None | The results in their groups. The list can be empty when the results come later. A group with no item does not show |
| `filters` | List of `{ value, label }` | No row | The types. The first has the value `""` and shows all results |
| `filtersLabel` | `string` | `label` | The name of the row of filters |
| `hints` | List of `{ label, keys }` | No row | The keys at the end of the window. Each hint has a label and 1 key or more |
| `shortcut` | `string`: 1 letter or digit, or `off` | `k` | The key that opens the window with Cmd or Ctrl |
| `controlKey` | `string` | No keys on the button | The text of the Control key, such as "Ctrl" |
| `searchPage` | `string` | No link | The address of a search page, for a page with no script |
| `slashKey` | `boolean` | `false` | `/` opens the window too, outside a field (Q-18) |
| `omitButton` | `boolean` | `false` | The SearchDialog has no button of its own. The page opens it with a Button that has `data-ui-search-open` (Q-19) |
| `remote` | `boolean` | `false` | The page finds the results |
| `loading` | `boolean` | `false` | The first results are not there yet |
| `loadingText` | `string` | No text | The text while the user waits. Give it with `remote` or `loading` |
| `icons` | List of icon names | None | The icons of results that come later |
| `filterKeys` | `boolean` | `false` | Left Arrow, Right Arrow and `/` change the filter from the field (Q-13, Q-14). It needs `filters` |
| `markFirst` | `boolean` | `false` | The first result is marked when the window opens (Q-16) |
| `actionsLabel` | `string` | No Button | The label of the Button for the actions of the marked result, such as "Actions" (Q-12). An item with `actions` needs it |
| `composeLabel` | `string` | No Button | The label of the Button that starts a message, such as "Compose" (Q-15). It gives the Tab key its new use |
| `altKey` | `string` | No keys on the Button | The text of the Alt key, such as "Alt" (Q-12). A Mac shows the sign of the Option key |
| `cutText` | `string` with `{shown}` and `{total}` | No note | The note under a list that is cut, such as "{shown} of {total} results show. Write more to find the others." (Q-21) |
| `total` | `number` | No note | The number of results that the page has. It needs `cutText` |

The fields of an item of `groups`:

| Prop | Values | Default | Definition |
|---|---|---|---|
| `groups[].items[].label` | `string`, required | None | The name of the result |
| `groups[].items[].href` | `string` | No link | The address |
| `groups[].items[].value` | `string` | `label` | The value of an action. An item has a `href` or a `value`, not both |
| `groups[].items[].icon` | `string`, an icon name | No icon | The icon at 16 px (M-2) |
| `groups[].items[].context` | `string` | No context | A muted text after the name |
| `groups[].items[].endText` | `string` | No text | A muted text at the end side |
| `groups[].items[].filter` | `string`, the value of a filter | No type | The type of the result. Only the first filter shows a result with no type |
| `groups[].items[].actions` | List of `{ value, label, icon }` | No action | The actions of the result, 2 or more (Q-12) |
| `groups[].items[].mark` | `pass`, `fail` or `warn` | No mark | The tone of the mark at the icon (Q-17). The label of the group or `endText` says the same in visible words |
| `groups[].items[].markLabel` | `string` | No text | The state in words, such as "Needs an answer" (Q-17). `mark` needs it |
| `groups[].items[].keys` | List of `string` | No keys | The keys that start the result, 1 sign for each key, such as `["Ctrl", "I"]` |
| `groups[].items[].macKeys` | List of `string` | No keys | The keys on a Mac, such as `["⌘", "I"]`. It needs `keys` |

| Event | Payload | When |
|---|---|---|
| `openSearch` | None | The window opened. The page can then load its newest results |
| `searchText` | `{ text, filter }` | The text or the filter changes |
| `choose` | `{ value }` | The user picks an action. A link sends no event |
| `chooseAction` | `{ action, value, href }` | The user picks 1 of the `actions` of a result. `action` is its value. A link gives its `href`, and each other result gives its `value` |
| `compose` | `{ text }` | The user presses Tab in the field or the Button `composeLabel` |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). The name is not that of the native event of a search field, because that event bubbles too.
- The page opens and closes the window with `openSearch(root)` and `closeSearch(root)`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | Only the button shows, as a quiet button (K-1) |
| open | The user opened it | The card of K-8 over the scrim, at the top of the viewport |
| marked result | An arrow key or a text marked it | The quiet fill of a menu entry on hover. While the field has the focus, also the ring inside its edge (K-4, L-4) |
| hover | A pointer is on a result | The quiet fill (K-4). The mark does not move, so Enter stays with the keyboard |
| held | The user holds a result that is not marked | The pressed fill (K-4). A marked result keeps the quiet fill, because the ring has less than 3 to 1 on the pressed fill in dark mode (L-4) |
| touch screen | The pointer is coarse | Each result is 55 px high or more (L-3, S-5). The hints and the keys on the button do not show, because a phone has no such keys |
| loading | The page waits for its results | `loadingText` in the place of the list, muted, in the Small role (Q-9) |
| cut | The page has more results than it gave | `cutText` under the list, muted, in the Small role, with a line above it (Q-21) |
| empty | Nothing matches | `emptyText`, as in the state loading (Q-9) |
| print | The page prints | No SearchDialog (C-8) |

- The field shows its focus ring while no result is marked. Then the ring moves to the marked result, so there is 1 ring and it shows what Enter does. When the focus goes to a Button, only that Button has a ring, and the marked result keeps its fill. The field keeps its control edge and its text cursor.

## Tokens

The component style reads only `--ui-*` variables. The window also has the tokens of the [Dialog](Dialog.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | K-8, C-1, C-2 | The fill of the window |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The names, and each text of a marked result |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The icons, the context, the end text, the group labels, the hints, the cut note |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge of the field |
| `color.line` | `--ui-color-line` | The line | L-4 | The line above the list, the cut note and the hints, the edge of a key |
| `color.fill.quiet`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-pressed` | Ink at 7% and 15% | K-4 | A marked result, a result on hover, a held result |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide | L-4 | The ring of the field and of the marked result |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The field, and a result or more |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The least height of a result on a touch screen |
| `height.small` | `--ui-height-small` | 21 px | L-3 | A key |
| `radius.control`, `radius.small` | `--ui-radius-control`, `--ui-radius-small` | 8 px and 5 px | L-5 | The field and a result, a key |
| `border.width` | `--ui-border-width` | 1 px | L-4 | Each edge and line |
| `space.8` | `--ui-space-8` | 89 px | L-1 | The top of the viewport to the window (Q-1) |
| `space.5` | `--ui-space-5` | 21 px | L-3 | The padding P of the window (Q-2), and its distance to the edge below 880 px (K-8) and in a low viewport |
| `space.4` | `--ui-space-4` | 13 px | L-3 | The padding of the field and of the list, between the rows of the window, between 2 groups, and between 2 hints |
| `space.3` | `--ui-space-3` | 8 px | K-1, K-4 | Between chips, the padding of a result and of a key, the icon to the name |
| `space.2`, `space.1` | `--ui-space-2`, `--ui-space-1` | 5 px and 3 px | L-3 | The label of a group to its results and a hint to its keys. Between 2 keys, and below an end text that is under its name |
| `font.sans`, `type.body.*`, `type.small.*` | `--ui-font-sans`, `--ui-type-body-*`, `--ui-type-small-*` | 16 px and 13 px | T-1, T-2 | The names and the field. The context has the Body role, and each other muted text and the keys have the Small role |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fill of a result |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `dialog`, `input`, `a` and `button`. The combobox pattern of ARIA with `aria-activedescendant`, a listbox with named groups, and a toolbar (WCAG 2.1.1, 4.1.2). 1 status region (WCAG 4.1.3). The focus goes back (WCAG 2.4.3) |
| DS-2 | `color.text` and `color.muted` on `color.surface` (C-5). On the quiet fill, muted ink has less than 4.5 to 1 in dark mode, so each text of a marked or hovered result has the text colour. The `mark` has less than 3 to 1 on some grounds, such as 2.85 to 1 for `pass` on the surface in light mode. So it is only an extra sign, and visible words say the same (WCAG 1.4.1, 1.4.11) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | SearchDialog, result, shortcut, hints, marked result and context are terms of the vocabulary |
| DS-5 | The field, each Button and the marked result have the 2 px ring. In forced colours, the ring shows the marked result |
| DS-6 | The field, each Button and each result are 34 px high or more, and a result is 55 px or more on a touch screen. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The window has the motion of the Dialog. The fill of a result fades. Reduced motion stops both (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | 3 groups with 5 links and 1 action, 4 filters and 3 hints | The open window with each part |
| `onlyResults` | 1 group of 3 links, `shortcut: "off"`, `searchPage: "/search"` | No filters, no hints, no icons, no shortcut |
| `loading` | `loading: true`, `loadingText: "Loading the results"`, no group | The text while the first results are not there |
| `remote` | `remote: true`, `loadingText`, `icons`, 1 action | Results that the page gives later |
| `slashKey` | As `default`, `slashKey: true`. The story puts a text field next to it | `/` opens the window. In the field, `/` writes the sign (Q-18) |
| `omitButton` | As `default`, `omitButton: true`. The story puts it in the main slot of a Frame with `sideControls`, with 1 Button with `data-ui-search-open` in the left slot and 1 in the main slot | The window opens with the shortcut and with the second Button while the left slot is collapsed (Q-19) |
| `filterKeys` | As `default`, `filterKeys: true` | The arrow keys and `/` reach the filters from the field (Q-13, Q-14) |
| `markFirst` | As `default`, `markFirst: true` | The first result is marked with an empty field, with the sign of Enter (Q-16) |
| `endKeys` | As `default`, with `filterKeys`, `markFirst`, `actionsLabel`, `composeLabel`, `altKey: "Alt"`, the hints "Close", "Change type" and "Filters", and 2 results with `actions` | Each key of the picture |
| `marks` | As `endKeys`, 3 results with a `mark` | The mark and its word |
| `resultKeys` | As `default`, `markFirst: true`, and 2 actions with `keys`. 1 of them has `macKeys` | The keys of a result |
| `cut` | As `default`, `remote: true`, `cutText`, `total: 128` | The note that the results are cut |
| `long` | Long names, a file name with no space, 6 filters | The wrap at 320 px |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `closed` | As `default` | The button with its keys |
| `typed` | As `default` | 2 matches, and the first is marked |
| `filterOn` | As `default` | 1 filter is on |
| `nothingFound` | As `default` | `emptyText` |
| `sameMarkup` | As `default` | The rows of `showResults` have the same markup as those of the Astro file |
| `keyboard` | As `default` | The shortcut, the arrow keys, Enter, the filters and the focus back |
| `resultIcons` | As `default`, with a different `icon` in each group | Each kind of result has its icon |
| `actionsOpen` | As `endKeys` | The list of actions of the marked result, from the keys and from a pointer |
| `composeKey` | As `endKeys` | Tab closes the window and sends the text |
| `slashTwice` | As `endKeys`, `slashKey: true` | The first `/` opens the window, and the second one goes to the filters |

## Acceptance

These points are for the keys at the end of the window.

- In `endKeys`, Cmd+K on a Mac and Ctrl+K elsewhere open the window with the focus in the field and the first result marked. Enter opens it.
- With an empty field, Right Arrow turns on the second filter and Left Arrow then turns on the first. The focus stays in the field.
- With the text "shop" and the caret in the middle, the 2 keys move the caret and the filter does not change. A held key never changes the filter.
- `/` in an empty field moves the focus to the filter that is on. `/` after a letter writes the sign.
- In `slashTwice`, the first `/` opens the window with an empty field, and the second one moves the focus to the filter that is on.
- Option+Enter opens the actions of the marked result. 1 Escape closes only them, and a second Escape closes the window.
- Tab sends `compose` 1 time with the text, after the window is closed. Shift+Tab reaches the close button, and Tab from there reaches each control.
- In `default`, with none of the new props, each key works as before.
- The axe check finds no violation in `endKeys` and `marks`.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-8 puts a dialog in the centre. Then the field would move with the number of results | A: 89 px (`space.8`) from the top, and 21 px below 880 px. B: 144 px. The component has A |
| Q-2 | K-8 gives a dialog a padding of 34 px. With rows and lines from edge to edge, that leaves 210 px for a result on a phone of 320 px | A: 21 px, as a card. B: 34 px. The component has A |
| Q-3 | The width is that of K-8: 5 columns, 420 px or more. The picture of the owner shows a wider window | A: K-8. B: 8 columns, because a result has a name, a context and an end text. The component has A |
| Q-4 | No rule gives the look of a key | A: a small label of 21 px with a 1 px line and corners of 5 px (L-3, L-5). B: only the text. The component has A |
| Q-5 | No rule gives the label of a group in a list | A: the Small role in the muted colour. B: the Label role in capitals. The component has A |
| Q-6 | The picture shows a field with no edge. K-4 and L-4 give each field the control edge | A: the control edge. B: no edge, with the ring as the only sign. The component has A |
| Q-7 | A menu entry shows its focus with a ring. A marked result is the same thing, but the picture shows only a fill | A: the quiet fill and the ring, and the field has no ring at that time. B: only a fill, which needs a new colour with 3 to 1 (WCAG 1.4.11). The component has A |
| Q-8 | K-4 gives a field a visible label, and a placeholder is not a label. The picture shows only a placeholder. The Composer has the same exception | A: the placeholder, the search icon and a hidden label. B: a visible label above the field. The component has A |
| Q-9 | K-4 gives an empty state an icon, a title, a text, a button and a dashed line. No rule gives the text of a search with no match or of loading | A: 1 muted line in the Small role with a padding of 21 px. B: the EmptyState. The component has A, because the window then keeps its size while the user writes |
| Q-10 | K-8 gives a dialog a title and 1 seal button. This window asks no question | A: no title and no seal button. The name of the window is only for a screen reader. B: a title above the field. The component has A |
| Q-11 | No rule gives the width of the end text | A: 40% of the row at most, and below 440 px a line of its own. B: no limit. The component has A |
| Q-12 | The picture of the owner has 5 keys at its end: Esc, the 2 arrows, `/`, Option+Enter and Tab. The component had only Esc | Owner answer, 2026-12-27: "the key shortcut should be the same". The 5 keys are in this spec. Q-13 to Q-15 ask for the details that the picture does not show |
| Q-13 | Left Arrow and Right Arrow also move in the text of the field. When do they change the filter? | A: only when they do nothing in the text, at its start and at its end. B: only with an empty field. C: always, and then the user cannot correct a letter with the keyboard (WCAG 2.1.1). The spec has A |
| Q-14 | What does `/` open? The picture gives only the label "Filters" | A: it goes to the row of filters. B: it opens a list with more filters, which the page must give. The spec has A |
| Q-15 | Tab starts a message. In each other window, Tab goes to the next control | A: only with `composeLabel`, and Shift+Tab reaches each other control. B: Tab keeps its use, and the message has another key. The spec has A, because the owner asked for the same key |
| Q-16 | The picture shows a marked result with an empty field. The component marks none, so that Enter does nothing by accident | A: an option, `markFirst`. B: always. The spec has A |
| Q-17 | The picture shows a dot of 2 colours at the icon. A colour alone tells nothing to some users (WCAG 1.4.1) | A: the square mark of a Badge (K-3) with a word for a screen reader, and a group label that says the same. B: no mark. The spec has A |
| Q-18 | Closed. A site opens the search with `/` too. The owner did not name this key, and WCAG 2.1.4 limits a shortcut of 1 sign | Owner answer, 2026-12-28: "Accept all". An option, off by default. A page that turns it on gives the user a setting to turn it off (WCAG 2.1.4) |
| Q-19 | Closed. The search did not open while its side slot was collapsed. The site moved the element with a script | Owner answer, 2026-12-28: "Accept all". The SearchDialog is in a part that always shows, and other Buttons open it. No script moves the element, because that breaks Svelte and React |
| Q-20 | More results that came for the same text moved the mark to the first result. Enter then opened a result that the user did not choose | A: the mark stays on the same result. B: the mark goes to the first result. The component has A, because K-4 keeps Enter with the keyboard |
| Q-21 | No rule tells how a list says that it is cut | A: a muted line under the list, with a line above it, as the hints. B: a last row in the list. The component has A, because a row in the list looks like a result |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| end row | anatomy | The row at the end of a SearchDialog with the hints and the 2 Buttons |
| compose | behaviour | Added to the row of the Composer: the event of a SearchDialog that starts a message with its text |
