---
description: "The fixture Astro app: it installs the packed tarballs of the packages outside the workspace, builds, and tests each component in Chromium and WebKit."
tags: [fixtures, release]
timestamp: 2026-12-21T15:45:00Z
---

# fixtures/astro-app

Bottom line: a small Astro app outside the workspace. It installs the packed tarballs of the packages, imports each entry and builds. Then a browser test uses each component. `make pkg fixture` runs it.

## Why

A package can pass its own tests and still fail for a user. Examples are a file that is not in `files`, a wrong `exports` path and an entry that does not load. A component script that does not run is one more example. A story binds the behaviour itself, so it cannot find a script that does not run. The app sees each package as a user sees it, from the tarball that `pnpm pack` writes.

## How

1. `scripts/fixture-check.mjs` builds the packages with turbo.
2. It copies this folder to a temp folder outside the repo, so pnpm does not see the workspace.
3. It copies the pages of `packages/astro/examples/patterns/` and the code of the Code panel into the copy. Then it packs each package that `package.json` names to `tarballs/<name>.tgz` in the copy. `pnpm-workspace.yaml` overrides each `@odere-pro` package with its tarball, so a package that depends on another one also gets the tarball, not the registry version.
4. It installs the app and loads each entry. Each entry must have an export, and each named import of `src/` must exist.
5. It runs `astro check`, so the types of the packed components fit their use in the app. Then it runs `astro build` and checks `dist/index.html`.
6. It installs each browser of `FIXTURE_BROWSERS` (`chromium` by default) for the pinned Playwright version, if the machine does not have it. In CI, WebKit comes with the Docker image of Playwright ([ADR 0036](../../docs/adr/0036-webkit-tests-in-the-playwright-image.md)).
7. It runs `node --test` in the copy, 1 time for each browser. `FIXTURE_BROWSER` tells `test/site.mjs` which one. The tests read `dist` from the disk with a Playwright route, so they need no server and no port.

| Command | What it does |
|---|---|
| `make pkg fixture` | Packs, installs, builds and runs the browser test. `make check-all` runs it |
| `make pkg fixture-changed` | The same, only when `packages/`, `fixtures/`, the check or the lock file changed since `TURBO_SCM_BASE` (default `origin/main`). `make check` runs it |
| `make pkg fixture-webkit` | The same as `make pkg fixture`, with the tests in WebKit, the engine of Safari. The first run downloads WebKit |
| `node scripts/fixture-check.mjs --keep` | Keeps the temp folder and prints its path |
| `node scripts/fixture-check.mjs --verify <app>` | Runs only the export check on an installed app. Exits 2 with no path |

## Pages

| Page | What it shows |
|---|---|
| `src/pages/index.astro` | Each entry of each package, for the export check |
| `src/pages/[visit]/[name].astro` | 2 of the same component, for each component of the package. `plain` has no router. `first` and `second` have the `ClientRouter` and a link to the other page |
| `src/pages/media.astro` | Each fixture of each component, for the print, forced colours and reduced motion tests. The media test opens it at `#probe`, because the page scrolls smoothly only with a target. It also holds a Table with a row note, and Breadcrumbs in a narrow box |
| `src/pages/overlays.astro` | A Menu that opens a Dialog, a Dialog with a field and a Toast, with a page script as an app has it. It writes each event in `window.heard` |
| `src/pages/popover.astro` | A Popover with a form of 2 fields, whose button closes the panel, a Popover with only text, and a Popover in a Dialog. 2 Tooltips next to each other, and 1 on a Link |
| `src/pages/form-controls.astro` | A form with a Select, a required MultiSelect and an Autocomplete with `optionsOnly`, a MultiSelect in a Popover and an Autocomplete in a Dialog. A narrow MultiSelect has a choice of 2 lines. A second form has a Slider. It writes each sent form in `window.sent` |
| `src/pages/frame/[page].astro` | 2 high pages with a Frame and the `ClientRouter`, for the scroll of a page change |
| `src/pages/side-controls/[page].astro` | 2 pages with a DocLayout with `sideControls`, a `dotted` ProgressBar and a PartNav, and the `ClientRouter`. `src/pages/side-columns.js.ts` serves `sideColumns.prePaint` as a file for their `head` |
| `src/pages/aura.astro` | A working AgentAura around a Button, a seal Button, a Field, a Field with a date, a Tooltip and a Link, and a working Composer |
| `src/copied/`, `src/pages/copied/` | Only in the temp copy: the code of the Code panel for each story, and 1 page for each example, composition and screen. `test/copied.test.mjs` opens each page wide and on a phone |
| `src/pages/pattern-example/` | Only in the temp copy: the pages of `packages/astro/examples/patterns/`, as an app would have them |
| `src/pages/pattern/document.astro` | The pattern `docs/patterns/document-page.md`: 1 DocLayout with a PartNav, 2 Tocs, 2 Parts and 4 Sections |
| `src/pages/pattern/app-screen/[theme].astro` | An app screen: a Frame with a PageTitle in its slot `header`. 1 page for each mode of each theme. The 2 pages of classic load `classic.css` in a style of the page |
| `src/pages/pattern/landing/[theme].astro` | A landing area: a Frame with a PageTitle with `tallMesh`, 3 Cards with 1 Link each and a Part. 1 page for each mode of each theme |
| `src/pages/pattern/part-menu.astro` | A Frame with `rightWideOnly`, a Toc in its slot `right`, and a Part with a PartMenu and 3 Sections |
| `src/pages/pattern/app-nav.astro` | An AppNav with 20 links and a control in its slot `end`, in a Frame. The list is higher than the screen of a phone |
| `src/pages/pattern/top-bar.astro` | An AppNav with 9 links, `moreLabel` and a ModeSwitch, in the slot `top` of a Frame with no side column |
| `src/pages/pattern/agent-tasks.astro` | The pattern `docs/patterns/agent-task-view.md`: 2 TaskCards, 2 ReviewPanels, a WorkSummary and a ProgressLog. Its script opens a ReviewPanel and the log, because that is the job of the page |

`src/components/Sample.astro` imports each component by its name. `src/samples.ts` gives its fixtures. No page binds a behaviour: only the scripts of the package do. `overlays.astro` listens to the events and calls `openDialog` and `showToast`, as an app does.

## Browser tests

[docs/guides/test-a-component.md](../../docs/guides/test-a-component.md) tells which layer a test goes to, and how to prove it.

| File | What it proves |
|---|---|
| `test/scripts.test.mjs` | Each component shows from the packed package with no page error. Each component script works on 2 of the same component, with no router, after a page change and after Back. The ModeSwitch restores the saved mode |
| `test/scripts.mjs` | One check for each component with a script. A check uses the component as a user does and reads the result |
| `test/form-scripts.mjs` | The same checks for the parts of a form. `test/scripts.mjs` takes them |
| `test/aura-works.mjs` | The check of the AgentAura for `test/scripts.mjs`: the place and the corner of the ring with 2 looks of the root, and no sideways scroll |
| `test/look.mjs` | `assertLook` reads the computed look of a part and compares it with the tokens. `test/pointer.test.mjs` uses it |
| `test/layer-scripts.mjs` | The same checks for the parts that open a window or a panel: Dialog, Figure and Popover. `test/scripts.mjs` takes them |
| `test/filled.mjs` | The checks of the line that says who filled a form part. `takesOver` proves that the line shows, and that it goes away when the user changes the value |
| `test/scroll.test.mjs` | A page change with the `ClientRouter`, Back and forward start at their place at once. A link to a part of the page glides, and jumps with reduced motion |
| `test/patterns.test.mjs` | The components work together on a real page: the current Part and Section at 1440 px and 390 px, the top bar over the text on a phone, the mode switch, and the review of 1 task from its card to the commit |
| `test/examples.test.mjs` | Each example and each pattern page shows with no page error, no double id, no missing target and no sideways scroll, at 1440 and 390 px. The filter of the app screen, the filter of a Table with a button in each row, the send and stop of the agent chat, and the review of the agent task view work. So do the ErrorSummary, the box that chooses all and the Field that an agent fills |
| `test/app-screen.test.mjs` | The page title over the mesh, on the drawn pixels: C-5 behind the title and the lead, the grain, and the focus ring of the main slot, in the 4 themes at 1440, 900 and 390 px |
| `test/landing.test.mjs` | The tall mesh of a landing area, on the drawn pixels: C-5 behind each text in the 4 themes at 1440, 880 and 390 px. The mesh covers no text, takes no press and no space, and the focus ring is on top |
| `test/part-menu.test.mjs` | The PartMenu with no script and the real keyboard: Enter opens it, and Enter on a Link moves the focus to the section. At 1265 px the page has only the PartMenu as its outline, and at 1266 px only the Toc, also for a screen reader. The first Section is 34 px under the PartMenu, or under the head when the PartMenu does not show |
| `test/app-nav.test.mjs` | The list of the AppNav on a phone under the real keyboard: Enter, Space, Escape and Tab. The scroll of the list, a press outside, and the page with no script |
| `test/top-bar.test.mjs` | The top bar at 4 wide widths, on a phone and with no script: each link shows 1 time, the order of the Tab key, the list "More", and the target of a link under the bar |
| `test/glass-bar.test.mjs` | The glass top bar of a phone, on the drawn pixels: each text has 4.5:1 over black, white, ink and a picture, in the 2 modes. The bar is solid with the focus, with an open list and with less transparency |
| `test/overlays.test.mjs` | The real keyboard on a Menu, a Dialog and a Toast: where the focus goes, Tab, Escape, a held Enter, and a Dialog in a low viewport |
| `test/popover.test.mjs` | The real keyboard and the real mouse on a Popover and a Tooltip: Tab in order, Escape, the focus back, a press outside, and the pointer that moves over the gap onto the hint |
| `test/search-dialog.test.mjs` | The real keyboard on a SearchDialog: the shortcut from a field and with another modal open, a held key, the arrow keys in the text and in the filters, Tab, Escape, the focus back, and a press next to the window |
| `test/form-controls.test.mjs` | The real keyboard and the real mouse on a MultiSelect, an Autocomplete and a Slider: the first focus, Escape, a press outside, print, a refused form, a form reset, a drag, the drawn track, and the page with no script |
| `test/side-controls.test.mjs` | The saved side columns before the first paint, also under a strict policy with Trusted Types, and after a page change. No control with no script, on a narrow page and in print. A `dotted` ProgressBar that fits the least and the largest column |
| `test/side-controls.mjs` | The check of the Frame for `test/scripts.mjs`: a drag, a press, the keys and the toggle of each side, with the real pointer. It waits until the edge can take the pointer, because the layer of a page change covers the page for a short time |
| `test/aura-ring.test.mjs` | The focus ring in a working aura, on the drawn pixels: 3:1 or more to the ground under it and 1 px on each side, at the full strength of the light, in the 4 themes. `SHOW=1` prints each ratio |
| `test/states.test.mjs` | Each control of each fixture on `/media/`, also in an open layer. The keyboard reaches it, and its ring is closed and has 3:1 on the drawn pixels, in light and dark. A disabled control takes no focus and no press. Hover moves nothing. The list comes from the contracts, so a new part is covered with no work |
| `test/states.mjs` | The tools of the states test in the page. They find 1 control of each look, walk with Tab (a date and a time take more than 1 Tab, 9 at most), and show 1 part or 1 layer alone, so nothing covers a ring. They skip a control that is only for the mouse: `aria-hidden` with `tabindex="-1"`. The window is 2400 px high, because a ring with an edge out of view measures too thin |
| `test/pixels.mjs` | Reads a part of the screen: its darkest and lightest pixel and the step between neighbour pixels. `newPixels` compares the pictures before and with the focus: the thickness of a new ring. A third picture, with the focus and a transparent outline, gives the contrast of the ring to the pixels under it. A pixel is part of the focus ring only when it changes with the focus and also when the ring is clear. So a text that shows only with the focus is not counted |
| `test/pointer.test.mjs` | The look of a Button, a Link, a row of a ProgressLog, a WorkSummary, a Field, a Select, a MultiSelect, a Checkbox, an Option and an entry of a Menu and a result of a SearchDialog under a real pointer, at rest, on hover and held, in both modes. The taller rows of the Toc, the PartNav and the SearchDialog for a finger |
| `test/media.test.mjs` | The computed styles under the real print, forced colours and reduced motion settings of Chromium |
| `test/media-rows.mjs` | The rows of the media test: selector, property, value. The mark `bare` is for a rule of a component that `theme/base.css` also covers: the test reads the row with the base rule off. The mark `focus` is for a rule of an element with the focus |
| `test/media.mjs` | The tools in the page. `markPart` gives a link of a PartNav the state of the part in view. `markMore` gives a row of Tabs the mark of a row with more tabs at the side, because a page that loads in print has none. `markRail` puts a copy of an AppNav with counts in the left side of the first Frame and collapses that side to a rail. It also gives the Frame with a right side over the content a width of 1000 px, because the overlay starts below 1266 px. So the print rows prove that no rail and no toggle prints. In forced colours, `markOpen` gives the first MultiSelect the state of an open list. A rule in `@media not print` is always on for a screen, so the tools do not count it. `openLayers` opens the first Dialog, Menu, Popover, MultiSelect, Autocomplete and Tooltip, so their styles are there. They switch 1 media rule off, so that a test proves that each rule has a row |
| `test/site.mjs` | The browser, the route to `dist` and the page changes |

- The tests have at most as many busy pages as the machine has cores. `package.json` runs 1 test file at a time, and `pagesAtOnce` of `test/site.mjs` gives it all cores. `/media/` takes the most work to load. With 2 files at a time, its load passed the limit of 3000 ms on a slow CI machine. No request hangs: the scripts of the page take the time. A test file that opens pages at the same time uses `pagesAtOnce`. With more pages, a page waits for the others and passes the limit of 3000 ms: first in WebKit on a CI machine. Do not make the limit longer and do not retry a test.
- After the browser refuses a form, a test sends it with the keyboard: `press('Enter')` on the button. WebKit on Linux shows its own message for the refused control. When that message goes, the page sometimes draws no frame for 2 to 4 s. A Playwright `click` waits for 2 frames, so it passes the limit of 3000 ms. A key press waits for no frame. The test of the Slider sends a form with the mouse.
- A new element in `/media/` makes the browser compute the styles of the whole page again. `test/media.mjs` thus reads each system colour only once. Its `hasMediaProblem` stops at the first row that fails, and it starts with the rows of the same component.
- `test/states.test.mjs` opens its 4 copies of `/media/` one after the other, before its tests start, because it is the largest page.
- A story sends simulated events, and they do not turn on `:hover` or `:active`. Only a Playwright pointer does, so a test of these states goes to `test/pointer.test.mjs`.
- A fault between 2 components does not show in the tests of 1 component. A test of a composition goes to a page in `src/pages/pattern/` and to `test/patterns.test.mjs`.
- CI has 1 job for each app in Chromium and 1 job for each app in WebKit, because the 3 apps together pass the time limit of 1 job on a slow machine. Another job runs `pack-check` and the size budget, and it runs no app. The nightly run sets `FIXTURE_BROWSERS=chromium,webkit`. `make check` on a machine uses only Chromium, so nobody must download WebKit for a commit.
- The states test leaves out a `listbox` and an `option`. The focus stays in their combobox, so they never have a ring.
- WebKit has no forced colours. The test "each part has its value" of that setting has the only skip, and the skip names the reason. Do not skip a test for another cause.
- Chromium keeps space for its scrollbar, so at a viewport of 880 px the Frame is under 880 px. A test of the wide screen uses 900 px.
- An SVG filter with `feTurbulence` ignores its source. `visibility: hidden` does not hide the grain in Chromium, and `display: none` does.
- Safari on a Mac skips a button with Tab and uses Option+Tab. `test/overlays.test.mjs` presses that key in WebKit on a Mac only. WebKit also puts the focus on the `dialog` element itself between its buttons.
- `data-mode="print"` is not the print setting: it matches another rule. Only `test/media.test.mjs` turns the real setting on.
- A media rule with no row fails the test "each rule has a check that fails without the rule". Add a row for each new rule.
- A component with a `<script>` and no check fails the test "each component with a script has a check".

## Rules

- The page imports each entry as a namespace (`import * as`). Then a rename of an export in a package does not break the fixture.
- Add a named import only for an export that is part of the contract of a package. The check fails when the export goes.
- A new package gets a row in `dependencies` (`file:tarballs/<name>.tgz`) and an import in `src/pages/index.astro`.
- A new package also gets a row in `overrides` of `pnpm-workspace.yaml`. A test checks that each `@odere-pro` dependency has its override.
- Astro, `@astrojs/check`, TypeScript and Playwright are pinned to the versions of the catalog in the root `pnpm-workspace.yaml`.
- A new component gets an import in `src/components/Sample.astro`. The test "the samples hold each component of the package" compares the contracts of `@odere-pro/ui-components-kit-core` with the files of the package.
- The app has no lock file, because the tarballs change on each build. pnpm resolves the dependencies of Astro again on each run, with `--prefer-offline`. `TODO.md` holds the open item.
