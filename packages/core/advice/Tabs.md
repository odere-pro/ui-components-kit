---
description: "A row of names that shows 1 of several views in the same place, or that links to sister pages. For fewer rows of 1 table, use a FilterBar."
tags: [advice, component]
timestamp: 2026-12-28T21:40:00Z
---

# Tabs

## Use it when

- The user wants to switch between views of the same rank, and needs only 1 of them at a time.
- Some views share 1 place on the page, such as the facts, the stock and the history of a product. Set `panel`.
- Sister pages each have their own address, such as the pages of the settings. Set `href`.
- The user opens and closes views, such as open files. Set `closable`.

## Use something else when

- The links go to the main pages of an app: use an AppNav.
- The names show fewer rows of 1 table: use a FilterBar.
- The user picks an answer in a form: use an OptionGroup.
- The user compares the views: show each one in a Section, 1 below the other.
- The views are steps in an order: give each step a page of its own.
- There is only 1 block of more detail: use a Disclosure.
- The links are the levels above the page: use Breadcrumbs.
- The Buttons act at once and change no view: use a ButtonGroup.

## Needs

- With `panel`: an element on the page for each item, with that `id`. The script gives it its role and its name, and hides each panel that is not current.
- With `closable`: `closeHint`, and code that listens to `closeTab` and removes the item and its panel. If `current` names the closed item, give another one or no value.
- To keep a tab open, for example with a text that is not saved: call `preventDefault()` on `closeTab`.

## Slots

- `actions`: the Buttons or a Menu at the end side. They do not scroll with the row.

## Accessibility

- `label` is the name of the row for a screen reader. It does not show. Name what the views share: "Views of the product".
- The row with panels is 1 stop of the Tab key. The arrow keys, Home and End move between the tabs. Each link is a stop of its own.
- The close button is for a pointer only. `closeLabel` gives it a title. With the keyboard, the user presses Delete, and `closeHint` says so.
- A user with a screen reader on a touch screen cannot press Delete. So give the action "close this tab" in the slot `actions` too.
- With no script, the row with panels does not show, and the page shows each panel.

## Mistakes

- `panel` for pages with their own address. The user then cannot open one in a new tab of the browser. Set `href`.
- An item that stays in the list after `closeTab`. The Tabs remove nothing: the page owns the list.
- A long name. More than 144 px ends in "…", and only a pointer shows the full name.
