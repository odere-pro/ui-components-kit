---
description: "The main links between the pages of an app, in a side column or in 1 line of a top bar. On a phone, a button opens them. It marks the page that is open."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# AppNav

## Use it when

- An app has 2 pages or more, and the user moves between them, such as orders, stock and settings.
- The page is a screen in a Frame. Put the AppNav in the slot `left` of the Frame.
- The app has a few pages and needs no side column. Put the AppNav in the slot `top` of the Frame: the links are then in 1 line.

## Use something else when

- The links go to the parts of one long document: use a PartNav.
- The links go to the sections of one part: use a Toc.
- The links are the levels above the current page: use Breadcrumbs.
- The page has one link in a text: use a Link.
- The links go to sister pages under 1 page of the app: use Tabs with `href`.
- The app has more places than the list can show: add a SearchDialog.
- The button opens a list of actions, not of pages: use a Menu.

## Needs

- A Frame around it. The Frame changes the list to a top bar when the screen is narrow.
- `current: true` on the item of the open page. Set it again for each page.
- `group` on each item when a list is long, such as 40 documents under "Guides" and "Decisions". Put the items of 1 group next to each other, and the items with no group first.
- `count` on an item with new or open things, such as "3". Write the number as the reader writes it.
- `value` in place of `href` on an item that opens a part of the app with no address of its own, such as a dialog. Listen to the event `chooseItem`.
- An `icon` on each item, when the Frame has `leftRail` or the AppNav is in the slot `phoneNav`.
- `moreLabel`, such as "More", when the AppNav is in the slot `top` and all its links can be wider than the bar. The links that do not fit go to a list under this button. The current page stays in the bar.

## Slots

- `end`: the tools at the end of the top bar, such as a ModeSwitch or a Button with `iconAlone`. In the slot `top` of the Frame it shows at each width. In the slot `left` it shows only on a phone.

## Accessibility

- `label` is the name of the navigation. `menuLabel` is the name of the button that opens the list on a phone.
- A screen reader reads "current page" on the item with `current`.
- Escape closes the open list, and the focus goes back to the button.
- The Tab key goes through the links in the order of `items`, then to the button "More", then to the tools.

## Mistakes

- An AppNav outside a Frame. It stays a list on a phone and never becomes a top bar.
- An item with a `href` and a `value`, or with neither. The build stops.
- More than 5 items in the slot `phoneNav`. The labels then end with "…".
- 2 items with `current`, or an empty `items` list. The build stops.
- An `icon` name that the library does not have. The build stops. Write a name such as `chat_multiple`, with no size.
- A control in the slot `end` that the user also needs on a wide screen, with the AppNav in the slot `left`. It does not show there. Put the AppNav in the slot `top`.
- The same label in 2 groups, such as "Overview". In the slot `top` the names of the groups do not show.
- A `group` together with `moreLabel`, or 1 group in 2 places. The build stops.
- More than 2 tools in the slot `end`. On a phone they take the space of the page name.
- Many links in the slot `top` with no `moreLabel`. The bar then scrolls to the side.
- A label of more than 50 letters in the slot `top`. When its page is open, the label ends with "…", and no part of the page shows the full text.
- Icons in the slot `top` with many links. They take the space of the texts.
