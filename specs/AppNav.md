---
description: "The spec of the AppNav: the links between the pages of an app, as a list in the side column and as a top bar on a phone."
tags: [spec, component]
timestamp: 2026-12-22T12:50:00Z
---

# AppNav

Bottom line: an AppNav shows the links to the pages of an app and marks the current page. It is a list in the side column. On a phone it is a top bar with a button that opens the same list.

## Purpose

- The user moves between the pages of the app and sees which page is open (S-1, S-5).
- A page puts it in the left slot of the [Frame](Frame.md). The Frame gives the side ground, the padding of S-1 and the height of the top bar.
- The navigation row, its hover state and the top bar of a phone are one component. They hold the same links, and the step of the Frame changes only their form.
- The [PartNav](PartNav.md) links to the parts of one document. The AppNav links to the pages of an app.
- The AppNav is a native `nav` element with a list of native links. A link works with no script.
- The current page has `aria-current="page"`.
- On the top bar step, the bar shows a button and the label of the current page. The button opens and closes the list (disclosure pattern of the Authoring Practices for Accessible Rich Internet Applications (ARIA)). It has `aria-expanded` and `aria-controls`.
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
| link | `a` | `link` | One page: an optional icon and its label |
| end slot | The slot `end` | None | One control at the end of the top bar |

- The page name has `aria-hidden="true"`, because the current link and the `h1` give the same text.
- A long label wraps. The row then grows from its least height (Q-7).
- The list on the top bar step opens under the bar, over the page, on the side ground.
- The open list scrolls inside the height of the viewport less the bar. The [Frame](Frame.md) does not cut a top bar that holds a button with `aria-expanded` (Q-9).
- The app name shows only in the side column. The button, the page name and the slot `end` show only on the top bar step. With no current item, the bar has no page name.
- The page name ends with "…" when the bar has no space for it. The current link has the full text.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the navigation for a screen reader |
| `appName` | `string` | No value | The name of the app above the list |
| `menuLabel` | `string`, required | None | The label of the button that opens the list on the top bar step |
| `items` | Array of `{ label, href, icon, current }`, required | None | The links, in their order |
| `items[].label` | `string`, required | None | The name of the page |
| `items[].href` | `string`, required | None | The address of the page |
| `items[].icon` | `string` | No value | The name of an icon of M-2, for example `chat_multiple`. The search icon has the name `filters`. The AppNav refuses a name that the library does not have |
| `items[].current` | `boolean` | No value | The user reads this page now. One item or none has it |

- The AppNav sends no event. The links are native.
- Core refuses an empty `label`, an empty `menuLabel`, an item with an empty `label` or `href`, an empty array and 2 items with `current`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | A link to a page that is not open | Muted text on the side ground with no underline (Q-3, C-1, C-2) |
| hover | The pointer is over a link | The quiet fill fades in 150 ms, and the text has `color.text` (M-3, C-6) |
| focus-visible | A link has the keyboard focus | The 2 px ring in `color.focus`, from 2 px to 4 px inside the edge of the row, as an entry of a menu (S-1, L-4) |
| current | The link has `aria-current="page"` | The page ground, `color.text` and weight 500 (Q-1) |
| top bar | The Frame is on its top bar step | A bar of 55 px with the button and the page name (S-5) |
| open | The user opened the list on the top bar step | The list under the bar, with rows of 55 px (S-5, L-3) |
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
| `space.3` | `--ui-space-3` | 8 px | L-3 | The padding of a link and the icon to the label (Q-4) |
| `space.4` | `--ui-space-4` | 13 px | L-3, S-5 | The button to the page name in the bar, and the padding of the open list at its sides and below |
| `space.5` | `--ui-space-5` | 21 px | L-1, L-3 | The app name to the list, and the padding of the bar at its sides |
| `size.icon.alone` | `--ui-size-icon-alone` | 20 px | M-1 | The icon of a link. The drawing has the size, so the style does not read the variable (Q-2) |
| `type.label.*`, `type.body.*`, `type.h4.*` | `--ui-type-label-*`, `--ui-type-body-*`, `--ui-type-h4-*` | The roles of T-2 | T-2 | The app name and the page name, a link, the current link |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `nav`, `ul` and `a`, with a name and `aria-current="page"` (WCAG 1.3.1, 4.1.2). A native `button` with `aria-expanded` on the top bar step. The order of the links is the same on each page (WCAG 3.2.3). The open list does not cover the focused control: it closes when the focus leaves it (WCAG 2.4.11). In forced colours, the current link has the colours of a selected item |
| DS-2 | Muted text on the side: 5.62 and 5.84 to 1, and 6.39 and 4.77 to 1 in classic. `color.text` on the page fill: 16.00 to 1 or more in each theme (C-5). `color.text` on the quiet fill of the side: 11.76 to 1 or more. The focus ring on the side: 4.17 to 1 or more. The page fill on the side has only 1.04 to 1.14 to 1, so the weight and the text colour also mark the current link. The weight is not a colour (WCAG 1.4.1) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms AppNav, appName, menuLabel, end, app-nav, current, hover, focus-visible and label |
| DS-5 | Each link has a 2 px ring inside its edge, so the ring does not touch the next link (L-4). In forced colours, the ring of the current link has the text colour of a selected item |
| DS-6 | A link is 34 px high in the side column and 55 px high in the open list (L-3). Each meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The fade of the fill in 150 ms. The list opens at once. Reduced motion sets the fade to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Pages", appName: "Runs", menuLabel: "List of pages", items: [{ label: "Home", href: "#home", icon: "home" }, { label: "Chats", href: "#chats", icon: "chat_multiple", current: true }, { label: "Files", href: "#files", icon: "folder" }, { label: "Settings", href: "#settings", icon: "settings" }] }` | 4 links with the second one current |
| `noCurrent` | As `default`, with no `current` | A page that is not in the list |
| `noIcons` | As `default`, with no `icon` | Labels only |
| `long` | As `default`, with the label "The weekly report of the open orders of each store" on the current link | A label that is longer than the column |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `topBar` | As `default`, in a Frame of 390 px | The top bar, closed |
| `topBarOpen` | As `topBar`, after a click on the button | The open list |
| `wide` | As `default`, in a Frame of 1440 px | The list in the side column |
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
