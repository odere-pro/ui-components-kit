---
description: "The fixture SvelteKit app: it installs the packed tarballs of the Svelte library outside the workspace, builds with server render, and tests hydration and page changes in Chromium and WebKit."
tags: [fixtures, release, svelte]
timestamp: 2026-12-24T13:34:00Z
---

# fixtures/sveltekit-app

**Bottom line:** a small SvelteKit app outside the workspace. It proves what a story cannot prove: the package installs, the server render hydrates, and each behaviour starts and stops with its page. `node scripts/fixture-check.mjs --app sveltekit` runs it.

## Why

A story mounts a part in the browser, from the source. It cannot find a file that the package does not hold, a server render that differs from the browser, or a listener that stays after a page change. This app shares no code with `fixtures/astro-app`.

## How

1. `scripts/fixture-check.mjs` builds the packages, copies this folder to a temp folder and packs each package that the app needs, also the ones that only a package needs. It also copies the code of the Code panel into the copy.
2. It installs the app. `hoist: false` hides each package that nobody declares, and `strictPeerDependencies` fails on a wrong peer.
3. It loads each entry and checks each named import. Then `svelte-check` runs with `--fail-on-warnings`.
4. `pnpm run build` builds 2 times: `dist` is the production build, and `dist/dev` has `NODE_ENV=development`. Only the second one holds each hydration warning of Svelte. The small adapter in `vite.config.js` writes each page at build time, so the server render is in the file. It also writes `dist/server.js`, the server of the production build.
5. It runs `node --test` in each browser of `FIXTURE_BROWSERS`. The tests read the pages from the disk with a Playwright route, so they need no port. `test/requests.test.mjs` calls the built server in the same process.

| Command | What it does |
|---|---|
| `node scripts/fixture-check.mjs --app sveltekit` | The full check in Chromium |
| `FIXTURE_BROWSERS=chromium,webkit node scripts/fixture-check.mjs --app sveltekit` | The full check in both browsers |
| The same with `--keep` | Keeps the temp folder and prints its path |
| The same with `--if-changed` | Skips the check when only the Astro library or nothing changed |

## Pages

| Page | What it shows |
|---|---|
| `src/routes/+page.svelte` | The entries of the packages |
| `src/routes/first/[name]`, `src/routes/second/[name]` | 2 of the same component, for each component. They are 2 routes, so a link between them removes the first component |
| `src/routes/change/[name]` | The same pair. 1 button gives the next fixture as props, and 1 button mounts the pair again |
| `src/routes/guide/[page]` | A DocLayout with PartNav, Toc, ProgressBar and ModeSwitch. The 2 guides are 1 route, so a link changes only the props |
| `src/routes/overlays` | A Menu that opens a Dialog, a Dialog with a field and a Toast, with the state of the app |
| `src/routes/form` | A form with 6 controls and a reset |
| `src/routes/bind` | Each form control with `bind:value`, `bind:values` or `bind:checked`, and the values that the app has |
| `src/routes/attach` | Each component with an attachment of the app |
| `src/routes/texts` | 2 Markdown texts with the same headings, with an `await` between them. Only this page has the async mode of Svelte. SvelteKit 3.7 calls the first `afterNavigate` before such a page is mounted, so the page sets `data-visits` |
| `src/routes/frame/[page]` | 2 high pages in a Frame of the layout. The main area, the target of the skip link, stays on a page change |
| `src/routes/none` | No component |
| `src/copied/`, `src/routes/copied/` | Only in the temp copy: the code of the Code panel for each story, and 1 route for each example, composition and screen. `test/copied.test.mjs` opens each one wide and on a phone, in both builds |

| File of `src/lib` | Role |
|---|---|
| `parts.ts` | Imports each component by its path |
| `types.ts` | Fails the type check when a component has no types, or when a wrong prop passes |
| `samples.ts`, `Sample.svelte`, `Pair.svelte` | The fixtures of the contracts, the snippets of each component, and 2 of 1 component with what they need |

## Browser tests

| File | What it proves |
|---|---|
| `test/parts.test.mjs` | The package imports only what it declares. Each component hydrates in both builds with the ids of the server, and the console stays empty. Each behaviour works after hydration, on the next page and after Back. It leaves no listener, observer or interval |
| `test/change.test.mjs` | A component with changed props looks as a new one with these props, for each fixture. An attachment of the app runs |
| `test/pages.test.mjs` | The guide, the overlays, the form with its reset, the ModeSwitch, and the pages with no script |
| `test/side-controls.test.mjs` | A new load gives the saved side columns of a Frame back. A page with no script has the first widths and no control |
| `test/side-controls.mjs` | The check of the Frame for `test/checks.mjs`: a drag, a press, the keys and the toggle of each side, with the real pointer |
| `test/bind.test.mjs` | With `bind:`, the app and each control have the same value: after an input, after a change of the app, after a reset, and for a text from before the scripts ran |
| `test/scroll.test.mjs` | A page change, Back and forward start at their place at once, also after a skip link. A link to a part of the page glides, and jumps with reduced motion |
| `test/requests.test.mjs` | 3 requests at the same time give the 2 Markdown texts the same ids as 1 request. Each request waits in the page until all 3 are there, so the renders overlap |
| `test/checks.mjs` | 1 check for each component with a behaviour. It uses the component as a user does |
| `test/list-checks.mjs` | The checks of the Table, the DataTable, the Pager and the FileField. `test/checks.mjs` takes them, and `heard` with them |
| `test/filled.mjs` | The checks of the line that says who filled a form part. `takesOver` proves that the line shows, and that it goes away when the user changes the value |
| `test/watch.mjs` | Runs in the page before its scripts. It counts the listeners on the window, the document, `html`, `body` and media queries, the observers and the intervals. It also keeps the last 20 focus, input and layer events with their times |
| `test/site.mjs` | The browser, the route to the build, the page changes and the check of the console. A failed test also prints the page at the fault: its focus, fields, open layers, last events and console |

- `+layout.svelte` counts the page changes in `data-visits`. A test waits for that count, not for a time.
- The tests use reduced motion, so that a jump to a part of the page needs no wait. Only `test/scroll.test.mjs` tests the smooth scroll.
- `giveFocus` of core listens for the next key and then stops. The test of the listeners thus presses 1 key first.
- The change test ignores 2 warnings of the development build. Chromium warns when a Field gets a new `type` before its new value. SvelteKit warns about `history.replaceState` of the scrollspy, because the built file no longer shows that the call is in a dependency.
- The change test does not compare the text of a hidden element or of a status, because a behaviour writes it.
- A test with `todo` shows a known fault of a package. Remove the mark when the fault is corrected.

## Rules

- A new component gets an import in `src/lib/parts.ts`, and its snippets in `src/lib/Sample.svelte`.
- A component with a new behaviour gets a check in `test/checks.mjs`. A test fails without it.
- Do not add an `@odere-pro` package to `dependencies` only because another package needs it. It needs a row in `overrides` of `pnpm-workspace.yaml`.
- Svelte, svelte-check, Vite, TypeScript and Playwright have the versions of the catalog in the root `pnpm-workspace.yaml`.
