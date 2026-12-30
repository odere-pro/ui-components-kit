---
description: "The spec of the AppNav: the links between the pages of an app, as a list in the side column, as 1 line in a top bar and as a top bar on a phone."
tags: [spec, component]
timestamp: 2026-12-22T12:50:00Z
---

# AppNav

Bottom line: an AppNav shows the links to the pages of an app and marks the current page. It is a list in the side column, or 1 line in the top bar of a wide window. On a phone it is a top bar with a button that opens the same list.

## Purpose

- The user moves between the pages of the app and sees which page is open (S-1, S-5).
- A page puts it in the left slot of the [Frame](Frame.md). The Frame gives the side ground, the padding of S-1 and the height of the top bar.
- An app with a few pages puts it in the slot `top` of the Frame instead. The AppNav is then the side column laid flat (S-1, Q-12): the app name, the links in 1 line, and the slot `end` with the tools of the app, for example a [ModeSwitch](ModeSwitch.md) and a [Menu](Menu.md).
- In the slot `top`, the links that do not fit go to the list of the button "More". The prop `moreLabel` gives its text. The current link always stays in the bar, and each list keeps the order of `items`.
- The button "More" opens a list of links, not an ARIA menu. The links keep their role and their look (disclosure pattern of the ARIA Authoring Practices). Escape, a press on a link, a press outside and a focus that leaves the list close it, as the list of the phone.
- The behaviour `app-nav` counts the links that fit. It counts again when the bar, a link, the texts, the tools, the fonts or the current page change. A link with the focus can move between the bar and the list. The focus then moves to the button "More", or to the same link in the bar. On a phone, it moves to the button of the phone.
- With no `moreLabel`, or while the script does not run, the links that do not fit scroll to the side in the bar.
- The navigation row, its hover state and the top bar of a phone are one component. They hold the same links, and the step of the Frame changes only their form.
- The [PartNav](PartNav.md) links to the parts of one document. The AppNav links to the pages of an app.
- The AppNav is a native `nav` element with a list of native links. A link works with no script.
- A long list can have groups, from `items[].group`, for example "Guides" and "Decisions" in a list of documents. Each group is a list of its own, and its visible name is also its name for a screen reader (Q-16). The items with no group come first.
- The groups are for the side column and the list of a phone. In the slot `top` of a wide Frame, the bar shows the links in 1 line with no group names. So each label must make sense without its group: 2 groups never both have a link "Overview". A list with groups has no button "More".
- The current page has `aria-current="page"`.
- On the top bar step, the bar shows a button and the label of the current page. The button opens and closes the list (disclosure pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA)). It has `aria-expanded` and `aria-controls`. While the list is open, the button has the ink fill (K-1, Q-15).
- The behaviour `app-nav` of the core package owns the open state. With no script, the button does not show, and the list shows in the flow of the page (Q-6). The media feature `scripting` selects this look, so the page does not move when the script starts. If a browser runs scripts but the script of the page does not load, a phone shows no list (Q-11).
- Escape closes the list and gives the focus back to the button. A press on a link, a press outside and a focus that leaves the AppNav close the list.
- The list on a phone does not take the page away: the rest of the page stays in the Tab order after the list.
- The AppNav writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the links in their order. On the top bar step, Tab moves to the button first. The control of the slot `end` comes after the links.
- Screen reader: it reads the name of the navigation, the count of links and "current page" on the current link.
- In print, the AppNav does not show.
- The AppNav holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `nav` | `root` | The navigation of the app |
| app name | `p` | `app-name` | The name of the app above the list, from the prop `appName` |
| menu button | A quiet [Button](Button.md) | `menu-button` | Opens the list on the top bar step |
| page name | `p` with `aria-hidden="true"` | `page-name` | The label of the current page in the top bar |
| list | `ul` | `list` | The links |
| group | `li` with a `p` and a `ul` | `group` | The name of a group and its links |
| link | `a`, or a `button` for an item with a `value` | `link` | One page, or one action: an optional icon, the label and an optional count |
| icon | `span` with `aria-hidden="true"` | `icon` | The icon of an item. On the icons-only form, a pointer on it shows the label and the count in a native `title` |
| count | `span` | `count` | A small number at the end of the row. A screen reader reads it after the label |
| more | `div` | `more` | The button "More" and its list. It shows only in the slot `top`, when a link does not fit |
| more button | A quiet [Button](Button.md) with the icon `chevron_down` | `more-button` | Opens the list of the links that do not fit |
| more list | `ul` | `more-list` | The links that do not fit, on a card as a menu (K-4) |
| end slot | The slot `end` | `end` | The controls at the end of the bar |

- The page name has `aria-hidden="true"`, because the current link and the `h1` give the same text.
- A long label wraps. The row then grows from its least height (Q-7).
- The list on the top bar step opens under the bar, over the page, on the side ground.
- The open list scrolls inside the height of the viewport less the bar. The [Frame](Frame.md) does not cut a top bar that holds a button with `aria-expanded` (Q-9).
- The app name shows in the side column and in the slot `top` from 880 px. The button and the page name show only on the top bar step. The slot `end` shows on the top bar step, and in the slot `top` on each step. With no current item, the bar has no page name.
- The page name ends with "…" when the bar has no space for it. The current link has the full text.
- In the slot `top`, a long app name wraps at 288 px, and a long current link ends with "…" when the bar has no space for it. A screen reader reads the full text. The other links go to the list "More".

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the navigation for a screen reader |
| `appName` | `string` | No value | The name of the app above the list |
| `menuLabel` | `string`, required | None | The label of the button that opens the list on the top bar step |
| `moreLabel` | `string` | No value | The text of the button with the links that do not fit in the slot `top`, for example "More". It has no effect in the side column |
| `items` | Array of `{ label, href, value, icon, count, current, group }`, required | None | The links, in their order |
| `items[].label` | `string`, required | None | The name of the page |
| `items[].href` | `string` | No value | The address of the page. An item has a `href` or a `value`, and not both |
| `items[].value` | `string` | No value | Makes the item a `button`, and names it in the event `chooseItem` |
| `items[].count` | `string` | No value | A short number after the label, for example "3". The page writes it in its own language |
| `items[].icon` | `string` | No value | The name of an icon of M-2, for example `chat_multiple`. The search icon has the name `filters`. The AppNav refuses a name that the library does not have |
| `items[].current` | `boolean` | No value | The user reads this page now. One item or none has it |
| `items[].group` | `string` | No value | The name of the group of the item. The items of 1 group are next to each other |

| Event | Payload | When |
|---|---|---|
| `chooseItem` | `{ value }` | The user presses a button item. The page then does the work |

- The event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). In Svelte the listener is `onchooseItem`, and in React `onChooseItem`. The links are native and send no event.
- On a phone, and in the list "More", a press on a button item closes the list first. The focus goes back to the button of the list. Then the event goes out, so a dialog that the page opens gives the focus back to a control that shows.
- Core refuses an empty `label`, an empty `menuLabel`, an item with an empty `label`, an empty array and 2 items with `current`. It also refuses an item with a `href` and a `value`, or with neither. A button item with `current` and 2 items with the same `value` are errors too. It also refuses a group in 2 places, an item with no group after a group, and a group together with `moreLabel`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | A link to a page that is not open | Muted text on the side ground with no underline (Q-3, C-1, C-2) |
| hover | The pointer is over a link | The quiet fill fades in 150 ms, and the text has `color.text` (M-3, C-6) |
| focus-visible | A link has the keyboard focus | The 2 px ring in `color.focus`, from 2 px to 4 px inside the edge of the row, as an entry of a menu (S-1, L-4) |
| current | The link has `aria-current="page"` | The page ground, `color.text` and weight 500 (Q-1) |
| icons only | The AppNav is in the slot `left` of a Frame with `leftRail`, and the side is collapsed | A column of icons, 34 by 34 px each. The label stays for a screen reader. A count shows as a square mark of 5 px. The current item has a line of 3 px at its start edge (Q-18) |
| slot `phoneNav` | The AppNav is in the slot `phoneNav` and the Frame has less than 880 px | 1 line of 55 px: each item has an equal part, with its icon above its label (Q-19) |
| slot `top` | The AppNav is in the slot `top` and the Frame has 880 px or more | A bar of 55 px: the app name, the rows in 1 line and the slot `end` (S-1) |
| more open | The user opened the list "More" | A card under the button, with rows of 34 px (K-4, S-1) |
| top bar | The Frame is on its top bar step | A bar of 55 px with the button and the page name (S-5) |
| open | The user opened the list on the top bar step | The list under the bar, with rows of 55 px (S-5, L-3). The button has the ink fill (K-1, Q-15) |
| print | The page prints | No AppNav (C-8) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.side` | `--ui-color-side` | The side ground | S-1, C-1, C-2 | The ground, from the Frame, and the open list |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, C-6 | The app name, the page name, the current link and a link under the pointer |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2, M-1 | The other links and the icons |
| `color.page` | `--ui-color-page` | The page ground | C-1, C-2 | The fill of the current link (Q-1) |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% | K-1, M-3 | The fill of a link under the pointer |
| `color.focus`, `focus.width` | `--ui-color-focus`, `--ui-focus-width` | 2 px | L-4 | The focus ring |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The height of a link in the side column |
| `height.large` | `--ui-height-large` | 55 px | S-5, L-3 | The top bar, and a link in the open list |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of a link |
| `space.1` | `--ui-space-1` | 3 px | L-1, S-1 | Between 2 links, and above and below the text of a link (Q-4) |
| `space.3` | `--ui-space-3` | 8 px | L-3, S-5 | The padding of a link, the icon to the label (Q-4), between 2 tools, and the button "More" to its list |
| `space.4` | `--ui-space-4` | 13 px | L-3, S-5 | The button to the page name in the bar, the last link to the button "More", and the padding of the open list at its sides and below |
| `space.6` | `--ui-space-6` | 34 px | S-1 | In the slot `top`: between the app name, the links and the slot `end` |
| `type.small.*` | `--ui-type-small-*` | 13 px | T-2 | The count, and the labels in the slot `phoneNav` |
| `space.9` | `--ui-space-9` | 144 px | K-4 | The least width of the list "More". 2 times this value is the largest width of the app name in the bar and of the list (Q-14) |
| `color.surface`, `color.line`, `shadow.soft`, `radius.large` | `--ui-color-surface`, `--ui-color-line`, `--ui-shadow-soft`, `--ui-radius-large` | The card of a menu | K-4, L-4, L-5 | The list "More" |
| `space.2` | `--ui-space-2` | 5 px | K-4 | The padding of the list "More", and the name of a group to its links (Q-16) |
| `space.5` | `--ui-space-5` | 21 px | L-1, L-3 | The app name to the list, a group to the name of the next group, with the 3 px between 2 rows (Q-16), and the padding of the bar at its sides |
| `size.icon.alone` | `--ui-size-icon-alone` | 20 px | M-1 | The icon of a link. The drawing has the size, so the style does not read the variable (Q-2) |
| `type.label.*`, `type.body.*`, `type.h4.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-h4-*` | The roles of T-2 | T-2 | The app name, the page name and the name of a group, a link, the current link |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `nav`, `ul` and `a`, with a name and `aria-current="page"` (WCAG 1.3.1, 4.1.2). A native `button` with `aria-expanded` on the top bar step. The order of the links is the same on each page (WCAG 3.2.3). The open list does not cover the focused control: it closes when the focus leaves it (WCAG 2.4.11). In forced colours, the current link has the colours of a selected item |
| DS-2 | Muted text on the side: 5.62 and 5.84 to 1, and 6.39 and 4.77 to 1 in classic. `color.text` on the page fill: 16.00 to 1 or more in each theme (C-5). `color.text` on the quiet fill of the side: 11.76 to 1 or more. The focus ring on the side: 4.17 to 1 or more. The page fill on the side has only 1.04 to 1.14 to 1, so the weight and the text colour also mark the current link. In the list "More", muted text on `color.surface`: 5.62 and 5.10 to 1, and `color.text`: 16.29 and 15.12 to 1 (C-5). The weight is not a colour (WCAG 1.4.1) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms AppNav, appName, menuLabel, end, app-nav, current, hover, focus-visible and label |
| DS-5 | Each link has a 2 px ring inside its edge, so the ring does not touch the next link (L-4). In forced colours, the ring of the current link has the text colour of a selected item |
| DS-6 | A link is 34 px high in the side column and 55 px high in the open list (L-3). Each meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The fade of the fill in 150 ms. The list of the phone and the list "More" open at once. Reduced motion sets the fade to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Pages", appName: "Runs", menuLabel: "List of pages", items: [{ label: "Home", href: "#home", icon: "home" }, { label: "Chats", href: "#chats", icon: "chat_multiple", current: true }, { label: "Files", href: "#files", icon: "folder" }, { label: "Settings", href: "#settings", icon: "settings" }] }` | 4 links with the second one current |
| `noCurrent` | As `default`, with no `current` | A page that is not in the list |
| `noIcons` | As `default`, with no `icon` | Labels only |
| `counts` | As `default`, with the count "3" on Chats and "1 200" on Files | A small number at the end of 2 rows |
| `buttonItem` | As `default`, with a fifth item: `{ label: "New order", value: "new-order", icon: "add" }` | A button that looks as the links |
| `moreLabel` | As `default`, with `moreLabel: "More"` and 7 items: Home, Orders of all stores (current), Deliveries, Returns, Customers, Reports and Settings, with no `icon` | More links than a bar of 880 px holds. In the side column, it looks as a list of 7 links |
| `groups` | As `default`, with 5 items and no `icon`: All documents, then Install the service and Run a backup (current) in the group "Guides", then Use 1 database and Keep the logs for 30 days in the group "Decisions" | A list of documents in 2 groups |
| `long` | As `default`, with the label "The weekly report of the open orders of each store" on the current link | A label that is longer than the column |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `topBar` | As `default`, in a Frame of 390 px | The top bar, closed |
| `topBarOpen` | As `topBar`, after a click on the button | The open list, and the button with the ink fill (Q-15) |
| `wide` | As `default`, in a Frame of 1440 px | The list in the side column |
| `top` | As `default`, in the slot `top` of a Frame of 1440 px, with a ModeSwitch in the slot `end` | The side column laid flat |
| `topGroups` | As `groups`, in the slot `top` of a Frame of 1440 px | 5 links in 1 line. The names of the groups do not show, and a screen reader still reads them |
| `topMore` | As `moreLabel`, in the slot `top` of a Frame of 880 px | The links that do not fit are in the list "More" |
| `topMoreOpen` | As `topMore`, after a click on "More" | The open list |
| `topLong` | As `long`, with `moreLabel: "More"`, in the slot `top` of a Frame of 880 px | A long current link with its full label. A longer label ends with "…" |
| `topNarrow` | As `topMore`, in a Frame of 390 px | The top bar of a phone, with each link in its list |
| `topBarEnd` | As `long`, in a Frame of 390 px, with a Button in the slot `end` | A page name that ends with "…" |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gave the look of the current row of the navigation | Owner answer, 2026-12-22: "accept recommended". The look of the guide: the page ground, `color.text` and weight 500 (S-1) |
| Q-2 | Closed. M-1 gave an icon of 16 px in a control of 34 px. The guide draws 20 px | Owner answer, 2026-12-22: "accept recommended". 20 px. M-1 has the exception |
| Q-3 | Closed. K-11 gave each link an underline, with one exception for the PartNav | Owner answer, 2026-12-22: "accept recommended". No underline. K-11 names the AppNav |
| Q-4 | Closed. L-3 gives a control a padding of 13 px. The guide has 8 px in a row and 3 px between rows | Owner answer, 2026-12-22: "accept recommended". The values of the guide (S-1). The text of a row then lines up at 21 px with the 13 px of the side column |
| Q-5 | Closed. S-5 gave a top bar of 55 px and no content for it | Owner answer, 2026-12-22: "accept recommended". The button, the page name and the slot `end` (S-5) |
| Q-6 | Closed. No rule said how the list opens on a phone | Owner answer, 2026-12-22: "accept recommended". A list under the bar, over the page, with rows of 55 px, no scrim and no focus trap (S-5) |
| Q-7 | Closed. No rule said what a long label does | Owner answer, 2026-12-22: "accept recommended". It wraps, so the full text shows with no hover |
| Q-8 | Closed. The button of the bar shows an icon alone | Owner answer, 2026-12-22: "accept recommended". The Button with `iconAlone`, 34 by 34 px with the quiet fill (K-1, [Composer](Composer.md) Q-1). The guide draws the icon with no fill |
| Q-9 | Closed. The Frame gave the top bar a height of 55 px and let it scroll. So it cut a list that opens under the bar | Owner answer, 2026-12-22: "accept recommended". The Frame does not cut a bar that holds a button with `aria-expanded` ([Frame](Frame.md) Q-17) |
| Q-10 | To confirm. No answer names these looks of the phone: the padding, the gap and the corners of a row of 55 px, the padding of the list, its edge and the end of a long page name | Built, to confirm: 8 px in a row of 55 px, as in the side column, 13 px around the list, the side colour alone as its edge, and "…" after a long page name. In forced colours the list has a line below |
| Q-11 | To confirm. A script that does not load leaves a phone with no button and no list | Built, to confirm: accepted, because the page then does not move when the script starts. The other option shows the list in the flow until the script starts. Then each page moves as it opens |
| Q-12 | Closed. The library had no top bar for a wide window | Owner answer, 2026-12-27: option A, "Side column laid flat". The links look as in the side column, 3 px between them, and the links that do not fit are under "More" (S-1) |
| Q-13 | To confirm. The answer does not say what happens to a current link that does not fit | Built, to confirm: the current link always stays in the bar, so the user sees which page is open |
| Q-14 | To confirm. No rule gives the largest width of the app name in the bar and of the list "More" | Built, to confirm: 288 px, 2 times the least width of a menu |
| Q-15 | Closed. The button of the bar had the same look with the list open and closed | Owner answer, 2026-12-27: "all toggle buttons must have toggle state", with the option "Ink fill when on" (K-1). After Escape or a press outside, the button has the quiet fill again |
| Q-16 | To confirm. No rule gives the look of a group in the navigation | Built, to confirm: the name in the Label role and the muted colour, at the left edge of the texts of the links. 24 px before the name: 21 px and the 3 px between 2 rows. 5 px after it. In the open list of a phone, 13 px before the first name |
| Q-17 | To confirm. No rule gives the look of a count in a navigation row, or of a row that is an action | Built, to confirm: the count has the Small role in the muted colour at the end of the row, as a count of [Tabs](Tabs.md). A button item looks as a link of the list, because it does the same job for the user: it opens a part of the app. The other option is a Button under the list |
| Q-18 | To confirm. No rule gives a navigation with icons alone | Built, to confirm: 34 by 34 px for each item, the label in a native `title` that shows only on this form, the count as a square mark of 5 px (`space.2`), and a line of 3 by 21 px (`space.1`, `space.5`) for the current page. The page colour alone has too low a contrast to mark it. The other option shows a [Tooltip](Tooltip.md) on each item. An item with no icon shows the start of its label. The names of the groups hide, and 8 px more is between 2 groups |
| Q-19 | To confirm. S-5 gives a phone a top bar, and no bar at the bottom | Built, to confirm: the icon above the label in the Small role, with no fill. The current item has the page colour. The names of the groups hide. The count is 13 px (`space.4`) after the middle of the icon. A label that is too long ends with "…". The bar has the side colour and a line, so it needs an exception in L-4. Use 5 items or fewer, so that each one is 64 px wide or more on a screen of 320 px |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| moreLabel | anatomy | The prop of an AppNav with the text of the button for the links that do not fit in the top bar. Do not use: overflowLabel |
| top | anatomy | The slot of a Frame and a DocLayout for the top bar over the columns. Do not use: topbar, banner (for this slot) |
