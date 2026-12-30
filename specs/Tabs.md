---
description: "The spec of the Tabs: a row of tabs that shows 1 of several panels, or links to sister pages, with tabs that the user can close."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# Tabs

Bottom line: Tabs are a row of short names. The user picks 1 name, and its panel or its page shows. A tab can have a close button.

## Purpose

- The Tabs have 2 forms. The props choose the form, and the 2 forms look the same.

| Form | Props | Use | Markup |
|---|---|---|---|
| Panels | `items[].panel` | Several views in the same place of the page | `role="tablist"` with a `role="tab"` for each item |
| Links | `items[].href` | Sister pages, each with its own address | A `nav` with native links, and `aria-current="page"` on the current one |

- A page that changes its address uses links. A screen reader then says "link", and the user can open it in a new tab of the browser.
- The page owns the list of the items and which one is current. The Tabs tell what the user asked for, with 2 events.
- The behaviour `tabList` of the core package owns the keys, the focus and the link between a tab and its panel. It follows the tabs pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA).
- The page draws each panel as an element with the `id` of `items[].panel`. The behaviour gives it `role="tabpanel"`, the name of its tab and `tabindex="0"` when it holds no control. It sets `hidden` on each panel that is not current.
- With no script, the row of the form with panels does not show, and each panel shows below the one before it. So no content is lost.
- The Tabs hold no fixed text. They write no `style` attribute and no inline event handler.

### Close a tab

- An item with `closable` has a close button in its tab. A press on it, a press on the tab with the middle button of the mouse, and the Delete key each send `closeTab`.
- ARIA permits no button in a `tab`. So the close button is next to the `tab` element, with `aria-hidden="true"` and `tabindex="-1"`. It is a short way for a pointer. The tab has `aria-keyshortcuts="Delete"` and the description `closeHint`.
- A user with a screen reader on a touch screen cannot press Delete. So the page also gives the action "close this tab" in the slot `actions`, for example in a [Menu](Menu.md).
- The page removes the item. If the closed tab had the focus, the behaviour moves the focus to the next tab. After the last tab, it goes to the one before. With no tab left, the focus goes to the first control in the slot `actions`.
- The page can refuse: it calls `preventDefault()` on `closeTab`, for example to ask about a text that is not saved.
- In the form with links, no item can be closed.

### More tabs than space

- The row scrolls sideways inside itself. The page does not scroll sideways.
- The current tab and the tab with the focus are always fully in view. The behaviour scrolls the row, not the page.
- An end of the row that hides a tab fades into the ground, so the user sees that there is more.
- The slot `actions` does not scroll. It stays at the end side.

Keyboard, form with panels:

| Focus | What the user presses | What happens |
|---|---|---|
| Before the row | Tab | The focus moves to the current tab. The row is 1 stop of the Tab key |
| A tab | Left Arrow or Right Arrow | The next tab in the direction of the key gets the focus and shows its panel. It goes round at the end |
| A tab | Home or End | The first or the last tab |
| A tab | Delete | Sends `closeTab`, if the item has `closable` |
| A tab | Tab | The focus moves to the slot `actions`, then to the panel |

- In the form with links, each link is a stop of the Tab key, and the arrow keys do nothing.
- Screen reader: it reads the name of the row, the label, "tab, 2 of 4" and if it is selected. For a tab that can be closed, it also reads `closeHint`.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** A row of names that shows 1 of several views in the same place, or links to sister pages.

**Intent:** The user wants to switch between views of the same rank, and needs only 1 of them at a time.

### Use it when

- Some views share 1 place on the page, such as the facts, the stock and the history of a product. Set `panel`.
- Sister pages each have their own address, such as the pages of the settings. Set `href`.
- The user opens and closes views, such as open files. Set `closable`.

### Use something else when

- The links go to the main pages of an app: use an AppNav.
- The names show fewer rows of 1 table: use a FilterBar.
- The user picks an answer in a form: use an OptionGroup.
- The user compares the views: show each one in a Section, 1 below the other.
- The views are steps in an order: give each step a page of its own.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| AppNav | Use something else when | The links go to sister pages under 1 page of the app: use Tabs with `href`. |
| ButtonGroup | Use something else when | The buttons switch between views in 1 place: use Tabs. |
| FilterBar | Use something else when | Each name shows another view, not fewer rows: use Tabs. |
| Disclosure | Use something else when | The user switches between several views of the same rank: use Tabs. |
| Breadcrumbs | Use something else when | The links go to sister pages at the same level: use Tabs with `href`. |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div`, or `nav` in the form with links | `root` | Holds the row and the slot `actions` |
| row | `div` with `role="tablist"`, or `ul` with `role="list"` | `row` | The tabs. It scrolls inside itself |
| item | `div` with `role="presentation"`, or `li` | `item` | 1 tab and its close button |
| tab | `button` with `role="tab"`, or `a` | `tab` | An optional icon, the label and an optional count |
| count | `span` | `count` | The number after the label |
| close | `button` with `aria-hidden="true"` | `close` | `dismiss` at 16 px (M-2). Only with `closable`. Its native `title` is `closeLabel`. A screen reader hears `closeHint` instead |
| actions | `div` | `actions` | The slot `actions`: Buttons or a Menu at the end side |

- A label stays on 1 line. A label of more than 144 px ends with "…". The full label stays the name for a screen reader and shows in the native `title`.
- The page draws the panels. They are not a part of the Tabs.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the row for a screen reader |
| `items` | List of the fields below, required | None | The tabs, in their order. The list can be empty when each tab can be closed |
| `items[].label` | `string`, required | None | The visible name |
| `items[].value` | `string`, required | None | The value of the tab, for the page |
| `items[].panel` | `string` | No value | The `id` of the panel. An item has a `panel` or a `href`, not both |
| `items[].href` | `string` | No value | The address of the page |
| `items[].icon` | `string` | No icon | The name of an icon of M-2, at 16 px |
| `items[].count` | `string` | No value | A short number after the label, such as "3" |
| `items[].closable` | `boolean` | `false` | The user can close the tab |
| `current` | `string` | The first item | The `value` of the current item |
| `closeHint` | `string` | No value | What the Delete key does, such as "Press Delete to close". An item with `closable` needs it |
| `closeLabel` | `string` | No value | The words that a pointer sees on each close button, such as "Close the file" |

| Event | Payload | When |
|---|---|---|
| `chooseTab` | `{ value }` | The user picks another tab. Not in the form with links |
| `closeTab` | `{ value }` | The user closes a tab. It can be cancelled |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses an empty text, 2 items with the same `value` or `panel`, and a `current` that is no item.
- Core refuses items of the 2 forms in 1 list, and an item with no `panel` and no `href`.
- Core refuses `closable` with a `href`, and `closable` with no `closeHint`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | A tab that is not current | The Label role in the muted colour, with no fill (K-11, Q-1) |
| current | The panel or the page of the tab shows | The text colour, and a 1 px line in the strong edge under the tab (L-4, Q-1) |
| hover | The pointer is on a tab | The quiet fill, and the text colour for the label and the count (K-4, S-1) |
| held | The user holds a tab | Ink at 15% (K-4) |
| focus-visible | A tab has the keyboard focus | The 2 px ring inside the edge, because the row cuts what is outside it (L-4) |
| touch screen | The pointer is coarse | The row is 55 px high (L-3, S-5). The close button shows at each tab |
| print | The page prints | The label of the current tab as a text. The other tabs and the slot `actions` do not show (C-8, Q-3) |

- With a pointer that can hover, the close button shows on the current tab, on hover and with the focus. Its space stays reserved, so no label moves.
- A panel shows at once, with no motion (M-3).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The current tab, and the label and the count of a tab on hover |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | A tab that is not current, the count and the close icon |
| `color.strong` | `--ui-color-strong` | The strong edge | L-4 | The line under the current tab |
| `color.line` | `--ui-color-line` | The line | L-4 | The line under the full row |
| `color.fill.quiet`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-pressed` | Ink at 7% and 15% | K-4 | A tab on hover and while held |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `height.control`, `height.large` | `--ui-height-control`, `--ui-height-large` | 34 px and 55 px | L-3, S-5 | The height of the row |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of the fill |
| `border.width` | `--ui-border-width` | 1 px | L-4 | Each line |
| `space.9` | `--ui-space-9` | 144 px | L-1 | The largest width of a label (Q-2) |
| `space.4`, `space.3`, `space.2` | `--ui-space-4`, `--ui-space-3`, `--ui-space-2` | 13 px, 8 px and 5 px | L-3 | The padding of a tab, the icon to the label, and the label to the count or the close button |
| `font.sans`, `type.label.*`, `type.small.*`, `type.body.size` | `--ui-font-sans`, `--ui-type-label-*`, `--ui-type-small-*`, `--ui-type-body-size` | The Label and the Small role, and the 16 px of the close icon | T-1, T-2 | The label and the count |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fill and the text colour |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The tabs pattern of ARIA, or a native `nav` with links (WCAG 1.3.1, 2.1.1, 4.1.2). The focus moves to a tab after a close (WCAG 2.4.3). The Delete key and the slot `actions` give each user a way to close a tab |
| DS-2 | `color.text` and `color.muted` on `color.page`, `color.surface` and `color.side` (C-5). On the quiet fill, muted ink has 4.20:1 on the surface in dark mode, so the count has the text colour there. The line of the current tab has 3:1 or more (WCAG 1.4.11) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Tabs, tab, panel and closable are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | Each tab and each link has the 2 px ring |
| DS-6 | A tab is 34 px high or more and 55 px on a touch screen. The close button is 24 by 24 px or more (WCAG 2.5.8) |
| DS-7 | The fade of the fill and the scroll of the row stop with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | 3 items with a `panel` | The row and 1 panel |
| `links` | 3 items with a `href` | The form with links |
| `closable` | 4 items with an icon, 3 with `closable`, `closeHint` | The close buttons |
| `counts` | 3 items, 1 with `count: "3"` | The number after the label |
| `many` | 12 items with long names, `closable` | The row that scrolls, at 320 px too |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `keyboard` | As `closable` | The arrow keys, Home, End and Delete |
| `closeLast` | 1 item with `closable`, a Button in the slot `actions` | The focus after the last tab closes |
| `refused` | As `closable` | `preventDefault()` keeps the tab |

## Acceptance

- An arrow key moves the focus and shows the panel. The other panels have `hidden`.
- The Tab key has 1 stop in the row of the form with panels.
- Delete on tab 2 of 4 sends `closeTab` 1 time. After the page removes the item, the focus is on the old tab 3.
- `links` has no `role="tab"`, and the current link has `aria-current="page"`.
- With no script, each panel of `default` shows and no row shows.
- In `many` at 320 px, the page has no sideways scroll, and the focus ring of each tab is fully in view.
- The axe check finds no violation in `closable`.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of the current tab | A: a 1 px line in the strong edge under it (L-4). B: the ink fill of a toggle (K-1). C: the page colour as the fill, as the current page of an AppNav (S-1). The component has A, because it works on each ground |
| Q-2 | No rule gives the largest width of a label | A: 144 px (`space.9`). B: no limit. The component has A |
| Q-3 | No rule tells what a row of tabs prints | A: the label of the current tab. B: each panel with its label. The component has A, because the paper then shows what the screen shows |
| Q-4 | What shows when the row has more tabs than space? | A: the row scrolls and its end fades. B: a Menu at the end lists each tab. The component has A. B can come later with no change of the props |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Tabs | component | A row of names that shows 1 of several panels, or links to sister pages |
| tab | anatomy | 1 name in the Tabs |
| panel | anatomy | The content that 1 tab shows. The vocabulary has the panel of a MultiSelect. This adds a second use |
| closable | state | A tab that the user can close |
| tabList | behaviour | The keys, the focus and the panels of the Tabs |
