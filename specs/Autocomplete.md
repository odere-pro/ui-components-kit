---
description: "The spec of the Autocomplete: a text input with a list of suggestions that filters while the user types."
tags: [spec, component]
timestamp: 2026-12-23T15:00:35Z
---

# Autocomplete

Bottom line: an Autocomplete is one form field with a text and suggestions. The user types, the list shows the options that match, and the user can take one. A free text is permitted, unless `optionsOnly` is on.

## Purpose

- The user writes a text that is often one of a known list, such as a city (K-4). Use a [Select](Select.md) for a list that the user can read, with 1 choice.
- The label, the edge, the help text, the message and the states are those of the [Field](Field.md). It has no chevron, because the control is a text input (Q-1).
- It follows the combobox pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA), with a `listbox` and a manual choice: no option is marked until the user presses an arrow key.
- The behaviour `autocompleteList` of the core package owns the list. Before the script runs, and with no script, the control is a normal `input` with a native `datalist`.
- The list opens on a click, on an arrow key and while the user types. It closes on Escape, on Enter, on Tab, on a press outside and when the focus leaves.
- The filter finds the text in each place of an option. It ignores the case and the accents: "malmo" finds "Malmö".
- The focus stays in the input. `aria-activedescendant` names the marked option.
- The list follows its control when the page scrolls, stays 8 px or more inside the viewport and scrolls inside itself. If no space is below, it opens above. It is as wide as its control or wider.
- If no option matches, the card shows `emptyLabel`.
- One polite live region says the number of options with `countLabel`, or `emptyLabel` (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- With `optionsOnly`, a text that is no option is invalid after the user leaves the input or sends the form. The control then shows `unknownMessage`, and the browser refuses the form. A text that differs only in case or accents becomes the option. With no script, only the server can check it.
- A script shows a message with `formMessages.setMessage(control, text)` of the core package, and takes it away with no text. The part then has the same markup as with the prop `message`. It needs `invalidLabel`: the render then writes an empty message with `hidden`, and `aria-describedby` does not name it. Without a place for the message, the call throws an error.
- The page can change the options at any time in the `datalist`, for example after a request to a server. The open list follows.
- An option is a plain text, and the form sends that text.
- The Autocomplete writes no `style` attribute and no inline event handler. The behaviour sets the place of the list with a property of the element.
- The Autocomplete holds no fixed text. Each text comes from a prop.

Keyboard:

| What the user presses | What happens |
|---|---|
| Down Arrow or Up Arrow | The list opens, and the next or the previous option is marked. After the last option comes the first |
| Alt+Down Arrow | The list opens with no marked option |
| Alt+Up Arrow | The list closes |
| Enter | The marked option goes into the input and the list closes. With no marked option, the browser does what it does in each input |
| Escape | The list closes, and the text stays |
| Home or End | The caret goes to the start or the end of the text, and no option is marked |
| Tab | The list closes, and the focus moves on |

- Screen reader: it reads the label, the role, the text, if the list is open, the number of options, and the marked option.
- `filledLabel` shows who filled the value, between the message and the help text. The line goes away when the user changes the value. The [Field](Field.md) tells how it works in each library.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the parts of one form field |
| label | `label` | `label` | The visible name, from the prop `label` |
| box | `div` | `box` | Holds the control and the panel |
| control | `input` with `type="text"` | `control` | The text. The behaviour gives it `role="combobox"` |
| panel | `div` with `popover="manual"` | `panel` | The card with the list or the text for no match |
| list | `div` with `role="listbox"` | `list` | The options that match. Its name is the label |
| empty | `p` | `empty` | The text `emptyLabel`, when no option matches |
| message | `p` | `message` | The error icon, the word and the message of the invalid state. Only with `message`, or empty and `hidden` with only `invalidLabel` |
| filled | `p` | `filled` | The sparkle icon and the text of `filledLabel`. Only with `filledLabel`. With an empty `filledLabel`, it is empty and `hidden` |
| help | `p` | `help` | The help text. Only with `help` |

- In the message, the `span` with the `data-part` `word` holds `invalidLabel`.
- The message sits above the help text, so it is the first text after the control (K-4).
- The behaviour draws each option as a `div` with `role="option"` in the list.
- A `datalist` in the box holds the options for the browser and for the behaviour.
- With `optionsOnly`, a second message holds `unknownMessage`. It is hidden until the text is no option, and it then takes the place of `message`.
- The Autocomplete has no slot.
- A long option wraps.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible name of the form field |
| `name` | `string`, required | None | The native `name`: the name of the value in the form |
| `options` | Array of `string`, required | None | The suggestions, in their order. An empty list is permitted, for a page that fills it later |
| `value` | `string` | No value | The first text. After the first render, the native element owns it |
| `emptyLabel` | `string`, required | None | The text when no option matches |
| `countLabel` | `string`, required | None | What a screen reader hears when the list changes, with `{count}` for the number |
| `optionsOnly` | `boolean` | No value | Only a text of the list is valid |
| `unknownMessage` | `string` | No value | The message for a text that is no option. With no value, `emptyLabel` takes its place. Only with `optionsOnly` |
| `help` | `string` | No value | The help text under the control |
| `filledLabel` | `string` | No value | Who filled the value, such as "Filled by agent-2" (K-4). An empty text gives a script the place for the line |
| `message` | `string` | No value | What is wrong with the value and what to do. It turns on the state invalid |
| `invalidLabel` | `string` | No value | The word in front of the message with its full stop, such as "Invalid.". With no `message`, it gives a script the place for one |
| `autocomplete` | `string` | No value | The native `autocomplete`. Data about the user needs it (WCAG 1.3.5). With no value, the behaviour sets `off`, so the list of the browser does not cover the list |
| `required` | `boolean` | No value | The user must fill the control before the browser sends the form |
| `disabled` | `boolean` | No value | The native `disabled` attribute |

- An attribute that is not a prop goes to the root, not to the control. See [Attributes of the root](README.md#attributes-of-the-root).
- The Autocomplete sends no event of its own. The page listens to the native `input` and `change` events. A choice of the list sends both.
- Core refuses an empty `label`, `name` or `emptyLabel`, a `countLabel` with no `{count}`, an empty option and 2 options with the same text.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | The control with its text: a 1 px edge in the control colour (K-4, L-4) |
| open | The user types, clicks or presses an arrow key | The list grows from 92% and 6 px lower (M-3), and has the look of a [Menu](Menu.md) (K-4) |
| focus-visible | The control has the focus, and no option is marked | The 2 px ring in `color.focus`, 2 px outside the edge (L-4, K-2) |
| marked option | The user moved to an option with an arrow key | The 2 px ring inside the edge of the option, as a menu entry with the focus (L-4, Q-2). The control then has no ring, so there is 1 ring, as in the [SearchDialog](SearchDialog.md). It keeps its edge and its text cursor |
| hover option | The pointer is over an option | Ink at 7%, as a menu entry (K-4) |
| pressed option | The user holds an option down | Ink at 15% (K-4). While the ring shows, ink at 7%, so the ring keeps 3:1 (L-4) |
| empty | No option matches | The text `emptyLabel` in the muted colour (Q-3) |
| invalid | `message` has a text, or `optionsOnly` is on and the text is no option | The error edge, the error icon and the word in front of the message (K-4, K-5) |
| filled | `filledLabel` has a text, and the user did not change the value | A quiet line with the sparkle icon under the control (K-4) |
| disabled | `disabled` is `true` | 40% opacity on the label and the control, as the [Field](Field.md) (K-2, K-4). The help text keeps its colour |
| print | The page prints | The edge is ink (C-8). An open list does not print |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The label, the value, the word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The help text, the line of the agent and the text for no match |
| `color.subtle` | `--ui-color-subtle` | The control edge | K-4, L-4 | The edge |
| `color.agent.error` | `--ui-color-agent-error` | The error colour | K-4, C-4 | The edge and the icon of the invalid state |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px wide, 2 px out | L-4 | The ring |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge, inside the size |
| `height.control` | `--ui-height-control` | 34 px | K-4, L-3 | The height of the control and of an option |
| `space.4` | `--ui-space-4` | 13 px | K-4, L-3 | The padding P of the control, less the 1 px edge |
| `space.3` | `--ui-space-3` | 8 px | K-4, L-3 | The label to the control, the control to the list, the padding P of an option, and the least space to the edge of the viewport |
| `space.2` | `--ui-space-2` | 5 px | K-4, L-3 | The control to the text under it, and the padding of the list |
| `radius.control` | `--ui-radius-control` | 8 px | K-4, L-5 | The corners of the control and of an option |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The error icon. The icon carries its own size: no token yet (SQ-6) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.label.*`, `type.body.*`, `type.small.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2, L-3 | The label, the value, the text under the control |
| `color.surface`, `color.line` | `--ui-color-surface`, `--ui-color-line` | The card ground and the line | K-4, C-1 | The card of the list |
| `radius.large`, `shadow.soft` | `--ui-radius-large`, `--ui-shadow-soft` | 13 px, and the soft shadow of L-4 | L-4, L-5 | The card of the list |
| `duration.menu`, `easing.menu`, `distance.menu`, `scale.menu` | `--ui-duration-menu`, `--ui-easing-menu`, `--ui-distance-menu`, `--ui-scale-menu` | 450 ms, 6 px, 92% | M-3 | The list opens. It closes at once |
| `color.fill.quiet`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-pressed` | Ink at 7% and at 15% | K-4 | An option on hover and while pressed |

- The text has 16 px, so a phone does not zoom in when the control gets the focus.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The ARIA combobox pattern with a `listbox`: `aria-expanded`, `aria-controls`, `aria-autocomplete` and `aria-activedescendant` (WCAG 1.3.1, 2.1.1, 4.1.2). A live region gives the number of options (WCAG 4.1.3). `aria-describedby` names the text under the control (WCAG 3.3.1, 3.3.2) |
| DS-2 | The control edge has 3.35 and 3.46 to 1 on the page, and 3.09 and 3.19 to 1 on the surface (L-4, C-5). The error edge has 3.22 to 1 or more. Each needs 3 to 1. The muted help text has 5.10 to 1 or more on the page and the surface (C-5). The text of an option has 15.12 to 1 or more on the surface. The ring of the marked option has 3 to 1 or more on the surface and on the hover fill (L-4) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Autocomplete, options, list, `emptyLabel` and `optionsOnly` are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` on the control or on the marked option (L-4). In forced colours, the ring stays |
| DS-6 | The control and each option are 34 px high or more (L-3). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The list opens with the motion of a menu. Reduced motion stops it (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "City", name: "city", options: ["Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", help: "Write a part of the name, or press the down arrow key." }` | An empty input with a help text |
| `value` | `{ label: "City", name: "city", options: ["Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", value: "Malmö" }` | A first text |
| `optionsOnly` | `{ label: "City", name: "city", options: ["Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", optionsOnly: true, invalidLabel: "Invalid.", unknownMessage: "Choose a city of the list." }` | A text that is no option is invalid |
| `invalid` | `{ label: "City (required)", name: "city", options: ["Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", required: true, invalidLabel: "Invalid.", message: "Write the city of the store.", help: "The report goes to this city." }` | The error edge, the icon and the word, with the help text under the message |
| `required` | `{ label: "City (required)", name: "city", options: ["Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", required: true }` | The browser refuses an empty text |
| `disabled` | `{ label: "City", name: "city", options: ["Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", value: "Malmö", disabled: true }` | An Autocomplete that the user cannot use now |
| `filled` | The options of `default`, `value: "Malmö"`, `filledLabel: "Filled by agent-2"`, a help text | The line of the agent above the help text |
| `long` | `{ label: "The store that gets the weekly report of the open orders", name: "city", options: ["Each store of the north, the south and the east of the country", "Göteborg", "Helsingborg", "Jönköping", "Linköping", "Malmö", "Norrköping", "Örebro", "Stockholm", "Uppsala", "Västerås"], emptyLabel: "No city of the list matches.", countLabel: "Cities in the list: {count}", value: "Each store of the north, the south and the east of the country" }` | A long label and a long option that wraps |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `noMatch` | As `default` | The text for no match |
| `corrected` | As `optionsOnly` | A corrected text is valid again |
| `keyboard` | As `default` | The arrow keys, Escape and Enter |
| `press` | As `default` | A choice with the pointer, and a press outside |
| `atTheEnd` | As `default`, near the end of the viewport | A list above its control |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule says if a text input with suggestions has an icon | A: no chevron, because the user types. B: the chevron of the Select. The component has A |
| Q-2 | No rule gives the look of the marked option | A: the ring of a menu entry inside the edge. B: only the hover fill, which has less than 3 to 1. The component has A |
| Q-3 | No rule gives the look of "no match" in a list | A: a muted text in the card, on the row of an option. B: the card closes. The component has A |
| Q-4 | When does the list open? | A: on a click, on an arrow key and while the user types. B: only on an arrow key and while the user types. The component has A |
| Q-5 | No rule gives the largest width of the list | A: as wide as its longest option, up to the viewport, as a menu. B: 420 px (`width.dialog`) at most, as the panel of the [MultiSelect](MultiSelect.md). The component has A |
