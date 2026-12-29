---
description: "A text that takes the user to another page, another site or another place on the page. For an action, use a Button."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Link

## Use it when

- The user goes to another page or to a place on this page, such as the page of an order.
- The user goes to another site. Set `external` and `externalHint`, and the Link opens a new tab.

## Use something else when

- The user starts an action, such as save or delete: use a Button.
- The links are the pages of an app: use an AppNav.
- The links are the parts or the sections of a document: use a PartNav or a Toc.
- The links are the path to the current page: use Breadcrumbs.
- The button opens a list of actions: use a Menu.

## Slots

- `labelContent`: a label with code or strong text, in place of the text of `label`. Put no control in it.

## Accessibility

- Write a label that names the target also when the user reads it alone: "Read the order guide".
- With `labelContent`, a screen reader reads the content of the slot. Give the same words in `label`.
- `current` tells a screen reader that the Link points to the open page. Use it in a list of Links.

## Mistakes

- A label such as "here" or "Read more". The user cannot tell where it goes.
- `external` with no `externalHint`. The Link opens a new tab, but a screen reader does not say so.
- `href="#"` with a script. Use a Button for an action.
- An icon or an arrow in the label of an external Link. The Link adds its own icon.
