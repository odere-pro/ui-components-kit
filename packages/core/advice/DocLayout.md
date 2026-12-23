---
description: "The layout of a document, a guide or a settings page: navigation on the left, the title and the text, and an optional outline on the right."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# DocLayout

## Use it when

- The page is one document that the user reads from the start to the end.
- The page is a guide, a reference or a settings page.

## Use something else when

- The page is a screen of an app, such as a dashboard: use a Frame with a PageTitle.
- You need one topic of a long document: use a Part in the DocLayout.

## Needs

- A navigation in the slot `left`: a PartNav for the parts of the page, or an AppNav for the pages.
- `rightLabel` when the slot `right` has content.

## Slots

- `default`: the text of the document. Use one Part for each topic of a long document.
- `left`: the navigation. It is a top bar on a phone.
- `right`: the outline, such as a Toc. Leave it out when the document is short.

## Accessibility

- `title` is the only `h1` of the page. A Part in the DocLayout has `level` 2, and a Section in it has `level` 3.
- `leftLabel` and `rightLabel` name the side columns for a screen reader.
- Set `skipLabel`, so a keyboard user can jump over the navigation.

## Mistakes

- A second `h1` in the text. A Part writes an `h1` when you do not set its `level` to 2.
- A Frame around the DocLayout, or a Frame in it. The page then has 2 `main` elements.
- A PageTitle in a slot `header`. The DocLayout has no such slot, so the PageTitle does not show.
- Content in the slot `right` and no `rightLabel`. The build stops.
