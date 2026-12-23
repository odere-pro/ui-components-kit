---
description: "The links between the pages of an app: a list in the side column, and a top bar with a menu button on a phone."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# AppNav

## Use it when

- An app has 2 pages or more, and the user moves between them.
- The page is a screen in a Frame. Put the AppNav in the slot `left` of the Frame.

## Use something else when

- The links go to the parts of one long document: use a PartNav.
- The links go to the sections of one part: use a Toc.
- The page has one link in a text: use a Link.

## Needs

- A Frame around it. The Frame changes the list to a top bar when the screen is narrow.
- `current: true` on the item of the open page. Set it again for each page.

## Slots

- `end`: one control at the end of the top bar, such as a Button with `iconAlone`. It shows only on the top bar.

## Accessibility

- `label` is the name of the navigation. `menuLabel` is the name of the button that opens the list on a phone.
- A screen reader reads "current page" on the item with `current`.
- Escape closes the open list, and the focus goes back to the button.

## Mistakes

- An AppNav outside a Frame. It stays a list on a phone and never becomes a top bar.
- 2 items with `current`, or an empty `items` list. The build stops.
- An `icon` name that the library does not have. The build stops. Write a name such as `chat_multiple`, with no size.
- A control in the slot `end` that the user also needs on a wide screen. It does not show there.
