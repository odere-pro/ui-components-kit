---
description: "The spec of the Pager: the controls that move through the pages of a long list, with the range and the number of rows for each page."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# Pager

Bottom line: a Pager moves the user through the pages of a long list. It shows the range that is on the screen and the numbers of the near pages. The number of rows on each page is an option.

## Purpose

- A page puts the Pager under a [Table](Table.md) or a list that does not fit on 1 page.
- The page owns the list, the current page and the number of rows. The Pager shows the props and tells what the user asked for. It changes no row and keeps no state.
- The root is a `nav` with an `aria-label` from the prop `label`. 2 Pagers on a page need 2 names.
- The Pager has 2 forms:

| Form | Props | What a page number is |
|---|---|---|
| Buttons | No `href` | A [Button](Button.md). A press sends `changePage` |
| Links | `href` with `{page}` in it | A native link to the address of that page. It works with no script and sends no event |

- Core finds the numbers that show with the function `pagerItems(page, pages)`: the first page, the last page, the current page and 1 page on each side. A gap of 1 page shows that page. A larger gap shows "…".
- The focus stays on the control that the user pressed. "Previous" on the first page and "Next" on the last page have `aria-disabled="true"`, not the native `disabled`, because a disabled button loses the focus. A press on them does nothing. In the form with links, they have no `href`, `role="link"` and `tabindex="0"`.
- When the numbers change, the control of the pressed page stays the same element, so the focus is not lost.
- While the page loads the rows, it sets `loading`. The controls then have `aria-disabled="true"`, and the `nav` has `aria-busy="true"`. The page shows the state of the rows itself.
- The `range` is in a polite status region. So a screen reader reads it after a change of the page (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- The behaviour `pageChoice` of the core package sends the 2 events and keeps the focus. In the form with links, the links work with no script.
- An Astro page draws no part again in the browser. It gives the `nav` of the new page to `pageChoice.showPage(root, next)`. This writes the new range in the same status region, and keeps the element of each control that stays.
- The Pager formats no number. The page gives the text of the range in the form of its language.
- The Pager holds no fixed text except the sign "…". It writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through each control in order. Enter and Space press a Button. Enter follows a link. The arrow keys do nothing.
- Screen reader: it reads the name of the `nav`, then "Page 3, current page" for the current page. The sign "…" has `aria-hidden="true"`.

### A narrow container

- In a container under 440 px, the numbers and the signs "…" do not show. "Previous", the range and "Next" stay in 1 row, and the choice of the rows is below them.
- With no `range`, the current number stays, so the user always sees the place.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** The controls under a long list that go to its previous, next or a numbered page, with the range on the screen.

**Intent:** The user wants to go through a list that is too long for 1 page, and to know which part shows.

### Use it when

- A Table or another list has more rows than 1 page shows. Put the Pager under it.
- The user chooses how many rows a page shows. Set `sizes`.
- Each page of the list has its own address. Set `href`.

### Use something else when

- The user looks for the rows with 1 value: use a FilterBar.
- The user knows a part of the name of a record: use a SearchDialog.
- The links go to the parts of a long document: use a PartNav.
- The user goes through the steps of a form: use 2 Buttons in a ButtonGroup.
- The list has 1 page, and the user does not choose the number of rows: leave the Pager out.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| Table | Use it when | The list has more rows than 1 page shows. Put a Pager under the Table. |
| PartNav | Use something else when | The numbers are the pages of a list of rows: use a Pager. |
| FilterBar | Use something else when | The list is only too long, and the user reads all of it: use a Pager. |
| SearchDialog | Use something else when | The user reads a long list page by page: use a Pager. |

The pattern `docs/patterns/filter-a-table.md` gets this row in its table "Parts":

| Part | Job |
|---|---|
| Pager | Goes through the rows when they do not fit on 1 page |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `nav` | `root` | The landmark with the name from `label` |
| range | `p` with `role="status"` | `range` | The text of `range` |
| pages | `ul` with `role="list"` | `pages` | "Previous", the numbers and "Next", 1 `li` for each |
| previous, next | A quiet [Button](Button.md) or a link with its look | `previous`, `next` | 1 page back and 1 page on. Each has a chevron and its label |
| number | A Button or a link | `number` | 1 page |
| gap | `span` with `aria-hidden="true"` | `gap` | The sign "…" for the pages that do not show |
| size | `label` with a native `select` | `size` | The number of rows on each page. Only with `sizes` |

- The order in the Document Object Model (DOM) is the visual order: the range, the pages, the size.
- The range is at the start side, the pages are in the centre and the size is at the end side. They wrap when the row is too narrow.
- The Pager has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the `nav`, such as "Pages of the orders" |
| `page` | `number`, required | None | The current page. The first page is 1 |
| `pages` | `number`, required | None | The number of pages, 1 or more. An empty list has 1 page |
| `pageLabel` | `string` with `{page}`, required | None | The name of a number for a screen reader, such as "Page {page}" |
| `previousLabel` | `string`, required | None | The text of the control that goes back |
| `nextLabel` | `string`, required | None | The text of the control that goes on |
| `range` | `string` | No value | What is on the screen, such as "51 to 100 of 1,240" |
| `href` | `string` with `{page}` | No value | The address of a page. It turns the controls into links |
| `sizes` | List of `number` | No value | The numbers of rows that the user can choose |
| `size` | `number` | The first of `sizes` | The number of rows now |
| `sizeLabel` | `string` | No value | The visible label of the choice, such as "Rows on each page". `sizes` needs it |
| `loading` | `boolean` | `false` | The page waits for the rows |

| Event | Payload | When |
|---|---|---|
| `changePage` | `{ page }` | The user presses a number, "Previous" or "Next". Not in the form with links |
| `changeSize` | `{ size }` | The user chooses another number of rows |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). A press on the current page sends no event.
- After `changeSize`, the page goes to the page that holds the first row of the old range, or to page 1.
- Core keeps `page` from 1 to `pages`. A `page` of 9 with 4 pages shows page 4, because rows can go away while the user reads.
- Core refuses an empty text, a `pages` below 1, and a value that is not a whole number.
- Core refuses a `pageLabel` or a `href` with no `{page}`.
- Core refuses `sizes` with no `sizeLabel`, and a `size` that is not in `sizes`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | A number that is not current | The text colour with no fill, as an entry of a menu (K-4, Q-1) |
| current | The current page, with `aria-current="page"` | The 1 px strong edge of the selected item, and no fill (L-4, Q-1) |
| hover | The pointer is on a control | Ink at 7% on a number (K-4), ink at 11% on "Previous" and "Next" (K-2) |
| held | The user holds a control | Ink at 15% (K-2, K-4) |
| focus-visible | A control has the keyboard focus | The 2 px ring, 2 px outside the edge (K-2, L-4) |
| disabled | "Previous" on the first page, "Next" on the last page, and each control with `loading` | 40% opacity, no pointer (K-2). The focus ring keeps its full colour |
| touch screen | The pointer is coarse | Each control is 55 px high (L-3, S-5) |
| print | The page prints | Only the range (C-8) |

## Tokens

The component style reads only `--ui-*` variables. "Previous" and "Next" have the tokens of the [Button](Button.md), and the size has those of the [Select](Select.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The numbers |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The range, the sign "…" and the label of the size |
| `color.strong` | `--ui-color-strong` | The strong edge | L-4 | The edge of the current number |
| `color.fill.quiet`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-pressed` | Ink at 7% and 15% | K-4 | A number on hover and while held |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `height.control`, `height.large` | `--ui-height-control`, `--ui-height-large` | 34 px and 55 px | L-3, S-5 | The height and the least width of a number |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of a number |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge of a number. It is transparent when the number is not current |
| `space.5` | `--ui-space-5` | 21 px | L-1 | Between the range, the pages and the size |
| `space.3` | `--ui-space-3` | 8 px | K-1, L-3 | The label of the size to its control, and the padding of a number |
| `space.1` | `--ui-space-1` | 3 px | L-1 | Between 2 numbers |
| `font.sans`, `type.button.*`, `type.small.*` | `--ui-font-sans`, `--ui-type-button-*`, `--ui-type-small-*` | 16 px and 13 px | T-1, T-2 | The numbers, and the range. Tabular figures |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `nav`, `button`, `a` and `select`, with `aria-current="page"` (WCAG 1.3.1, 2.1.1, 4.1.2). The range is a status region (WCAG 4.1.3). The focus stays (WCAG 2.4.3) |
| DS-2 | `color.text` and `color.muted` on `color.page` and `color.surface` (C-5). `color.strong` on the 2 grounds with 3:1 or more (WCAG 1.4.11) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Pager, range, gap, size and pageChoice are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | Each control has the 2 px ring |
| DS-6 | Each control is 34 by 34 px or more, and 55 px high on a touch screen (WCAG 2.5.8) |
| DS-7 | The fade of the fill stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | Page 5 of 12, a range and the sizes 50, 100 and 200 | 2 gaps and the choice of the rows |
| `first` | Page 1 of 3, a range | "Previous" is disabled, and no gap |
| `onePage` | Page 1 of 1, a range and the sizes | No numbers and no "Previous" or "Next" |
| `links` | Page 2 of 4, `href: "?page={page}"` | The form with links |
| `loading` | As `default`, `loading: true` | Each control is disabled |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `narrow` | As `default`, in 320 px | "Previous", the range and "Next" |
| `lastPage` | A press on "Next" from page 2 of 3 | The focus stays on "Next" |

## Acceptance

- `pagerItems(5, 12)` gives 1, gap, 4, 5, 6, gap, 12. `pagerItems(3, 12)` gives 1, 2, 3, 4, gap, 12. `pagerItems(4, 5)` gives 1, 2, 3, 4, 5. `pagerItems(1, 1)` gives 1.
- After a press on "Next" that goes to the last page, the focus is still on "Next", and a second press sends no event.
- A press on a number sends `changePage` 1 time with that number.
- A screen reader hears the new range after the page changes, and does not hear it on the first load.
- With no script, `links` goes to each page.
- At 320 px, the page has no sideways scroll.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of the current page in a row of numbers | A: the 1 px strong edge of the selected item (L-4), and no fill on the other numbers. B: the ink fill of a toggle (K-1). The component has A, because a page number is a place and not a toggle |
| Q-2 | K-4 puts the label of a field above it. That makes the Pager 2 rows high | A: the label at the start side of the control, in 1 row. B: above the control. The component has A |
| Q-3 | No rule gives the text role of the range | A: the Small role in the muted colour. B: the Body role. The component has A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Pager | component | The controls that move through the pages of a long list. |
| range | anatomy | The text of a Pager that tells which rows are on the screen |
| gap | anatomy | The sign "…" of a Pager for the pages that do not show |
| size | anatomy | The number of rows on each page of a Pager. Also its prop |
| pageChoice | behaviour | The logic of the controls of a Pager |
