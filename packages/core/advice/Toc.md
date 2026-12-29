---
description: "A list of links to the sections of 1 part of a text, that marks the section in view. A PartNav lists the parts of the full page."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Toc

## Use it when

- A Part or a Markdown text has 2 or more sections, and the reader jumps between them, such as the topics of a guide.
- The page has a side column: put the Toc in the right slot of a DocLayout.

## Use something else when

- The links go to the parts of a long page: use a PartNav.
- The links go to other pages: use an AppNav or a Link.
- The screen has no column for the list: use a PartMenu.
- The links are the levels above the page: use Breadcrumbs.
- The items are facts of a text, not links to its sections: use a List.

## Needs

- A Part or a Markdown with the same `part` number, in the `main` element of the page.
- A Section or a heading of level 2 for each entry, with the same `id`.
- When the titles of the sections have numbers: the same `number` in each entry, such as "1.1".
- For a page with more than 1 Part: 1 Toc for each Part. The script shows only the Toc of the part in view.

## Accessibility

- `label` is the name of the navigation, such as "On this page". Give each navigation on the page a different name.
- The script marks the link of the section in view with `aria-current`. The links also work with no script.
- In a side column, a long label ends with "…". A pointer shows its full text, and a screen reader reads all of it.

## Mistakes

- A `part` that no Part on the page has. The script hides the Toc, and no error shows.
- An `id` that no section has. The link goes nowhere, and no error shows.
- An empty list of items, or 2 items with the same `id`. The build stops. Leave the Toc out when there is no section.
- The number in the `label`, such as "1.1 Install". Put it in `number`, so the label stays the title of the section.
- A heading of level 3 in the list. The link works, but the script never marks it.
