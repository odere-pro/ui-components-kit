---
description: "The large title of an app screen with 1 opening sentence, on a soft ink background. A page has 1. A DocLayout writes its own title."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# PageTitle

## Use it when

- The page is a screen of an app, such as a list of orders or a queue of runs.
- The screen has 1 name and 1 sentence that tells what the user does there.
- The page is the start page of a document site. Its first area, before part 1, tells what the site is and where to start. Set `tallMesh` there: the background is then as high as the window and goes on behind the Cards under the title.

## Use something else when

- The page is another document, a guide or a settings page: use a DocLayout. It writes its own title.
- The title names a unit of a long page: use a Part or a Section.

## Needs

- A Frame, with the PageTitle in its slot `header`. There the background reaches the edges of the content.

## Accessibility

- `title` is the `h1` of the page, so the page has no other `h1`.
- The background is hidden from a screen reader. It reads the title, then the lead.
- A Card directly under the title has `level={2}`, because the title is the `h1`.

## Mistakes

- A PageTitle outside a Frame. The title then keeps its large size on a phone.
- A PageTitle in a DocLayout. The page then has 2 `h1` elements.
- A button that you put on top of the title. Put the actions under it, in the default slot of the Frame.
- `tallMesh` on a screen of an app. It is for the start page of a document site only.
- A Link or a muted text on the tall background, outside a Card. Its contrast is too low there. Put it in a Card.
- A seal Button on the tall background. Put it lower on the page.
- An empty `lead`. The build stops. Leave the prop out when there is no lead.
