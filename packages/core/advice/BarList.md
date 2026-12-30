---
description: "Named rows, each with a bar and its number, to find the largest thing or the one that is near its limit. A row can be a link to its thing."
tags: [advice, component]
timestamp: 2026-12-28T22:10:00Z
---

# BarList

## Use it when

- The user wants to see which named thing is the largest or is near its limit, and to go to it.
- The reader compares about 2 to 20 named things and needs the number of each one, such as the orders of each store.
- Each row uses a part of its own limit, and all rows have the same unit, such as the storage of each team. Set `limit`.
- A row leads to the page of its thing. Set `href`.
- The list ends with a sum. Give it in `total`.
- A small card holds many rows. Set `compact`: under 440 px, a row is then 34 px high.

## Use something else when

- The values are in the order of time: use a BarChart for steps or days, or a LineChart for the direction.
- 1 measured value stands against a budget or a target: use a BarChart.
- The measures have different units, or a target that is not a limit: use a BulletChart.
- 1 task goes from start to end: use a ProgressBar.
- Each thing has 2 or more values: use a Table.
- The figures are 2 to 6 totals that nobody compares: use StatTiles.

## Accessibility

- `title` names the list for a screen reader. It is always required. With `titleHidden`, put a heading above that says the same.
- A screen reader reads the name, the number and the note of each row. It does not read the bar.
- The link of a row is its name, so write a name that makes sense alone.

## Mistakes

- A value above its limit with no `note`. The bar is full and no more, so say it in words, such as "Over by 40".
- A `marked` with no `markedLabel`. The colour is a sign for the eye only, so write what the row is, such as "Your store". The build stops.
- A `max` or a `marked` with a `limit`, or a `tone` with no `note`. The build stops.
- A `limit` for only some rows of different kinds. A row with no `limit` then has no bar.
- The sum as the last item of `rows`. Its bar is then the longest one, and each other bar looks small. Use `total`.
- Rows in a random order. The BarList sorts nothing, so sort the rows in the page.
- A `text` with no unit when the title does not name it. The BarList formats no number.
