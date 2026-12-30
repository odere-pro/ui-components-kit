---
description: "The fixture React app: it installs the packed tarballs of the React library outside the workspace, renders on the server with react-dom, and tests hydration and page changes in Chromium and WebKit."
tags: [fixtures, release, react]
timestamp: 2026-12-26T19:00:00Z
---

# fixtures/react-app

**Bottom line:** a small app with plain React and Vite outside the workspace. It has no framework and no router package, because the owner decided that on 2026-12-26. It proves 3 things that a story cannot prove. The package installs, the server render hydrates, and each behaviour starts and stops with its page. `node scripts/fixture-check.mjs --app react` runs it.

## Why

A story mounts a part in the browser, from the source. It cannot find a file that the package does not hold. It also cannot find a server render that differs from the browser, or a listener that stays after a page change. This app shares no code with the 2 other fixture apps. The React package is private. The check packs it all the same, and it publishes nothing.

## How

1. `scripts/fixture-check.mjs` builds the packages and copies this folder to a temp folder. It packs each package that the app needs, also the ones that only a package needs. It also copies the code of the Code panel into the copy.
2. It installs the app. `hoist: false` hides each package that nobody declares, and `strictPeerDependencies` fails on a wrong peer.
3. It loads each entry and checks each named import. Then `tsc` checks the types, also in the `.d.ts` files of the packages, because `skipLibCheck` is off.
4. `pnpm run build` runs `build.js` 2 times: `dist` is the production build, and `dist/dev` has `NODE_ENV=development`. Only the second one prints each hydration warning of React.
5. It runs `node --test` in each browser of `FIXTURE_BROWSERS`. A Playwright route gives the pages from the disk. The tests thus need no port. `test/requests.test.mjs` calls the built server code in the same process.

| Command | What it does |
|---|---|
| `node scripts/fixture-check.mjs --app react` | The full check in Chromium |
| `FIXTURE_BROWSERS=chromium,webkit node scripts/fixture-check.mjs --app react` | The full check in both browsers |
| The same with `--keep` | Keeps the temp folder and prints its path |
| The same with `--if-changed` | Skips the check when only another library or nothing changed |

## The app

| File | Role |
|---|---|
| `build.js` | Builds the browser code and the server code with Vite. Then it renders each page and writes it with the links to its styles. It stops when React writes a warning during the render |
| `src/site.tsx` | Finds the file of a page from its address, lists each address, and draws a page in StrictMode |
| `src/server.tsx` | Renders 1 page with `renderToReadableStream`, and waits until each Suspense border is ready |
| `src/client.tsx` | Loads the first page, hydrates it, then draws each next page in the same root |
| `src/navigation.ts` | The page changes: links, Back and forward, and the scroll place of each history entry. It takes the focus away from the old page before it scrolls |

- A page of `src/pages` is 1 module that loads on its own. A new address with the same module changes only the props, and the page stays mounted. Another module removes the old page.
- A page with `names` has 1 address for each name.
- `site.tsx` writes the count of the page changes in `data-visits`. A test waits for that count, not for a time.

## Pages

| Page | What it shows |
|---|---|
| `src/pages/index.tsx` | The entries of the packages, and an icon |
| `src/pages/first.tsx`, `second.tsx` | 2 of the same component, for each component. They are 2 modules, so a link between them removes the first component |
| `src/pages/change.tsx` | The same pair. 1 button gives the next fixture as props, and 1 button mounts the pair again |
| `src/pages/guide.tsx` | A DocLayout with PartNav, Toc, ProgressBar and ModeSwitch. The 2 guides are 1 module, so a link changes only the props |
| `src/pages/overlays.tsx` | A Menu that opens a Dialog, a Dialog with a field and a Toast, with the events and the state of the app |
| `src/pages/form.tsx` | A form with 6 controls that have a `defaultValue`, and a reset |
| `src/pages/values.tsx` | Each form control with `value` and `onChange`, and the values that the app has |
| `src/pages/refs.tsx` | Each component with a `ref` of the app |
| `src/pages/texts.tsx` | 2 Markdown texts with the same headings in a Frame. The second one waits in a Suspense border |
| `src/pages/frame.tsx` | 2 high pages in 1 Frame. The main area, the target of the skip link, stays on a page change |
| `src/pages/none.tsx` | No component |
| `src/copied/`, `src/pages/copied/` | Only in the temp copy: the code of the Code panel for each story, and 1 page for each example, composition and screen |

| File of `src/lib` | Role |
|---|---|
| `parts.ts` | Imports each component by its path |
| `types.ts` | Fails the type check when a component has no types, or when a wrong prop or event passes |
| `samples.ts`, `Sample.tsx`, `Pair.tsx` | The fixtures of the contracts, the slots of each component, and 2 of 1 component with what they need |

## Browser tests

| File | What it proves |
|---|---|
| `test/parts.test.mjs` | The package imports only what it declares. Each component hydrates in both builds with the ids of the server, and the console stays empty. Each behaviour works after hydration, on the next page and after Back. It leaves no listener, observer or interval |
| `test/change.test.mjs` | A component with changed props looks as a new one with these props, for each fixture. A `ref` of the app gets each root, and leaves with its page |
| `test/pages.test.mjs` | The guide, the overlays, the form with its reset, the ModeSwitch, and the pages with no script |
| `test/side-controls.test.mjs` | A new load gives the saved side columns of a Frame back. A page with no script has the first widths and no control |
| `test/side-controls.mjs` | The check of the Frame for `test/checks.mjs`: a drag, a press, the keys and the toggle of each side, with the real pointer |
| `test/values.test.mjs` | The app and each control have the same value: after an input, after a change of the app, after a reset, and for a text from before the scripts ran |
| `test/scroll.test.mjs` | A page change, Back and forward start at their place at once, also after a skip link. A link to a part of the page glides, and jumps with reduced motion |
| `test/requests.test.mjs` | 3 requests at the same time give the 2 Markdown texts the same ids as 1 request. Each request waits in its Suspense border, so the renders overlap |
| `test/copied.test.mjs` | The code of the Code panel works, wide and on a phone, in both builds |
| `test/checks.mjs` | 1 check for each component with a behaviour. It uses the component as a user does |
| `test/list-checks.mjs` | The checks of the Table, the DataTable, the Pager and the FileField. `test/checks.mjs` takes them, and `heard` with them |
| `test/filled.mjs` | The checks of the line that says who filled a form part. `takesOver` proves that the line shows, and that it goes away when the user changes the value |
| `test/watch.mjs` | Runs in the page before its scripts. It counts the listeners on the window, the document, `html`, `body` and media queries, the observers and the intervals |
| `test/faults.mjs` | Finds an id that shows 2 times, a reference to no id, and a page that scrolls sideways |
| `test/site.mjs` | The browser, the route to the build, the page changes and the check of the console |

- React draws the state after an event of a component a moment later. A test waits for the new text and does not read it at once.
- The styles glide to a target that has the focus. An app that scrolls on Back must thus remove the focus first, as `navigation.ts` does. SvelteKit does the same.
- A second press on the link to the same part of the page also sends `popstate`, in WebKit with the state of the open entry. That is not Back, so `navigation.ts` leaves the page alone when the index is the same. On Linux, a scroll at that moment stops the glide. macOS does not show it.
- The change test ignores 1 warning of Chromium. It comes when a Field gets a new `type` before its new value.
- The change test does not compare the text of a hidden element or of a status, because a behaviour writes it.
- A test with `todo` shows a known fault of a package. Remove the mark when the fault is corrected.

## Rules

- A new component gets an import in `src/lib/parts.ts`, and its slots in `src/lib/Sample.tsx`.
- A component with a new behaviour gets a check in `test/checks.mjs`. A test fails without it.
- Do not add an `@odere-pro` package to `dependencies` only because another package needs it. It needs a row in `overrides` of `pnpm-workspace.yaml`.
- Do not add a framework or a router package. `scripts/fixture-apps.test.mjs` fails on it.
- React, its types, Vite, TypeScript and Playwright have the versions of the catalog in the root `pnpm-workspace.yaml`. The same test compares them.
