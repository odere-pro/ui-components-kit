---
description: "The guide in Storybook: 12 pages that show the design rules on the real components, and where each part of a page goes."
tags: [react, storybook, design]
timestamp: 2026-12-26T18:00:00Z
---

# src/guide

**Bottom line:** the group Guide in Storybook has 12 pages in `pages/`, made with the tools in `kit/`. Each page shows the rules of [docs/design/](../../../../docs/design/README.md) on the real components. The package does not ship this folder.

## Why

The reader is a developer who needs a rule, a value and a live example. A picture or a typed value goes old when a token changes. A live component does not.

## How

- [kit/AGENTS.md](kit/AGENTS.md) tells how to build a page, and which tool shows a colour, a size or a ratio.
- A page follows the theme and the mode of the toolbar. It sets no `globals`.
- A part that the library has is the component, with its public props. Do not change its style on the page.
- When a rule of `docs/design/` changes, change the page that shows it. If the 2 disagree, the file in `docs/design/` is correct.
- Page 12, "Choose by need", shows no design rule. Its rows come from `packages/core/advice/needs.json`, and the facts for agents show the same rows. Change the words there.
- The order of the other pages is the order of the sections of `docs/design/`. Record [0023](../../../../docs/adr/0023-guide-in-storybook-order.md) gives the decision.
- The story tests, axe, `make test measure` and `make test visual` cover each page, as they cover a component. A story that only tests a behaviour has the tags `!dev` and `visual-none`.
- A page with an `iframe` sets the axe option `iframes: false`. Each screen in a frame is a story, and its own check covers it. Without the option, axe waits for a frame that loads again, and it compares the landmarks of 2 screens as if they were 1 page.
- A page shows the file of `pages/<NN-name>/example/` as it is, so a reader can copy it. Write it as React: state in `useState`, and no `<template>`. In the browser, React puts the children of a `<template>` next to its content, and a script that clones the content finds nothing.
- An example keeps its style in a `<style>` with `href` and `precedence`. React 19 moves it to the head and draws it 1 time.

## Files

| Path | Role |
|---|---|
| `pages/<NN-name>/` | 1 page: its React files, its story, its styles, its data and its pictures |
| `kit/` | The parts that each page uses. [kit/AGENTS.md](kit/AGENTS.md) lists them |
| `TODO.md` | The open items |
