---
description: "The large title of an app screen, with 1 opening sentence, on a soft ink background."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# PageTitle

## Use it when

- The page is a screen of an app, such as a list of orders or a queue of runs.
- The screen has 1 name and 1 sentence that tells what the user does there.

## Use something else when

- The page is a document, a guide or a settings page: use a DocLayout. It writes its own title.
- The title names a unit of a long page: use a Part or a Section.

## Needs

- A Frame, with the PageTitle in its slot `header`. There the background reaches the edges of the content.

## Accessibility

- `title` is the `h1` of the page, so the page has no other `h1`.
- The background is hidden from a screen reader. It reads the title, then the lead.

## Mistakes

- A PageTitle outside a Frame. The title then keeps its large size on a phone.
- A PageTitle in a DocLayout. The page then has 2 `h1` elements.
- A button that you put on top of the title. Put the actions under it, in the default slot of the Frame.
- An empty `lead`. The build stops. Leave the prop out when there is no lead.
