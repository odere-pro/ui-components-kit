---
description: "The general fixes from a site, in 2 rounds: the specs, the files to build, the acceptance tests and the build order."
tags: [references, spec, components]
timestamp: 2026-12-27T16:55:54Z
---

# Site fixes

Bottom line: a site that uses the library fixed general problems in its own code, 7 in round 1 and 25 in round 2. The library has each fix in Astro, Svelte and React since 2026-12-29. U-16 and N-5 needed no code, and N-9 waits for the site.

This file is a record, not a rule. The specs and [../design/](../design/README.md) have the rules. [taste.md](taste.md) has the words of the owner, under 2026-12-27 and 2026-12-28. Round 1 is in the next 6 sections. [Round 2](#round-2-the-live-docs-site) is after them.

## The fixes

| # | Fix | Specs | Rule | Change for a page |
|---|---|---|---|---|
| 1 | Each toggle shows its state with the ink fill | [Button](../../specs/Button.md) Q-16, [Frame](../../specs/Frame.md) Q-23, [AppNav](../../specs/AppNav.md) Q-15, [Menu](../../specs/Menu.md) Q-8, [Popover](../../specs/Popover.md) Q-3, [MultiSelect](../../specs/MultiSelect.md) Q-7, [WorkSummary](../../specs/WorkSummary.md) Q-12 | K-1, S-6 | A new look. No new prop |
| 2 | The ModeSwitch is a pressed toggle with 1 label | [ModeSwitch](../../specs/ModeSwitch.md) Q-10 | K-1, S-4 | Breaking: `label` replaces `dark`, `light`, `toDark` and `toLight` |
| 3 | A cell of 32 characters or less stays on 1 line | [Table](../../specs/Table.md) Q-19, [DataTable](../../specs/DataTable.md) Q-14, [Markdown](../../specs/Markdown.md) | K-7 | A page that fills `rowsContent` writes `data-short` |
| 4 | Code has colours | [CopyButton](../../specs/CopyButton.md) Q-10, [Markdown](../../specs/Markdown.md) Q-17 | C-11 | 4 new tokens. The app brings the highlighter |
| 5 | Body text takes the full width. A page can limit it to 672 px | [Markdown](../../specs/Markdown.md) Q-19, [Part](../../specs/Part.md) Q-9, [Section](../../specs/Section.md) Q-4, [DocLayout](../../specs/DocLayout.md) Q-6 | L-2 | A new look: the default changes. A page with long text sets `--ui-width-text` |
| 6 | A short ID or file name stays on 1 line | [Markdown](../../specs/Markdown.md) Q-18 | None: Q-18 | A new look. No new prop |
| 7 | 2 or more CopyButtons have different names | [CopyButton](../../specs/CopyButton.md) Q-7 | None: WCAG 2.4.6 | None. The prop `description` exists |

- The [FilterBar](../../specs/FilterBar.md) and the filters of the [SearchDialog](../../specs/SearchDialog.md) already have the ink fill. Their specs cite K-1, and no code changes.
- A row of a [ProgressLog](../../specs/ProgressLog.md) is a native `details` element, not a button. The field of an [Autocomplete](../../specs/Autocomplete.md) is a text input. So K-1 does not change them.

## Files to build

The paths start at `packages/`. Each change of the markup goes in the 3 libraries: `astro/src/`, `svelte/src/` and `react/src/`.

| # | Files |
|---|---|
| 1 | `css/styles/components/button.css`, `frame.css`, `multi-select.css` and `work-summary.css`. The Frame, the AppNav, the Menu and the Popover compose the Button, so the rule in `button.css` covers them. `frame.css` adds the first paint of a collapsed slot |
| 2 | `core/src/contracts/ModeSwitch.types.ts` and `ModeSwitch.fixtures.ts`, `core/src/behaviours/mode.ts`, `css/styles/components/mode-switch.css`, `core/advice/ModeSwitch.md`, the component in each library, and each page, example and composition that uses it |
| 3 | A new function `isShortCell` and the constant `CELL_LIMIT` in `core/src/`, `css/styles/components/table.css`, and the Table, the DataTable and the Markdown in each library |
| 4 | `tokens/tokens.json`, `tokens/names.md`, `css/styles/components/copy-button.css`, and the Markdown in each library |
| 5 | `tokens/tokens.json` and `tokens/names.md`: the new token `width.text`, 100%. `css/styles/components/part.css`, `section.css`, `doc-layout.css` and `markdown.css` read it for body text. The Lead, the Dialog, the Toast and the EmptyState keep `width.measure` |
| 6 | A new function in `markdown/src/`, `css/styles/components/markdown.css`, and the Markdown in each library |
| 7 | Only stories and tests |

## Acceptance tests

Each test runs for Astro, Svelte and React, in light mode and in dark mode.

| # | The test passes when |
|---|---|
| 1 | Each toggle with `aria-expanded="true"` or `aria-pressed="true"` has the computed fill `color.text` and the label colour `color.page`. Hover does not change them. With the value `false`, the toggle has its look at rest |
| 1 | No `button` element of a story has `aria-pressed` and `aria-expanded` together |
| 1 | In print and in forced colours, the 2 states of a toggle look different. A Menu, a Popover and an AppNav do not print |
| 1 | A page that loads with a stored collapsed column shows its toggle with the quiet fill at the first paint |
| 2 | The text of the ModeSwitch is the same in the 2 modes. `aria-pressed` is `"true"` in dark mode and `"false"` in light mode |
| 2 | 2 ModeSwitches on 1 page have the same `aria-pressed` after a click on one. The same is true after a change of `data-mode` or of the system setting |
| 2 | The markup has no `aria-label` and no `role="status"`. The build stops when `label` is empty |
| 3 | A body cell of 32 characters has `data-short` and 1 line. A cell of 33 characters has no `data-short` and wraps in a narrow column |
| 3 | At 320 px, the Table scrolls in its own box and the page does not scroll to the side |
| 4 | A block with the language `bash` has the class `language-bash`. A block with no language, or with a quote sign in its name, has no class |
| 4 | Each `data-code` value has 4.5:1 or more on the page, the surface and the side. The CopyButton copies the text with no markup |
| 5 | With no value, a long paragraph is as wide as its container. With `--ui-width-text: var(--ui-width-measure)`, it is 672 px wide or less. A Lead and the text of a Dialog are 672 px wide or less in the 2 cases |
| 6 | `R-M10` in a narrow paragraph is on 1 line. `docs/write-a-spec.md` can break. At 320 px, the page does not scroll to the side |
| 7 | 2 CopyButtons with different `description` texts have different accessible names |

## Build order

1. Build fix 1. Then build fix 3. Each is a small change of the styles and the core package.
2. Build fix 4. The owner confirmed the values of C-11.
3. Build the fixes 5 and 6, and add the stories and the tests of fix 7. Fix 5 changes the image of each story with long text, so give it its own changeset.
4. Build fix 2 last, with its own changeset, because it breaks the props.

## What the site removes after the update

| Fix | The site removes |
|---|---|
| 1 | Its own side columns with their script and their style. It sets `sideControls` in their place |
| 2 | The 4 texts of the ModeSwitch. It writes 1 `label` |
| 3 | Its `nowrap` rules for cells, also each rule that names a column by its place |
| 4 | The colour values of its code style. Its highlighter stays and writes `data-code` |
| 5 | Its value for `--ui-width-measure` |
| 6 | Its own function that puts a short ID in a `span` |

`sideControls` is not in the release 0.5.0. The changeset `narrow-side-columns` adds it.

## What stays in the site

These 3 changes are about the content of one site, so the library has no spec for them:

- The site removed the links to its CSV files.
- The site removed tables that showed the same data 2 times.
- The site removed 3 parts of a page.

## Round 2: the live docs site

Round 2 has the IDs of the list of the site: U is a change of a spec, and N is a part that had no spec. "Closed" means that the owner said it or that a rule gives it. The owner accepted each choice that was "to confirm" on 2026-12-28, so no row is open.

| ID | Fix | Where | Rule | State |
|---|---|---|---|---|
| U-1 | The search opens with `/`, and also while its column is collapsed. A result shows a row that a filter hides | [SearchDialog](../../specs/SearchDialog.md) Q-18, [SearchDialog](../../specs/SearchDialog.md) Q-19, [FilterBar](../../specs/FilterBar.md) Q-6 | None: WCAG 2.1.4 | Closed |
| U-2 | A title shows its number, with no Kicker and no Lead | [Part](../../specs/Part.md) Q-10, [Section](../../specs/Section.md) Q-5 | T-3 | Closed |
| U-3 | An item of a side column stays on 1 line. The Toc shows the numbers | [Toc](../../specs/Toc.md) Q-5, [Toc](../../specs/Toc.md) Q-6, [PartNav](../../specs/PartNav.md) Q-7 | K-11 | Closed |
| U-4 | The side columns start at 277 px and 307 px | [Frame](../../specs/Frame.md) Q-24 | S-6 | Closed |
| U-5 | The edge of a column has a focus ring for the keyboard only | [Frame](../../specs/Frame.md) Q-25 | S-6, L-4 | Closed: a fault |
| U-6 | The toggle is above a bar that stays at the top | [Frame](../../specs/Frame.md) Q-26 | S-6 | Closed: a fault |
| U-7 | The top bar of a phone is glass | [Frame](../../specs/Frame.md) Q-27, [PartNav](../../specs/PartNav.md) Q-8 | S-3 | Closed: the one exception of S-3 |
| U-8 | The page title is a landing area with a tall mesh | [PageTitle](../../specs/PageTitle.md) Q-10, Q-11 | S-2, T-3, C-5 | Closed: landing areas only, as high as the window |
| U-9 | The focus ring is around the title of a part | [Markdown](../../specs/Markdown.md) Q-22 | L-4 | Closed: a fault in 1 case. The Part is correct now |
| U-10 | A heading has a link. Code in a line looks like its text | [Markdown](../../specs/Markdown.md) Q-20, [Markdown](../../specs/Markdown.md) Q-21, [Section](../../specs/Section.md) Q-6 | T-1, C-11 | Closed |
| U-11 | The Copy button is in the block. The block shows its language | [CopyButton](../../specs/CopyButton.md) Q-11, [CopyButton](../../specs/CopyButton.md) Q-12, [CopyButton](../../specs/CopyButton.md) Q-13 | L-3 | Closed |
| U-12 | Column names on 1 line, cells on the first line, a header row that stays, a least width and a fill on hover | [Table](../../specs/Table.md) Q-20, [Table](../../specs/Table.md) Q-22, [Table](../../specs/Table.md) Q-23, [Table](../../specs/Table.md) Q-24, [DataTable](../../specs/DataTable.md) Q-15 | K-7 | Closed |
| U-13 | A tile says if the value meets its goal | [StatTiles](../../specs/StatTiles.md) Q-13 | K-3 | Closed |
| U-14 | A bar chart shows each number and the target with its value | [BarChart](../../specs/BarChart.md) Q-14, [BarChart](../../specs/BarChart.md) Q-15, [BarChart](../../specs/BarChart.md) Q-16, [BarChart](../../specs/BarChart.md) Q-17 | K-9 | Closed |
| U-15 | A diagram opens large and scrolls in its own box | [Figure](../../specs/Figure.md) Q-9, [Figure](../../specs/Figure.md) Q-10 | K-8 | Closed |
| U-16 | The least text size is 14 px | [SQ-7](../../specs/README.md#questions-to-the-owner) | T-2 | Closed: no change. The design guide has 13 px |

| ID | Part | Form | Why this form | Where |
|---|---|---|---|---|
| N-1 | Landing | Composition | The PageTitle, the Card and the Link have all of it | [Document page](../patterns/document-page.md#a-landing-area). It needs U-8 |
| N-2 | PartMenu | Component | The width where it shows is a number of the Frame | [PartMenu](../../specs/PartMenu.md) |
| N-3 | PartEnd | Component | The order, the arrows and the names are the same on each page | [PartEnd](../../specs/PartEnd.md) |
| N-4 | PageFoot | Component | It has a line, a type role and a print rule of its own | [PageFoot](../../specs/PageFoot.md) |
| N-5 | SkipLink | No new spec | The Frame has it: the prop `skipLabel` | [Frame](../../specs/Frame.md) |
| N-6 | InlineCommand | Component | A CopyButton needs a block. This is a control in a sentence | [InlineCommand](../../specs/InlineCommand.md) |
| N-7 | Note of a row | A part of the Table | It needs the rows, the filter and the width of the Table | [Table](../../specs/Table.md) Q-21. Closed: a press on the row |
| N-8 | Groups of rows with chips | Guide | The FilterBar and the Table have all of it | [Filter a table](../patterns/filter-a-table.md#groups-of-rows) |
| N-9 | Reference of an API | Guide, a draft | It joins a Table, a CopyButton and a Badge. The site has not finished it | [The draft](#draft-the-reference-of-an-api) |

## Round 2: files to build

The paths start at `packages/`. Each change of the markup goes in the 3 libraries. Each new prop goes in the contract in `core/src/contracts/`. 

| ID | Files |
|---|---|
| U-1 | The behaviours `searchWindow` and `filters` in `core/src/behaviours/`, and the SearchDialog |
| U-2, U-3 | `css/styles/components/part.css`, `section.css`, `toc.css` and `part-nav.css`, and the 4 components |
| U-4 | `tokens/tokens.json` and `tokens/names.md`: `side.left` 0.5 and `side.right` 0.65 |
| U-5, U-6 | `core/src/behaviours/side-columns.ts` and `css/styles/components/frame.css` |
| U-7 | `css/styles/components/frame.css` and `part-nav.css` |
| U-8 | The PageTitle, `css/styles/components/page-title.css` and `frame.css`: the content paints above the slot `header` |
| U-9, U-10 | `css/styles/components/markdown.css` and the Markdown. The code colour needs the tokens of fix 4 |
| U-11 | `css/styles/components/copy-button.css` and the CopyButton |
| U-12, N-7 | `css/styles/components/table.css`, the Table and the DataTable, and the new behaviours `rowNotes` and `stickyHeads` in `core/src/behaviours/` |
| N-2 | `css/styles/components/frame.css`, the Frame and the DocLayout: `rightWideOnly` |
| U-13, U-14, U-15 | The StatTiles, the BarChart and the Figure, with their styles. The Figure uses the behaviour of the Dialog |
| N-2, N-3, N-4, N-6 | A new component each: contract, fixtures, style, 3 libraries, stories and advice |

## Round 2: acceptance tests

Each spec has its cases. These are the tests that find the fault of the site again:

| ID | The test passes when |
|---|---|
| U-1 | With the left column collapsed, the shortcut opens the search. A result in a hidden row shows the row |
| U-3 | In a column of 277 px, each item has 1 line, its full name for a screen reader and a focus ring that nothing cuts |
| U-5 | After a press and a drag of an edge, the computed outline is none. After an arrow key, it is the focus ring |
| U-6 | With the column collapsed and the page scrolled, the point in the middle of the toggle belongs to the toggle |
| U-7 | On the drawn page at 390 px, each text in the glass bar has 4.5:1 or more over black and over white. With the keyboard focus, the bar is solid |
| U-8 | On the drawn page, each text on the tall mesh meets C-5 in the 4 themes, and a Link in a Card takes a press |
| U-9 | A link of the keyboard to a part puts the ring on its title and not on the part |
| U-10 | Code in a line has the computed font and size of its text |
| U-11 | The button is inside the block and covers no code, also after a failed copy |
| U-12 | The text of a short cell and the first line of a long cell in the same row start at the same height |
| U-12 | With `stickyHead`, the header row stays at the top of the window at 1000 px. A long cell is 144 px wide or more |
| U-14 | At 320 px, each of 7 bars has its number, and no number covers another one |
| N-2 | The PartMenu shows at 1265 px and not at 1266 px |
| N-2 | With `rightWideOnly`, the right slot does not show at 1265 px |
| N-6 | A failed copy shows its text |
| N-7 | A press, Enter and Space on the row open the note. Escape puts the focus on the row. The hidden text changes from closed to open. The axe check passes with a note open |

## Round 2: build order

1. Build the faults: U-5, U-6 and U-9.
2. Build U-2, U-3 and U-4 together. The width and the 1 line need each other.
3. Build U-11 and the closed part of U-12, after fix 3 of round 1.
4. Build U-10 after fix 4 of round 1, because it reads the code colour.
5. Build U-7, U-8, the numbers of U-14, N-3 and N-4. They wait for nothing. N-1 then needs only its page.
6. Build N-2 and N-6. Do N-2 after the Disclosure, if the library gets one.
7. Build U-1, U-13, U-15, N-7 and the other parts of U-12 and U-14. They wait for nothing.

## Round 2: what the site does better or worse than the specs

- The site moves the search element with a script. The spec does not, because Svelte and React own their elements.
- The site ignores a failed copy of an inline command. The InlineCommand shows it.
- The site opens a note with a press on the row, and with Enter and Space. A screen reader does not hear if the note is open. The spec adds a hidden text for it.
- The site has a least width of 216 px for a long cell. The spec has 144 px, a step of L-1.
- The site has 5 px from the edge of a block to the Copy button. The spec has 8 px.
- The site has muted text on its glass bar. That text can have 1.53:1. The spec gives it the text colour.
- The site sets its small text to 14 px. The library has 13 px (T-2), so the site removes that value.
- The muted text on the tall mesh of the site has 4.06:1 in dark mode and 4.42:1 in light mode. C-5 asks for 4.5:1. The site puts this text in the text colour or in a Card.

## Draft: the reference of an API

The site has not finished this part, so it is not in [the patterns](../patterns/README.md). It goes there with its page when the site has its last form.

- 1 Table lists the endpoints. The build reads them from the OpenAPI schema, so the page never differs from the code.
- 1 example shows a call and its true result, each in a [CopyButton](../../specs/CopyButton.md) with `language`.
- 1 Table lists the status codes, with what the caller does for each.
- `Compositions/Data/Examples/API reference` in Storybook shows these 3 parts together.

## Round 2: answers of the owner

No question is open. The owner answered the main questions and accepted the 27 smaller choices on 2026-12-28. [taste.md](taste.md) has the words, and each spec has its answers.

## Other work in this library

3 other pieces of work changed the same files. Each one is in `main`.

| Work | Shared parts |
|---|---|
| The parts of `missing-parts` | They change the [SearchDialog](../../specs/SearchDialog.md) and add 9 parts, such as the Disclosure, the Kbd and the Pager. `/` in the empty search field goes to the filters. `/` on the page opens the window. The 2 work together |
| `claude/top-bar-c7` | It changed the Frame, the AppNav and the Table |
| `parts-no-look-f11325` | It changed the Button and the FilterBar: `table` became optional, and `list` was new |

The rules for the content of a docs site are not in this file. They are for a guide, not for a component.
