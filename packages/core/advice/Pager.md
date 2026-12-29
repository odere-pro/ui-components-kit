---
description: "The controls under a long list of rows: the previous page, the next page, the page numbers and the range in view. For the parts of a text, use a PartEnd."
tags: [advice, component]
timestamp: 2026-12-28T23:30:00Z
---

# Pager

## Use it when

- A Table or another list has more rows than 1 page shows, such as 240 orders. Put the Pager under it.
- The user chooses how many rows a page shows. Set `sizes`.
- Each page of the list has its own address. Set `href`.

## Use something else when

- The user looks for the rows with 1 value: use a FilterBar.
- The user knows a part of the name of a record: use a SearchDialog.
- The links go to the parts of a long document: use a PartNav.
- The links go to the part before and the part after in a text: use a PartEnd.
- The user goes through the steps of a form: use 2 Buttons in a ButtonGroup.
- The list has 1 page, and the user does not choose the number of rows: leave the Pager out.

## Needs

- `page`, `pages` and `range` from the page that owns the list. The Pager counts no row and keeps no state.
- With `href`: an address with `{page}` in it, such as "/orders?page={page}". It works with no script.
- With no `href`: code that listens to `changePage`, loads the rows and gives the new `page` and `range`. Set `loading` while it waits.
- With `sizes`: `sizeLabel`, and code that listens to `changeSize`. It gives the new `size`, and the page that holds the first row of the old range, or page 1.
- With no `href` too: a script that asks the server for the Pager of the new page, and gives its `nav` to `pageChoice.showPage(root, next)` of `@odere-pro/ui-components-kit-core`. The focus and the status region stay.

## Accessibility

- `label` is the name of the navigation. 2 Pagers on a page need 2 names.
- `pageLabel` is the name of a number for a screen reader, such as "Page {page}".
- A screen reader hears `range` after each change, so write it as a full text: "51 to 100 of 1,240".
- "Previous" on the first page and "Next" on the last page stay in the Tab order, so the focus is never lost. A press on them does nothing.

## Mistakes

- A `range` with a number that the page did not format. The Pager writes the text as it is.
- A `size` that is not in `sizes`, or a `pageLabel` with no `{page}`. The build stops.
- An empty list with `pages` 0. The build stops: an empty list has 1 page.
- No `range`. In a narrow container the user then sees only the current number.
