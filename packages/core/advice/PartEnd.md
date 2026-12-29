---
description: "The links at the end of a part of a text: the part before, the part after and the source. A PartNav lists all parts."
tags: [advice, component]
timestamp: 2026-12-29T00:45:00Z
---

# PartEnd

## Use it when

- A long page has 2 Parts or more, or a document is 1 of a list with an order. Put the PartEnd last in each Part.
- The text has a public source that the reader can open, such as a file in a repository. Set `source`.

## Use something else when

- The links go to the pages of a list of rows: use a Pager.
- The user goes through the steps of a form: use 2 Buttons in a ButtonGroup.
- The reader needs all parts: use a PartNav.
- The row ends the full page with its version and its date: use a PageFoot.

## Needs

- A Part or a document at the address of each link. The order comes from the page. The PartEnd does not find it.
- 1 link or more. The first part has no `previous`, and the last part has no `next`.

## Accessibility

- `label` is the name of the navigation. Each PartEnd on a page needs its own name, such as "After: Start".
- Write the name of the part in each link, such as "Next: Use it". "Next" alone does not tell the place.
- `externalHint` tells a screen reader that the source opens in a new tab.
- A link to the `id` of a Part moves the focus to that Part.

## Mistakes

- An arrow in the text, such as "Next →". A screen reader reads it, and the PartEnd draws its own icon.
- An `href` with the `id` of a part that moved or has a new name. The link goes nowhere, and no error shows.
- A margin above a PartEnd in a Part. The Part gives the space when the PartEnd is its last element.
