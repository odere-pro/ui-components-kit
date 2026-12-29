---
description: "A row of chips above a table or a list of cards. A press shows only the rows of 1 value, and a text tells how many show. A search by name can join it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# FilterBar

## Use it when

- The user reads the rows of 1 value at a time, such as the orders with the result "Fail".
- The table is a DataTable with many rows. Put the FilterBar directly above it.
- The page has a list of cards, such as the TaskCards of an agent, and the user looks for 1 state.
- The user looks for a row or a card by its name. Add a Field and give its `id` in `searchField`.
- The table is a Table with a Button, a Link or a Menu in each row.

## Use something else when

- The table is short: use a Table with no filter.
- The user picks a value in a form: use a Select.
- The user picks an action: use a Menu.
- Each name shows another view, not fewer rows: use Tabs.
- The list is only too long, and the user reads all of it: use a Pager.
- The user picks several answers of a form: use a CheckboxGroup or a Checkbox for each.
- The user looks for a page or a record in the full app: use a SearchDialog.
- The user gives several words to an item: use a TagField.
- The Buttons do not filter: use a ButtonGroup.

## Needs

- A DataTable or a Table on the same page. The prop `table` is the `id` of that table. For cards, use `list` in place of `table`.
- For a DataTable: its prop `filterColumns`. It names the columns that the chips read.
- For a Table: the slot `rowsContent`, with `data-values` on each `tr` of the `tbody`, such as `<tr data-values="waiting">`. A row with 2 filter values has a space between them.
- A row can have a note under it (see the Table). The count leaves the notes out, and a note goes away with its row.
- For cards: `list` is the `id` of a `ul` with an `li` for each card. Put `data-values` on each `li`, such as `<li data-values="error">`, and name the `ul` with `aria-label` or `aria-labelledby`.
- For a search: `searchField` is the `id` of a Field with `type="search"`. The name of an item is its first `th` or heading, or its `data-name`.
- Code that changes the text of the search field sends an `input` event on the `input` too. Without it, the items stay as they are. A reset of the form needs no event.

## Accessibility

- `label` names the group of chips for a screen reader, such as "Filter by result".
- `count` is the text that a screen reader hears after each press. It also shows under the chips.
- 1 chip is always on. A press on that chip changes nothing.
- A link or an address that goes to a row turns on the first chip when another chip hides that row. So give a row an `id`, and a link to it always works. A search text stays, and it can still hide the row.

## Mistakes

- A `table` that no element has as its `id`. The FilterBar stays hidden, and no error shows.
- `table` together with `list`, or none of the 2. The build stops.
- A `data-values` on the card in place of its `li`. The FilterBar stays hidden.
- A Table with no `data-values` on its rows. The FilterBar stays hidden, because no chip can find a row.
- A first chip whose `value` is not empty. The build stops, because no chip shows all rows.
- A `count` without `{caption}`, or a chip `value` with a space. The build stops.
- A chip `value` that does not match the cell text or the `data-values` exactly. "pass" does not match "Pass", so the chip shows no row.
