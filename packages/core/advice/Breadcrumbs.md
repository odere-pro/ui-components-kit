---
description: "The path from the top of an app to the open page, where each level above the page is a link. It shows the place of a deep page, not all pages of the app."
tags: [advice, component]
timestamp: 2026-12-28T21:40:00Z
---

# Breadcrumbs

## Use it when

- The app has pages 2 levels or more under its main navigation, such as a product in a group of products.
- The user comes to a deep page from a search or a message, and does not know its place.

## Use something else when

- The links go to the main pages of an app: use an AppNav. Breadcrumbs do not replace it.
- The links go to the parts or the sections of 1 long page: use a PartNav or a Toc.
- The links go to sister pages at the same level: use Tabs with `href`.
- The page has 1 link back: use a Link.
- The items are the steps of a task: use a ProgressBar.
- The app has only 1 level, or the links are the pages that the user visited: leave the Breadcrumbs out.

## Needs

- A place at the start of the content, in the default slot of the Frame. For a bar over the content, set `inBar`.
- A PageTitle or a title of the page. In a container under 440 px, the Breadcrumbs show only the link to the level directly above, so the title gives the name of the page.

## Accessibility

- `label` is the name of the navigation, such as "Path". Give it a different name from each other navigation on the page.
- The last item is the current page. A screen reader reads "current page" on it, and it is not a link.
- The links work with no script. An app with its own router listens to the native `click` event.

## Mistakes

- Breadcrumbs in the slot `header` of a Frame or in the top bar of a phone. The muted text is too weak there.
- An item before the last one with no `href`. The build stops.
- The list ends with the level above the page. The last item is always the current page, so that level is then no link.
