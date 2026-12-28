---
description: "A numbered list of links to the parts of a long page, that marks the part in view."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# PartNav

## Use it when

- A long page has 2 or more Parts, and the reader jumps between them.
- The page has a side column: put the PartNav in the left slot of a DocLayout.

## Use something else when

- The links go to the sections of 1 part: use a Toc.
- The links go to the pages of an app: use an AppNav.
- The steps show how far a task is: use a ProgressBar.
- The numbers are the pages of a list of rows: use a Pager.

## Needs

- A Part for each entry, with the same `id` and `number`, in the `main` element of the page.

## Accessibility

- `label` is the name of the navigation. Give it a different name from each other navigation on the page.
- The script marks the link of the part in view with `aria-current`. The links also work with no script. The text colour alone shows it on the screen, so give the page a ProgressBar with a `detailTemplate` too.
- In a side column, a long label ends with "…". A pointer shows its full text, and a screen reader reads all of it. Put the words that tell the parts apart at the start.
- The numbers are hidden from a screen reader, because the list already tells the place.

## Mistakes

- A `number` that is not the place in the list. The first entry has "1", the next one has "2". The build stops.
- The number in the `label` too. The reader then sees "1 1. Start".
- An `id` that no Part has. The link goes nowhere, and no error shows.
- A `number` that is different from the `number` of the Part. The script then marks the wrong link or no link.
