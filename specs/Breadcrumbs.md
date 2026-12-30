---
description: "The spec of the Breadcrumbs: the path from the top of the app to the current page, as links."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# Breadcrumbs

Bottom line: Breadcrumbs show the path from the top of the app to the current page. Each level above the current page is a link.

## Purpose

- The user sees where the page is in the app and goes up 1 or more levels.
- The root is a `nav` with an `aria-label` from the prop `label`. It holds an `ol` with 1 `li` for each level.
- The last item is the current page. It is a text with `aria-current="page"`, not a link, because a link to the same page does nothing.
- Each other item is a [Link](Link.md). It works with no script. Cmd or Ctrl and a press opens it in a new tab.
- The Breadcrumbs have no script and send no event. An app with its own router listens to the native `click` event.
- The Breadcrumbs hold no fixed text. They write no `style` attribute and no inline event handler.
- Keyboard: Tab moves to each Link in order. Enter follows it.
- Screen reader: it reads the name of the `nav`, the number of levels, each link, and "current page" for the last item.

### The place on the page

- The page puts the Breadcrumbs at the start of the content, in the padded part of the main slot.
- The content after them starts 21 px under them, as a text under its heading (L-1). The Breadcrumbs give this space. In a bar, `inBar` takes it away, so the bar can centre them.
- They do not go in the slot `header` of a [Frame](Frame.md), because the ink mesh holds only the title and the lead (S-2).
- A bar of the page can hold them, such as the bar over the content of an app. It has a solid ground: the page colour or the side colour. Set `inBar`.
- They do not go in the top bar of a phone, because it can be glass, and muted text is too weak on it (S-3).

### A narrow container

- In a container under 440 px, only the link to the level directly above shows, with a chevron that points back in front of it.
- The other levels are 1 press further, through that level. The [PageTitle](PageTitle.md) or the title of the page gives the name of the current page.
- The hidden items have `display: none`, so the Tab key and a screen reader do not reach them.
- With 1 item, the text of the current page shows at each width.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** The path from the top of an app to the current page, where each level above the page is a link.

**Intent:** The user wants to know where the page is in the app, and to go up 1 or more levels.

### Use it when

- The app has pages 2 levels or more under its main navigation, such as a product in a group of products.
- The user comes to a deep page from a search or a message, and does not know its place.

### Use something else when

- The links go to the main pages of an app: use an AppNav. Breadcrumbs do not replace it.
- The links go to the parts or the sections of 1 long page: use a PartNav or a Toc.
- The links go to sister pages at the same level: use Tabs with `href`.
- The page has 1 link back: use a Link.
- The items are the steps of a task: use a ProgressBar.
- The app has only 1 level, or the links are the pages that the user visited: leave the Breadcrumbs out.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| AppNav | Use something else when | The links are the levels above the current page: use Breadcrumbs. |
| Link | Use something else when | The links are the path to the current page: use Breadcrumbs. |

The pattern `docs/patterns/app-screen.md` gets this row in its table "Parts":

| Part | Job |
|---|---|
| Breadcrumbs | The path to a page that is 2 levels or more under the AppNav |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `nav` | `root` | The landmark with the name from `label` |
| list | `ol` with `role="list"` | `list` | The levels, from the top to the current page |
| level | `li` | `level` | 1 level: a Link or the text of the current page |
| divider | An icon with `aria-hidden="true"` | `divider` | `chevron_right` at 16 px between 2 levels (M-1, M-2) |
| back | An icon with `aria-hidden="true"` | `back` | `chevron_left` at 16 px in front of the level directly above, only in a narrow container |
| current page | `span` with `aria-current="page"` | `current` | The text of the last item |

- The Breadcrumbs have no slot.
- From right to left, each chevron points the other way.
- A long path wraps between 2 levels. A long label wraps in its level.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the `nav`, such as "Path" |
| `items` | List of `{ label, href }`, required | None | The levels, from the top to the current page |
| `items[].label` | `string`, required | None | The name of the level |
| `items[].href` | `string` | No value | The address of the level. Each item but the last needs it. The last item does not use it |
| `inBar` | `boolean` | `false` | The Breadcrumbs stand in a bar, with no space under them (Q-5) |

- Core refuses an empty `label`, an empty list, an item with no `label`, and an item before the last one with no `href`.
- 2 levels can have the same `label`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | A level above the current page | The Label role in the muted colour, with no underline, as in a PartNav (K-11, Q-1) |
| current | The last item | The Label role in the text colour (K-11, Q-1) |
| hover | The pointer is on a Link | The text colour (K-11, M-3) |
| focus-visible | A Link has the keyboard focus | The 2 px ring with corners of 5 px (K-11, L-4) |
| touch screen | The pointer is coarse | Each Link has a target of 34 px or more in height (L-3) |
| print | The page prints | The full path in ink, with no address (C-8) |

- In forced colours, a Link has an underline, because the 2 text colours are then the same (K-11).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The current page, and a Link on hover |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | A Link and the chevrons |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `radius.small` | `--ui-radius-small` | 5 px | L-5 | The corners of the focus ring |
| `height.control` | `--ui-height-control` | 34 px | L-3 | The target of a Link on a touch screen |
| `space.5` | `--ui-space-5` | 21 px | L-1 | Under the Breadcrumbs |
| `space.3` | `--ui-space-3` | 8 px | L-3 | Each side of a divider, and the back chevron to its label |
| `space.1` | `--ui-space-1` | 3 px | L-1 | Between 2 lines when the path wraps |
| `font.sans`, `type.label.*` | `--ui-font-sans`, `--ui-type-label-*` | The Label role | T-1, T-2 | Each level |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The colour of a Link |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `nav`, `ol` and `a`, with `aria-current="page"` (WCAG 1.3.1, 2.4.8, 4.1.2) |
| DS-2 | `color.text` and `color.muted` on `color.page` and `color.side` (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Breadcrumbs and level are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | Each Link has the 2 px ring |
| DS-6 | A Link is 24 px high or more, and 34 px or more on a touch screen (WCAG 2.5.8) |
| DS-7 | The fade of the text colour stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "Path"`, the items "Stores", "Malmö" and "Opening hours" | 2 links and the current page |
| `inBar` | As `default`, with `inBar: true` | No space under the path |
| `onlyCurrent` | 1 item, "Stores" | Only the text |
| `long` | 5 items with long names | The wrap at 600 px, and only the level above at 320 px |

## Acceptance

- The last item is not a link and has `aria-current="page"`. No other item has it.
- At 320 px, `default` shows only "Malmö" with the back chevron, and the Tab key has 1 stop.
- At 600 px, `long` shows each level, and no text is cut.
- Each link works with no script.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-11 gives a Link an underline. The PartNav and the AppNav are exceptions. Are the Breadcrumbs one too? | A: yes, the look of a PartNav, because the list shows that they are links. B: no, each Link has its underline. The component has A |
| Q-2 | No rule gives the sign between 2 levels | A: a chevron. B: a slash. The component has A, because a chevron shows the direction |
| Q-3 | No rule gives the path in a narrow container | A: only the level directly above. B: the full path on more lines. The component has A |
| Q-4 | Closed. No rule gives the space under the Breadcrumbs, and the content touched them | Owner answer, 2026-12-29: "21px". It is `space.5` |
| Q-5 | L-1 gives 21 px under the Breadcrumbs. In a bar, this space moves them from the centre | A: the prop `inBar` takes the space away. B: each bar takes it away in its own style. The component has A, because the Breadcrumbs cannot see which part of a page is a bar |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Breadcrumbs | component | The path from the top of the app to the current page, as links. |
| level | anatomy | 1 item of the Breadcrumbs. The vocabulary has the prop `level` of a heading. This adds a second use |
