---
description: "The states of a part and how to show each one, for the skill astro-build."
tags: [reference, astro-kit]
timestamp: 2026-12-23T12:00:00Z
---

# The states of a part

Bottom line: a part is done when it shows its data, no data, an error, a wait and a long text. Write each state before you say that the part is done.

| State | What the user must see | How to find the component |
|---|---|---|
| No data | Why the place is empty, and 1 next step | `EmptyState` in `index.md` |
| Error of a load | What went wrong, and a way to try again | `ErrorNote` in `index.md` |
| Error of a form value | The message at the field, and the value that the user wrote | The table "Props" of the field component |
| Wait | Words that say what the app does now | The table "Props" of the component, or a text with `role="status"` |
| Long text | The whole text or a clear cut, and no sideways scroll | A test with a name of 60 characters and a word of 40 |
| Many rows | A name for the table, and a filter or pages | The pattern for a table with a filter |

## Rules

- Show 1 of the states in the place of the data: `failed ? … : rows.length === 0 ? … : …`.
- Set the level of the heading in each state. The headings of the page must keep their order.
- Do not show an empty table. A table with no row says nothing.
- Do not use an error text such as "Something went wrong". Say what the user can do.
- The build shows only the state of the build data. Change the data 1 time for each state and look at the page.
