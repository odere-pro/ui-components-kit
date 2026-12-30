---
description: "The outer columns of an app screen. The navigation is at the side or at the top, the content is in the middle, and a right column is optional. For a document, use a DocLayout."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Frame

## Use it when

- The page is a screen of an app, such as a list, a queue or a dashboard.
- Put the Frame in the layout file of the app, one time for each page.

## Use something else when

- The page is a document, a guide or a settings page: use a DocLayout. It has a Frame in it.
- You group the parts of one item on a screen: use a Card.
- You put independent parts next to each other in the content: use a CardGrid in the Frame.

## Needs

- A navigation in the slot `left` or in the slot `top`, such as an AppNav.
- A PageTitle in the slot `header`. It gives the page its `h1`.
- `leftLabel`, also when the page has a slot `top` and no left column. It then has no effect.
- `rightLabel` when the slot `right` has content.
- `sideControls` when the user must be able to resize or collapse the side columns. The browser keeps the choice in its local storage, in 4 keys that start with `odere-pro-`.
- With `sideControls`, the script `sideColumns.prePaint` of `@odere-pro/ui-components-kit-core` in the `head`. It sets the saved widths before the first paint. If your policy refuses inline scripts, serve its text as a file and load it with `<script src>`.
- `rightWideOnly` when the page gives the content of the slot `right` in another place too, such as a PartMenu in each Part. The column then shows only when the Frame has 1266 px or more.
- `leftRail` when a collapsed left column must still show the icons of the AppNav. Give each page of the AppNav an `icon`.
- `rightOverlay` when the user needs the right column next to the work on a narrow screen, such as a chat. Its button then opens it over the content.
- `bottomLabel` when the slot `bottom` has content. `bottomClosed` closes the panel.
- A key for a side: call `sideColumns.setSideOpen(document, 'left', open)` of core. The event `changeSide` tells the page each change.

## Slots

- `default`: the content of the page, in the `main` element.
- `top`: a bar over the full width that stays at the top, with an AppNav in it. With `top` and an empty slot `left`, the page has no left column.
- `left`: the navigation. It is a top bar on a phone. With a slot `top`, it is a second bar on a phone, and it scrolls away.
- `header`: a PageTitle over the full width of the main column, above the content. With `tallMesh`, its background goes on behind the content, and the content stays on top.
- `right`: more about the page, such as a Toc. On a narrow screen it goes under the content. With `rightWideOnly` it does not show there. With `rightOverlay` a button opens it.
- `bottom`: a panel that stays under the content, such as a log.
- `status`: a StatusBar. It stays at the bottom of a wide screen.
- `phoneNav`: an AppNav with 5 pages or fewer. It shows only on a phone, at the bottom of the screen. Give it a `label` that is not the one of the AppNav in the slot `left`.

## Accessibility

- `leftLabel` and `rightLabel` name the side columns for a screen reader.
- Set `skipLabel`, so a keyboard user can jump over the navigation to the content.
- The slot `top` is the banner of the page. The Tab key goes from the skip link to it, then to the left column.
- Each side column takes the focus, so the keyboard can scroll it.
- With `sideControls`, `leftLabel` and `rightLabel` also name the edge and the button of each column.

## Mistakes

- A text that must always show, such as a legal notice, in a side column with `sideControls`. It goes away when the user collapses the column. Put it in the default slot.
- A bar that stays at the top of the content, with no 55 px (`space.7`) free at its start. With `sideControls`, the button of a collapsed left column covers its text.
- `rightWideOnly` for content that is in no other place. A reader with a small screen then never sees it.
- Your own muted text in the slot `left` or `top`. On a phone, the bar is glass and the content shows through it. Give the text the variable `--ui-color-text`.
- `leftRail` or `rightOverlay` with no `sideControls`. The build stops.
- A StatusBar with so many items that they do not fit on 1 line. In the slot `status` of a wide screen, they are cut.
- A second Frame or a `main` element in the content. The Frame renders the one `main` of the page.
- Content in the slot `right` and no `rightLabel`. The build stops.
- The same AppNav in the slot `top` and in the slot `left`. Put the pages of the app in one of them.
- A PageTitle in the default slot. It gets the padding of the content and does not reach the edges.
- A long list of Links in the slot `left`. The top bar of a phone cuts it. An AppNav opens as a list.
- `sideControls` and no `sideColumns.prePaint` in the `head`. The columns then change their width once after each load.
