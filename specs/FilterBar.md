---
description: "The spec of the FilterBar: a group of chips that the behaviour filters reads to show the rows of a DataTable or a Table, or the items of a list of cards. It works together with a search by name."
tags: [spec, component]
timestamp: 2026-12-21T18:40:17Z
---

# FilterBar

Bottom line: a FilterBar is a group of chips. The user presses one chip, and the behaviour `filters` shows only the rows of a table that match the chip. The table is a DataTable, or a Table whose rows have filter values. It can also filter a list of cards, and it works together with a search field.

## Purpose

- The user shows the rows of one value of a table. One chip shows all rows.
- A page puts the FilterBar above a DataTable. The prop `table` holds the `id` of that table.
- If a row holds more than text, such as a Button or a Link, the page puts the FilterBar above a [Table](Table.md). It writes the rows in the slot `rowsContent`, and `data-values` on each `tr` of the `tbody`.
- To filter cards, the page puts the FilterBar above a list and gives the `id` of the list in the prop `list`. See [A list of cards](#a-list-of-cards).
- To search by name too, the page gives the `id` of a [Field](Field.md) in the prop `searchField`. See [A search by name](#a-search-by-name).
- The FilterBar has no outer margin. The parent layout sets the gap from the FilterBar to its table (Q-3, L-3).
- The root of the FilterBar is a `div` with the class `ui-filter-bar` and the attributes `data-ui-filter-bar`, `data-count`, and `data-table` or `data-list`. With `searchField` it also has `data-search-field`. It holds the group and the live region.
- The group is a `div` with `role="group"` and an `aria-label` from the prop `label`. It holds one Button for each chip, with the variant `chip` ([Button](Button.md)).
- The FilterBar gives each chip the Button props `label`, `value` and `pressed`. The Button writes `value` as `data-value` and `pressed` as `aria-pressed` on its `button` element. The Button always writes `type="button"`.
- The server render writes `aria-pressed="true"` on the first chip and `aria-pressed="false"` on each other chip.
- The server render also writes the attribute `hidden` on the root of the FilterBar. When the behaviour `filters` binds, it removes `hidden` from the root (Q-4, WCAG 4.1.2).
- After mount, only the behaviour `filters` writes `hidden` on the root, `aria-pressed` on the chips and `hidden` on each row that does not match. The 3 libraries do not bind these attributes after mount.
- The chip with the value "" shows all rows. `data-values` on a row holds its filter values, separated by one space. The DataTable writes it from its cells, and a space in a cell text makes 2 filter values ([the pattern](../docs/patterns/filter-a-table.md)).
- A row shows when the chip value is empty, or when one of the values in its `data-values` is the chip value.
- A link or an address with a fragment can go to a row that a chip hides, or to a place in it. The behaviour then turns on the first chip, writes the count and scrolls to the row (Q-6). It does this when the page loads, too.
- A row with `data-part="detail-row"` is the note of the row above it ([Table](Table.md) Q-21). The behaviour does not count it. When its row goes away, the note closes.
- The FilterBar holds no logic. The behaviour `filters` holds the logic. The script of each library calls `filters.bindFilterBars(document)`. It binds each root once.
- The behaviour finds the table by the `id` in `data-table` and reads each `tbody tr`. If no table has that `id`, the FilterBar stays `hidden`. If the table has rows and none has `data-values`, the FilterBar stays `hidden` too, because each chip except the first would show 0 rows (Q-4). The text rows of a Table, from the prop `rows`, have no `data-values`.
- The build refuses props that break a rule of `filterBarProblems` in the core package: a `table`, a `list` or a `searchField` that is not the id of an element, no `table` and no `list`, a `table` together with a `list`, an empty `label` or `count`, a `count` with no `{caption}`, no chip, a first chip with a value that is not "", 2 chips with the same value, or a value with a space.
- Exactly one chip is pressed at a time. A press on the chip that is already pressed changes nothing. The user cannot clear all chips. So the chips are a single choice (WCAG 1.3.1).
- The `aria-label` of the group names the single choice, for example "Filter".
- Keyboard: Tab moves the focus to the first chip, then to each next chip. Enter and Space press a chip. The native `button` gives these keys. The focus stays on the chip after a press.
- Screen reader: the group has a name. Each chip reads its label and "pressed" or "not pressed". After each press, a live region says the count of shown rows.
- The live region is a `p` with `role="status"`. It is the next element after the `div` with `role="group"`, so it is not in the group.
- The server render writes the live region empty. When it binds and after each press, the behaviour `filters` writes the text of `count`. It puts the number of shown rows in place of `{shown}`, the number of rows in place of `{total}` and the text of the `caption` of the table in place of `{caption}`, for example "3 of 5 rows in Orders". So 2 FilterBars on one page read differently (Q-5). A table with no `caption` and a list give their `aria-label`, else the text of `aria-labelledby`, else their `id`. The behaviour reads the caption again at each press. It shows under the chips (Q-1). A long word breaks inside the box (`overflow-wrap: anywhere`), so the page reflows at 320 CSS px (WCAG 1.4.10).
- The FilterBar holds no fixed text. Each text comes from a prop.
- The FilterBar writes no `style` attribute and no inline event handler.
- Without the script, the FilterBar stays `hidden` and the DataTable shows each row. So no chip shows that does nothing (Q-4, WCAG 4.1.2).

## A list of cards

- The list is the element with the `id` of the prop `list`. Use a `ul` with an `li` for each card, so a screen reader hears the number of cards (WCAG 1.3.1).
- Each child of the list is 1 item. The page writes `data-values` on each item, as on a row of a Table: `<li data-values="error">`.
- The behaviour writes `hidden` on the item, not on the card. So the gap of a hidden card goes away too.
- The list needs a name for `{caption}`: `aria-label`, or `aria-labelledby` with the `id` of the heading above it.
- If the list has items and none has `data-values`, the FilterBar stays `hidden`, as above a table.
- The behaviour reads the items and their values again at each press and at each input in the search field. In Astro, a script that changes `data-values` presses the chip that is on again. In Svelte and React, the FilterBar filters again by itself when the values or the items change, and during a search also when a name changes.
- The rules for a row in this spec are also the rules for an item. A nested element is not an item.

## A search by name

- `searchField` is the `id` of a Field with `type="search"`, or of a native `input`. The page renders the field: the FilterBar has no field of its own, so it has no new look.
- An item shows when it matches the pressed chip and the text of the field. An empty text matches each item.
- The name of an item is its `data-name`. With no `data-name`, it is the text of the first `th` or heading in the item, else the text of the item.
- The match ignores upper and lower case, accents and double spaces. Each word of the text must be in the name, in any order, as in the [SearchDialog](SearchDialog.md).
- Each input filters at once and writes the count. The focus stays in the field. The browser empties a field with `type="search"` with Escape or its own button, and each item of the pressed chip then shows again.
- A reset of the form around the field filters again. Code that writes a text in the field sends an `input` event too, because a value that code writes sends none.
- With no element of that `id`, the chips work alone.
- When nothing shows, the count says it, for example "0 of 5 tasks in Tasks". The page can also show an [EmptyState](EmptyState.md).
- The text is not in a form of the FilterBar, and the FilterBar never sends it.

## Anatomy

| Part | Definition |
|---|---|
| root | The `div` with the class `ui-filter-bar`. It holds the group and the live region, and has `hidden` until the behaviour `filters` binds |
| group | The `div` with `role="group"` and the name from `label`. See [Proposed terms](#proposed-terms) |
| chip | One Button with the variant `chip`: the label, the value and the state `pressed` |
| live region | The `p` with `role="status"` after the group. It says the count of shown rows. See [Proposed terms](#proposed-terms) |
| focus ring | The ring of a chip on `:focus-visible` |

- The FilterBar has no slot. The chips come from the prop `filters`.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `table` | `string` | No value | The `id` of the DataTable or the Table that the behaviour `filters` reads. Give `table` or `list`, not the 2. The name was `target`, which the vocabulary keeps for the goal line of a chart (DS-4) |
| `list` | `string` | No value | The `id` of the list of cards that the behaviour `filters` reads, in place of `table` |
| `searchField` | `string` | No value | The `id` of the Field that searches by name. It works together with the chips |
| `label` | `string`, required | None | The name of the group for a screen reader. It names the single choice |
| `count` | `string`, required | None | The text of the live region. `{shown}` is the number of shown rows, `{total}` is the number of rows and `{caption}` is the caption of the table. `{caption}` is required (Q-5). It shows under the chips (Q-1) |
| `filters` | A list of `{ value: string, label: string }`. Required | None | One entry for each chip. The first entry has the value "" and shows all rows |

- The prop names are the names of the core contract (see [the spec index](README.md#how-a-spec-is-made)).
- The prop `filters` and the behaviour `filters` have the same name. The prop holds the chips, and the behaviour holds the logic.
- The FilterBar has no `variant` prop. Each chip has the variant `chip`.

## States

| State | When it applies |
|---|---|
| pressed | A chip that the user has turned on. It has the ink fill: `color.text` with a `color.page` label, and no change on hover (K-1, SQ-5, [Button](Button.md)) |
| hover | The pointer is on a chip. The look comes from the Button |
| focus-visible | A chip has the keyboard focus. The focus ring shows (L-4) |
| mobile screen | The screen is 390 px wide (S-5). The chips wrap to more lines, and each chip keeps its size and gap (Q-2) |

- The group has no state of its own.
- Until the behaviour `filters` binds, the FilterBar has `hidden` (Q-4).
- The FilterBar has no `disabled`, `invalid` or `loading` state.

## Tokens

The style reads only `--ui-*` variables. The chip tokens are in [Button](Button.md). The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.3` | `--ui-space-3` | 8 px | L-3, K-1 | The gap between chips, in a line and between lines, on each screen (Q-2). Also the gap from the chips to the live region: 1 step in of the control (L-3) |
| `height.control` | `--ui-height-control` | 34 px, with the border | L-3, K-1 | The height of a chip on each screen (Q-2). [Button](Button.md) Q-2 gives the chip |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The text of the live region (Q-1) |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The text of the live region (Q-1) |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4, K-2 | The focus ring of a chip |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |

- The FilterBar has no outer margin, so it reads no token for the gap to the DataTable. The parent layout sets that gap (L-3). [Q-3](#questions-to-the-owner) asks for its value.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | Each chip is a native `button` with `aria-pressed`, so no ARIA role is needed on it. The group has `role="group"` and a name. The chips are a single choice: exactly one is pressed, and no press clears all (WCAG 1.3.1). The name of the group names that choice. A test reads the group in a screen reader and checks the name and the state of each chip. Tab, Enter and Space come from the native element. The live region tells a screen reader the count after each press. The focus stays on the chip, so it does not jump. The pressed look is the ink fill, a change of lightness, and `aria-pressed` gives the state (SQ-5). The row that hides is `hidden`, so a screen reader skips it. The root is `hidden` until the behaviour `filters` binds, so no chip that does nothing shows (Q-4, WCAG 4.1.2). At 320 CSS px the chips wrap, so the page has no horizontal scroll |
| DS-2 | The chips take the pairs of the [Button](Button.md). `color.text` on `color.fill.quiet` on the page: 15.28:1 light, 13.70:1 dark. On the surface: 14.04:1 light, 12.46:1 dark (C-5). `color.focus` on `color.page`: 4.52:1 light, 5.02:1 dark (L-4, C-5). `color.focus` on `color.surface`: 4.17:1 light, 4.62:1 dark (C-5). The live region: `color.muted` on `color.page` 6.09:1 light, 5.54:1 dark, and on `color.surface` 5.62:1 light, 5.10:1 dark (C-5). The pressed chip: `color.page` on `color.text`, 17.66:1 light and 16.44:1 dark (C-5, SQ-5). A story computes the pressed pair and checks 4.5:1 or more |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens" and of the Button. The FilterBar has no outer margin. The parent layout sets the gap to the DataTable (Q-3) |
| DS-4 | The spec uses the terms FilterBar, DataTable, Table, Button, `chip`, `pressed`, `filters`, label, slot, focus ring, hover, focus-visible and screen. The terms group and live region are proposals. See [Proposed terms](#proposed-terms). It uses no word of the do-not-use list |
| DS-5 | A chip shows the ring on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). The ring is an outline, so the chips do not move |
| DS-6 | A chip is the control of L-3 (34 px, P 13 px, corner 8 px) on each screen, also on the mobile screen (Q-2), and 24 px wide or more (WCAG 2.5.8). The gap of 8 px keeps the chips apart |
| DS-7 | The only motion is the 150 ms fade of the fill of a chip (K-2, M-3). Reduced motion stops it (M-5). A row that hides has no transition, because M-3 gives none |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `table`: "orders", `label`: "Filter", `count`: "{shown} of {total} rows in {caption}", `filters`: All "", Pass "Pass", Fail "Fail" | 3 chips. The chip All is pressed |
| `long` | `table`: "orders-long", `label`: "Filter the orders of the long week", `count`: "{shown} of {total} rows in {caption}", 9 `filters`: "All the orders" "", then "Group 1 with a long label" "group-1" to "Group 8 with a long label" "group-8" | The chips wrap to more lines. Each label has 3 words or more |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `narrow` | As `default`, in a frame of 390 px | The mobile screen of S-5: the chips wrap, and each chip stays 34 px high (Q-2) |
| `CardList` | `list`: "tasks", 5 chips | A FilterBar above a list of TaskCards |
| `CardListByName` | `list`: "tasks-by-name", `searchField`: "find-task" | The same list with a search field. The chip and the text filter together |
| `TableByName` | `table`: "orders-by-name", `searchField`: "find-customer" | A search by name above a Table |

- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- A story puts the fixture `default` above a table with the `id` "orders" and 3 body rows, such as the fixture `default` of the [DataTable](DataTable.md).
- The `data-values` of the 3 rows are, in order: "Pass late", "Fail", "Pass".
- A test presses each chip and counts the rows with no `hidden`. All gives 3 rows, Pass gives 2 rows and Fail gives 1 row.
- A story puts a FilterBar above a Table with a Button in each row, and checks the rows of each chip.
- The test also reads the live region after each press, for example "2 of 3 orders" after Pass.
- A test checks that the FilterBar has `hidden` in the server render, and has no `hidden` after the behaviour `filters` binds (Q-4).
- A test checks that the FilterBar keeps `hidden` above a table with no `data-values`.

## Questions to the owner

| ID | Question | Options from the rules |
|---|---|---|
| SQ-4 | Closed. How do `plain` and `chip` map to the seal and quiet buttons of K-1? | Owner answer, 2026-12-22: the Button as merged. `variant` is `plain` or `chip`, and the prop `seal` gives the seal look to a plain Button only. Each chip is quiet |
| SQ-5 | Closed. What is the look of a chip in the state `pressed`? | Owner answer, 2026-12-21 and 2026-12-22: option B, an ink fill as the checked box of K-4, with a `color.page` label and no change on hover |
| Q-1 | Closed. Does the count of shown rows show, or does only a screen reader get it? | Owner answer, 2026-12-22: option A. It shows under the chips, in the Small role and `color.muted` (T-2, C-1) |
| Q-2 | Closed. S-5 gives rows of 55 px on a phone. No rule gives the chip height there. L-3 gives the large control for a touch button | Owner answer, 2026-12-22: option A. The chip is 34 px on each screen (`height.control`) |
| Q-3 | No rule gives the space between a FilterBar and its table. L-1 says only that a heading sits 21 px above its text. Which value does the parent layout use for the gap? | Who sets the gap: owner answer, 2026-12-22: the FilterBar has no outer margin. The parent layout sets the gap to its table (L-3). The value is open. A: 21 px (`space.5`). B: 13 px (`space.4`), the gap inside a card |
| Q-4 | Closed. Without the script, the chips do nothing | Owner answer, 2026-12-22: option A. The FilterBar has the attribute `hidden` until the behaviour `filters` binds. The behaviour removes `hidden` when it binds (WCAG 4.1.2) |
| Q-5 | Closed. A screen reader hears the same count from 2 FilterBars on one page, so the user cannot tell which table changed | Owner answer, 2026-12-22 (DataTable accessibility review): the count names its table. The text of `count` holds `{caption}`, and the behaviour `filters` writes the caption of the table there, for example "{shown} of {total} rows in {caption}" |
| Q-6 | Closed. A link to a row did nothing while a chip hid the row | Owner answer, 2026-12-28: "Accept all". The behaviour turns on the first chip, so the row shows |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| group | anatomy | The element with `role="group"` and a name that holds the related controls of a component |
| live region | anatomy | A part that a screen reader reads when its text changes, with no move of the focus |
