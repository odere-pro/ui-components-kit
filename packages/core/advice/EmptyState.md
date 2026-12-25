---
description: "A block that takes the place of an empty list or view: it tells why there is no data, and one button starts the next step."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# EmptyState

## Use it when

- A list or a view has no data yet, such as an app with no runs.
- A filter or a search gives no result, and the button clears it.

## Use something else when

- The data did not load: use an ErrorNote.
- The text is a note next to the content: use a Callout.
- The view has data: use a DataTable or a Table.

## Needs

- A listener for the event `start` that does the next step. The button only sends the event.

## Slots

- `icon`: a decorative icon of 20 px above the title. Use a string of `@odere-pro/ui-components-kit-icons` with `set:html`.
- `buttonIcon`: an icon of 16 px in the button.

## Accessibility

- Set `level` so that the headings of the page keep their order. It is 3 when you do not set it.
- A screen reader reads the title with the button.
- The EmptyState is not a live region. When a filter empties a list, say it in an element with `role="status"`.

## Mistakes

- An EmptyState while the data loads. The user reads that there is no data, and that is not known yet.
- `seal` on a page that has another `seal` button. The seal marks the one main action.
- A `buttonLabel` such as "OK". Name the step: "Start a run".
- No listener for `start`. The button shows, but it does nothing.
