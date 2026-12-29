---
description: 'The example screens of the React library: the pages of 1 store app, with real data and a play test for each task of a user.'
tags: [react, storybook, patterns]
timestamp: 2026-12-26T15:34:00Z
---

# src/screens

**Bottom line:** each folder is 1 whole screen of the app "Store orders". A person can use the screen in Storybook and go to the other screens from the navigation. The library does not export it. The titles are `Examples/<Name>`, and the ids are `examples-<name>`.

## Why

An example of `src/compositions/` shows 1 task, such as a delete with Undo. A screen shows if all parts work together on a full page, with the data and the words of a normal app.

## How

- `StoreApp.tsx` gives the Frame, the navigation, the page title and the prop `overlays`. A screen fills only the content.
- A screen gives its script to the prop `bind` of StoreApp. StoreApp binds it with `useShown`, so it stops when the screen leaves the page or when a story calls `stopComponentScripts`. The weekly report has its own frame, so it does this on its own root.
- A script does not have the name of its screen, such as `Order.tsx` with `order.ts`. The code to copy imports `./Order` with no ending, and a Mac then finds `order.ts`. So these scripts are `<screen>-script.ts`.
- Keep `bind` outside the component. A new function in each render stops the script and starts it again.
- The script changes texts, moves nodes and clones templates. So a screen has no React state and reads only fixed data. A screen whose content depends on a prop has this prop as its `key`: a new value draws a new screen and binds the script again.
- The script can replace, add and remove a node inside the screen. React removes only the root of the screen when it leaves, so this gives no error.
- React puts the children of a `<template>` outside its `content`. So a screen makes the HTML with `renderToStaticMarkup` when its file loads, and gives it as `dangerouslySetInnerHTML`. Do not call `renderToStaticMarkup` in a component: React can have only 1 render at a time.
- That HTML has no behaviour. A script that clones a part with a behaviour binds the clone, as `assistant-script.ts` does for the ErrorNote.
- A form control gets its first value as `defaultValue`. The script and the user own the value after that.
- Write `{' '}` between 2 inline parts where Astro shows a space, because the outside check compares it.
- `src/screens.test.ts` uses each screen in StrictMode in Chromium with a fake clock. React draws again after a change of the script, then the screen leaves the page with no error.
- The orders come from `shared/orders.ts`. A figure on a screen is computed from them, so 2 screens never disagree. Each order has its own story in `OrderPages.stories.ts`, hidden from the sidebar, because the published Storybook ignores the arguments in an address.
- The day of the app is Friday 2026-12-18. No screen reads the clock.
- A link to a screen comes from `hrefOf` of `shared/app.ts`. It opens the story in the Storybook window.
- A screen uses the components with their public props. If a part cannot do what the screen needs, write that in [TODO.md](TODO.md). Do not change the part for the screen.
- The binds, the checks, the fake server and the start of a story come from `../compositions/shared/`. [Its guide](../compositions/AGENTS.md) tells how.
- The style of a screen gives only the place of the parts. `store-app`, `store-app-block` and `store-app-pair` cover most cases.
- A screen has 1 seal button at most, and the aura only around a control.
- A story shows a state that a user meets: the normal day, no data, no answer. A story that ends in the view of a different story has the tag `visual-none`.

### The documentation site

- `live-docs/` is not a page of the app, so it does not use `StoreApp.tsx`. `DocsSite.tsx` gives its Frame, search, mode button and page foot.
- The parts use the content of the 6 examples in `../compositions/`. The guide of that folder tells how `level`, `part` and `first` number a Section.
- `page.ts` holds the parts. The part list, the Toc, the part menus, the part ends and the search read them, so they never disagree.
- A figure of the last run is computed from `cases.ts`.
- The text, the tables, the code and the drawings use the full column. The page sets no limit for the text, because it has tables and drawings.
- Under 880 px, the bar has the list of parts, the search and the mode button. A reader finds the documents with the search.
- Under 370 px, the bar shows no name of the page. The breadcrumbs and the title say it.
- Each story ends with the search window closed. `make test measure` reports the root of an open SearchDialog with `omitButton` as a part with no size.

## Files

| Path             | What it shows                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `overview/`      | The figures of a period, 2 charts, the late orders and the proposal of an agent. The first day has no data, and the server can give no answer |
| `orders/`        | The work list: find, filter, choose, mark as sent, cancel and undo. A search that finds nothing has a way back                                |
| `order/`         | The page of 1 order: its state, steps, items, message and note, and the proposal of an agent that the user can take                           |
| `new-delivery/`  | A form with each kind of input. An agent fills one control after the other, and the user can stop it and put back the old values              |
| `assistant/`     | A chat with an agent about the late orders, next to 1 change to decide on. The agent works, stops, answers and can give no answer             |
| `agent-tasks/`   | The tasks of 5 agents with a filter and figures, the review of a change with a commit, a question and an error                                |
| `weekly-report/` | A document with figures, charts and tables that a person approves, prints and shares                                                          |
| `live-docs/` | The documentation site of the app: a landing area, 6 numbered parts, a search, and 2 documents from Markdown |
| `shared/`        | The app frame, the pages, the orders and the format of a sum                                                            |
