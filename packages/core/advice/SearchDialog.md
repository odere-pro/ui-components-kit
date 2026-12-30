---
description: "A window on top of the page where the user finds a page, a record or an action of the full app by its name. A shortcut or a button opens it."
tags: [advice, component]
timestamp: 2026-12-23T16:10:00Z
---

# SearchDialog

## Use it when

- The user goes to a page, a file or a record from any place of the app, and knows a part of its name.
- An app has more places than its navigation can show.
- The user starts an action by its name, such as "New order". Give the result a `value`.
- The results have types. Set `filters`, and set `filterKeys` so that the arrow keys change the type.
- A result has 2 or more actions of its own. Set its `actions` and `actionsLabel`.
- The text of the search can become a message to an agent. Set `composeLabel`.

## Use something else when

- The user picks 1 of a few actions of 1 item: use a Menu.
- The user filters the rows of a table on the page: use a FilterBar.
- The user writes a value of a form: use a Field.
- The results need pictures, prices or many facts: make a page for them, and give its address in `searchPage`.
- The user reads a long list page by page: use a Pager.
- The user only writes messages to an agent: use a Composer.
- The links are the main pages of the app, and all fit: use an AppNav.
- The page only shows the keys of a shortcut: use a Kbd.
- The user gives 1 value of a form from a long list: use an Autocomplete.

## Needs

- 1 SearchDialog on a page, in a place that always shows, such as the top bar. In a hidden part of the page, its keys do nothing.
- In a page with a side column that the user can collapse: put the SearchDialog in the main slot, give it an `id` and set `omitButton`. Then give each search Button of the page the attribute `data-ui-search-open` with that `id`, and `aria-haspopup="dialog"`.
- `controlKey`: the text of the Control key, such as "Ctrl". With no text, the button does not show the keys. On a Mac, the button shows the sign of the Command key.
- A listener for the event `choose` that does the action of a result with a `value`. A result with a `href` is a link and needs no script.
- For results from a server: `remote`, `loadingText` and a listener for the event `searchText`. It gets `{ text, filter }`. Then call `searchWindow.showResults(root, groups, text)` of `@odere-pro/ui-components-kit-core`. An answer to an older text changes nothing. If the server does not answer, call `searchWindow.showMessage(root, message)`. The next opening asks again.
- A listener for the event `chooseAction` when a result has `actions`. It gets `{ action, href }` for a link and `{ action, value }` for each other result.
- A listener for the event `compose` with `composeLabel`. It gets `{ text }`, and the text can be empty. Move the focus to your Composer there.
- `altKey`: the text of the Alt key, such as "Alt", to show the keys on the Button `actionsLabel`.
- `cutText` and `total` when the server gives only the first results of many. Or give the total as the fourth argument of `searchWindow.showResults(root, groups, text, total)`. Use them with `remote`.
- A listener for the event `openSearch` if the page loads its newest results each time that the window opens.
- `icons`: the names of the icons that only results from a server use.

## Accessibility

- `label` is the name of the button and of the window. `fieldLabel` is the name of the field, and shows while the field is empty.
- The focus stays in the field. A screen reader reads the marked result and the number of results.
- Write `count` so that it is correct for each number, such as "Results: {shown}".
- The shortcut has Cmd or Ctrl, so a user who speaks or presses a single key by accident does not start it. Another letter goes in `shortcut`, and `off` switches it off.
- `slashKey` lets `/` open the window too, outside a field. It is a shortcut of 1 sign, so give the user a setting that turns it off (WCAG 2.1.4).
- `composeLabel` takes the Tab key of the field. Shift+Tab goes to the close button, and Tab goes from there to each control.
- `mark` is a colour. Give `markLabel` for a screen reader, and say the same in `endText` or in the label of the group.
- Put each of the `actions` of a result on its page too. A screen reader on a touch screen cannot mark a result with no press.
- When the window closes, the focus goes back to the place where it was.
- Give `searchPage`, so that a user with no script has a link to a search page.

## Mistakes

- A letter in `shortcut` that the browser needs, such as T or W with Cmd. The browser does not give it to the page.
- `omitButton` with no Button of the page. Then only the keys open the window, and a user of a phone has none.
- A script that moves the SearchDialog to another place of the page. The next update of the page then breaks.
- An action in the results that the user cannot undo. Ask with a Dialog when `choose` comes. The window is closed at that time.
- Filters with no result behind them. Leave them out if all results have 1 type.
- `keys` of a result with no listener of the page. The SearchDialog only shows the keys.
- A list that is cut with no `cutText`. The user then thinks that the result does not exist.
- 1 item in `actions`, or `actions` with no `actionsLabel`. The build stops.
- `hints` that name a key with its prop left out. The key then does nothing.
- An `emptyText` that says only that nothing is there. Say what the user can try.
