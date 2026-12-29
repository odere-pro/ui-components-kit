---
description: 'The page that shows the same story of each library side by side, for a check by eye.'
tags: [testing, storybook, parity]
timestamp: 2026-12-26T01:20:00Z
---

# @odere-pro/ui-components-kit-compare

**Bottom line:** `make dev compare` builds the Storybook of each library and shows the same story of 2 or 3 libraries side by side on port 6010. The package is private and never published.

## Why

The checks of `e2e/parity` compare the HTML and the images. This page is for a person who looks at the libraries and gives a verdict.

## How

1. Turborepo builds the static Storybook of each library, `packages/<library>/storybook-static`. A second run takes it from the cache.
2. 1 server gives the page and each Storybook, `/astro/`, `/svelte/` and `/react/`. They have the same origin, so the page can scroll the stories together.
3. The page lists each story of each library. A story that a shown library does not have says so.

Most stories act by themselves with a play function, and a browser gives the focus to 1 frame at a time. If 2 such stories run together, they take the focus from each other and end in 2 different states. So the page runs them one side after the other. A story without a play function starts on each side at the same time. The page goes on when Storybook reports the end of the play, not the end of the story: Storybook first waits up to 5 s for an endless animation.

After a play, the page takes the focus back to the control of the user, and it hides this from the story. So an open Menu stays open, but no side shows a focus ring. To see the ring, click in the story or open its Storybook.

A guide story that is only a test can end in 2 different states, because Storybook starts its scripts again after the play. Check such a story by hand before you call it a difference.

The page turns the accessibility check of the stories off. The gates run it.

The page does not follow an edit of a component. Stop it and run `make dev compare` again, or use `make dev storybook` during the work.

| On the page | What it does |
|---|---|
| Left, Right | The library of each side. A library that is not built cannot be chosen. If a side takes the library of the other side, the 2 change places |
| A window of 2936 px or more | Shows each library in its fixed place, with no choice. `src/page/sizes.ts` computes the number: each side gets 880 px, the width at which the Frame changes from its phone form to its desktop form |
| Mode, Theme | The same for each side. The page itself takes the mode |
| Width | The width of each story. A story that is wider than its side is drawn smaller |
| Good, Wrong, and the note | A mark belongs to the story and to the libraries on the page, so a mark for Astro and Svelte says nothing about React |

The page saves 1 mark at a time, so the last click wins. A click on Wrong after a new note sends 2 marks at the same moment. Without the queue, the server can get them in the other order. A press on a mark reads the mark at its start, because the note can be saved with the mark Wrong before the press ends.

The browser keeps the choice, and the address keeps the story. The marks are in `tmp/compare/marks.json` of the main checkout, so they stay when a worktree goes away.

With the keyboard, the list is 1 stop of the Tab key. The arrow keys, Home and End move in it, and Enter opens a story. The arrow key down goes from the search field to the list.

| File | Role |
|---|---|
| `src/libraries.ts` | The one list of the libraries |
| `src/story.ts` | The types that the server and the page share, and the key of a mark |
| `src/server/start.ts` | The command: the port, the folders and the file of the marks |
| `src/server/server.ts` | The Vite server with the answers `/data`, `/marks` and the files of each Storybook. It takes a mark only from its own page |
| `src/server/sites.ts` | Reads the stories and the files of the Storybooks |
| `src/server/marks.ts` | Reads, checks and saves the marks |
| `src/page/main.ts` | The state of the page |
| `src/page/choice.ts`, `src/page/sizes.ts` | The rules of the choice and of the widths, with no page |
| `src/page/side.ts`, `src/page/story-list.ts` | 1 side with its story, which knows when the play of the story ends. The list of the stories |
| `src/page/user-focus.ts` | Keeps the focus of the user on the page while the stories play |
| `src/page/scroll-together.ts` | Gives the scroll place of 1 story to the same scroller of the others. The place of the scroller in the page finds its twin, because the HTML is equal |
| `src/test/small-sites.ts` | Starts the server on small Storybooks that the test writes |
| `src/**/*.test.ts` | The tests. `src/page/page.test.ts` opens the page in Chromium |

Run `pnpm --filter @odere-pro/ui-components-kit-compare run test`.

## Rules

- A library of `src/libraries.ts` is on the page when its package has the script `build-storybook`.
- A library never imports this package.
- The page is a tool of the repo, not an example of the design. It takes its colours, its type and its sizes from the tokens.
