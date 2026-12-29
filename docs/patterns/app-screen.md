---
description: "The pattern for a screen of an app: navigation at the side, 1 page title, the figures, then the work, with do and do not."
tags: [design, patterns]
timestamp: 2026-12-23T13:00:00Z
---

# Pattern: app screen

Bottom line: build a screen of an app with a [Frame](../../specs/Frame.md). The left slot holds an [AppNav](../../specs/AppNav.md), the slot `header` holds 1 [PageTitle](../../specs/PageTitle.md), and the default slot holds the work.

## When to use it

- The page is a place where the user works: a list, a dashboard or a queue.
- The user moves between some pages of the same app.
- For a text that the user reads from start to end, use the pattern "document page".

## Parts

| Part | Job |
|---|---|
| [Frame](../../specs/Frame.md) | The columns, the landmarks and the skip link. On a phone, the side column becomes a top bar |
| [AppNav](../../specs/AppNav.md) | The links to the pages of the app, in the left slot. 1 item has `current`. An app with a few pages and no side column puts it in the slot `top` |
| [Breadcrumbs](../../specs/Breadcrumbs.md) | The path to a page that is 2 levels or more under the AppNav |
| [PageTitle](../../specs/PageTitle.md) | The `h1` and a short lead, in the slot `header` |
| [StatTiles](../../specs/StatTiles.md) | 2 to 6 figures that the user reads first |
| [DataTable](../../specs/DataTable.md) | The rows of the work. A [FilterBar](../../specs/FilterBar.md) above it filters them |
| [CardGrid](../../specs/CardGrid.md) | The independent parts of an overview, in place of the rows |
| [EmptyState](../../specs/EmptyState.md) | Takes the place of the table when there is no row yet |
| [ErrorNote](../../specs/ErrorNote.md) | Takes the place of the table when the data did not load |
| [StatusBar](../../specs/StatusBar.md) | What the app does now, in 1 row under the content |

## How it works

1. A layout file of the app holds the Frame, the AppNav and the theme. Each page fills the default slot.
2. The page gives `current: true` to the item of its own address.
3. The order in the default slot is: the main action, the figures, the filter, then the rows.
4. The page picks 1 of 3 parts for the rows: the DataTable, the EmptyState or the ErrorNote.
5. The page sets the space between the blocks with the variables `--ui-space-*`.

The page `packages/astro/examples/patterns/app-screen.astro` is this pattern, and `make pkg fixture` tests it.

## Do

- Write 1 PageTitle for each screen. It is the only `h1`.
- Give the seal look to 1 button: the main action of the screen.
- Show the empty case and the error case. Test each of them.
- Give the Frame a `skipLabel`, so a keyboard user can jump over the navigation.
- Test the screen at 390 px. The page must not scroll to the side.

## Don't

- Don't put a card around each block. Space and a title divide the page.
- Don't put a control on the PageTitle. The actions sit under it.
- Don't colour a whole row for a result. The word in the cell carries it.
- Don't use a PageTitle for a document. The DocLayout has its own title.
