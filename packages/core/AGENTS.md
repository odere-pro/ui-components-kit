# @odere-pro/core

Bottom line: the framework-free logic of the library. It sits above `css`. The framework packages build on it.

## Job

Give small pure functions that the Astro, Svelte and React versions of a component share.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/core run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/core run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/core run test` | Runs the tests with Vitest |
| `make test coverage` | Runs the tests with v8 coverage. Each measure must be 90 or more. The scope is in the section Coverage scope |

[docs/guides/test-a-component.md](../../docs/guides/test-a-component.md) tells which layer a test goes to, and how to prove it.

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `turbo.json` | The inputs of the test task, with `docs/design/agent-parts.md` and the 2 vocabulary files, so a change of a rule runs the tests again |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts`, `src/index.test.ts` | The public API, and the test that the removed exports stay out (L-5) |
| `src/entry-exports.test.ts` | Test of C-4: each behaviour and each name of `contracts/`, `contracts/components/`, `contracts/layouts/` and `contracts/agent/` is exported from the entry. The fixture files are not public: they join the contracts. C-16 checks that `src/test/vocabulary.ts` is not in `contracts/` |
| `vitest.config.ts` | The Vitest settings and the v8 coverage scope. The section Coverage scope lists what it counts |
| `src/test/vocabulary.ts` | The reader of `vocabulary.csv` (`readTerms`) and of `vocabulary-groups.csv` (`readGroups`), for the tests only. `toRecords` turns the rows of a CSV into records. It is under `src/test/`, which the build leaves out, so no `vocabulary.js` is in `dist` (C-16) |
| `src/test/repo-file.ts` | `repoFile` turns a path from the repo root into an absolute path. Tests only, under `src/test/` |
| `src/contracts/schema.ts` | The schema helpers (`string`, `number`, `boolean`, `oneOf`, `listOf`, `shape`, `mapOf`, `optional`), `defineContract`, the `Contract` type and `fits`, which lists each way a fixture does not fit its props |
| `src/contracts/schema.test.ts` | Test of the schema helpers, `defineContract` and `fits` |
| `src/contracts/coverage.ts` | `missingFixtures` lists each variant and state of a contract that has no fixture |
| `src/contracts/ids.ts` | `partId(component, part, key?)` gives a different id to each part on a page, such as the caption of a Table or a Figure, the bar of a ProgressBar and the heading of a TaskCard. Astro calls it with no key: a module counter makes the id, so 2 renders in one process never share an id. The id of a page can change when the build renders more pages before it. Svelte and React give the key of `$props.id()` or `useId`, so the server and the client write the same id |
| `src/contracts/attributes.ts` | `rootAttributes(own, page)` gives the attributes of a root: the attributes of the component and the other attributes of the page. `specs/README.md` gives the order of precedence |
| `src/contracts/index.ts` | Exports each contract and builds the collections: `components` (`contracts/` and `contracts/components/`: 15 plain components, 4 charts, the Callout, the Markdown, the Field, the Checkbox and the ChatBubble), `layouts` (`contracts/layouts/`) and `agentParts` (`contracts/agent/`) |
| `src/contracts/<Name>.types.ts` | The props of one of the 15 components that are not charts, as a schema and its inferred type. `DataTable.types.ts` also holds `dataTableProblems` and `dataTableRows`, which use `csvProblems`, `parseCsv` and `filterValues`. |
| `src/contracts/<Name>.fixtures.ts` | The default fixture and the fixtures of each variant and state of that component. Each set fits its props type with `satisfies` |
| `src/contracts/plain-components.ts` | Joins the props and the fixtures of the 15 into one contract each. `iconLabels` names the label props of a component with an icon alone (M-1) |
| `src/contracts/contracts.test.ts` | Test of C-2a: the count of 15, the fixtures (it calls `checkFixtures`), the vocabulary and the labels of M-1 |
| `src/contracts/components/<Name>.ts` | The contract of one chart (`BarChart`, `BulletChart`, `Legend`, `StatTiles`), of the `Callout`, the `Markdown`, the `Field`, the `Checkbox` or the `ChatBubble`. Props and fixtures in one file. `StatTiles.ts` also holds `statTilesProblems`, and `BarChart.ts` holds `barChartProblems`: a BarChart has one marked bar, from `marked` or from `measured` |
| `src/contracts/charts.test.ts` | Test of C-2b: the count of 4, the fixtures and the vocabulary of the charts |
| `src/contracts/layouts/<Name>.ts` | The contract of one layout: `DocLayout`, `Frame`, `Part` or `Section`. Props and fixtures in one file. `sectionProblems`, `partProblems`, `frameProblems` and `docLayoutProblems` give the problems of the props: an empty text, a bad `id`, and a heading level out of `sectionLevels` (2, 3) or `partLevels` (1, 2) |
| `src/contracts/layouts/layouts.test.ts` | Test of C-2c: the count of 4, the fixtures and the vocabulary of the layouts. W23-1, W23-2 and W23-4: the heading levels and the names of the problems functions |
| `src/contracts/agent/<Name>.ts` | The contract of one of the 9 agent parts of A-1, or of the `ToolCallCard` that a `ProgressLog` row opens. Props and fixtures in one file. `states.ts` holds the 4 states of A-2 and their labels. `InlineDiff.ts` also exports `inlineDiffEvents` (the 4 event names) and `inlineDiffProblems` (the props that it cannot show). `ToolCallCard.ts` also gives `toolCallCardProblems`. `WorkSummary.ts` also gives `workSummaryItems` (the run time, then the 3 counts, each in place of `{count}`) and `workSummaryProblems`. `ProgressLog` gives each row its state words (`stateLabels`) and the labels of its call (`callLabels`). `progressLogProblems` checks them. `TaskCard.ts` also gives `taskCardFiles`, the text of the number of files |
| `src/contracts/agent/InlineDiff.test.ts` | Test of the InlineDiff contract: the texts of Undo, the decision words and the status messages, the event names and `inlineDiffProblems` |
| `src/contracts/problems.ts` | The checks that the problem functions share, so each one gives the same text for the same fault. `emptyText` names each text prop that is empty or white space. `numberProblems` names a number of a chart that is negative or not finite. `countProblems` names a count that is not a whole number of 0 or more. `elementIdProblems` names an id with white space or `#`, or an empty id. `linkListProblems` checks the list of a Toc or a PartNav. The parameter `path` goes before the key, for example `texts.` |
| `src/contracts/agent/agent.test.ts` | Test of C-3: the count of 9, the 4 states and their words in the vocabulary, the agent name prop `agent` as a term of the vocabulary, the fixtures and the vocabulary (it calls `checkFixtures` and `checkVocabulary`) |
| `src/test/contract-checks.ts` | The shared fixture check (`checkFixtures`) and vocabulary check (`checkVocabulary`). The tests of the components, the charts, the layouts and the agent parts call both. `checkVocabulary` finds each contract name in the terms of its group. It also fails on a prop name that is a "Do not use" word of a group that `vocabulary-groups.csv` checks as `name`. The agent parts are terms of the group `component`. `contracts.test.ts` keeps the component terms equal to the 19 components and the 10 agent parts: the 9 of A-1 and `ToolCallCard` |

## Behaviours

Each DOM behaviour returns a cleanup function. Most take a root element. `copy.bindCopy` takes a copy root and a writer, and `bindProgress` returns a painter. `charts` holds only pure functions. The entry exports each one as a namespace. Each file has a test next to it, and `src/behaviours/cleanup.test.ts` tests each cleanup function. `src/behaviours/roots.test.ts` tests 2 roots on 1 page, a second bind and the markup after the cleanup.

- The function for 1 root, for example `bindInlineDiff`, holds the guard against a second bind (`data-ui-bound`). A second bind returns an empty cleanup. A root without its control is not bound.
- The function for a page, for example `bindInlineDiffs`, calls the function for 1 root on each root under its scope. The scope can be the root itself.
- The cleanup hides each control that the bind showed, drops a message that waits, and does nothing when it runs again.

| File | Export | Role |
|---|---|---|
| `src/behaviours/charts.ts` | `charts` | The chart behaviour |
| `src/behaviours/copy.ts` | `copy` | Copy to the clipboard |
| `src/behaviours/csv-table.ts` | `csvTable` | Reads the CSV text of a DataTable. `parseCsv` throws a `RangeError` with counts only for text over `MAX_CSV_CHARS`, rows over `MAX_CSV_ROWS` or cells over `MAX_CSV_CELLS`. The limits are public only as `csvTable.MAX_CSV_ROWS`, `csvTable.MAX_CSV_CELLS` and `csvTable.MAX_CSV_CHARS`. Blank lines are skipped. `csvProblems` gives the problems of a CSV text for the build of a DataTable: an empty text, a limit, a quote with no end or a row with another count of cells than the header row. It names the line of the text and never a cell. |
| `src/behaviours/diff-decisions.ts` | `diffDecisions` | Accept, Reject, Undo and "Accept all" of an `InlineDiff`. `bindInlineDiff(root)` binds one root `[data-ui-inline-diff]`; `bindInlineDiffs(scope)` binds each root. Each button `button[data-value]` sends a cancelable `CustomEvent` that bubbles: `accept`, `reject`, `undo` with `{ id }`, or `acceptAll`. If no listener cancels it, the hunk `[data-ui-hunk]` gets its new `data-decision`. Then `[data-ui-pending]` hides, `[data-ui-decided]` (Undo) shows for each decided hunk, and `[data-ui-word]` shows the word. The focus moves to Undo, else to Accept of the next waiting hunk, else to the hunk. `[data-ui-status]` is cleared, then gets the message on the next frame. A held Enter or Space does not repeat. The root gives the words in `data-accepted`, `data-rejected`, `data-all-accepted` and `data-undone`. Each `[data-ui-actions]` row is `hidden` until the behaviour binds (JS-1). A `MutationObserver` shows the row of a hunk that the page adds later and sets the seal button and the count again. `countText` puts the 2 numbers in the text `data-count` of the root. The behaviour adds `data-reviewed-before` to both, writes the text in `[data-ui-count]` and reads it after the word of each decision |
| `src/behaviours/preview-decisions.ts` | `previewDecisions` | Apply and Discard of a `ChangePreview`. `bindChangePreview(root)` binds one root `[data-ui-change-preview]`; `bindChangePreviews(scope)` binds each root. Each button `button[data-value]` sends a cancelable `CustomEvent` that bubbles: `apply` or `discard`. If no listener cancels it, the root gets `data-decision` (`accepted` or `rejected`), the row `[data-ui-actions]` hides, `[data-ui-word]` shows the word, the focus moves to the `h3`, and `[data-ui-status]` gets the word on the next frame. The root gives the words in `data-ui-accepted` and `data-ui-rejected`. The row `[data-ui-actions]` is `hidden` until the behaviour binds, and stays hidden when the root has a decision (JS-1). A held Enter or Space does not repeat |
| `src/behaviours/review-flow.ts` | `reviewFlow` | The file buttons and the commit button of a `ReviewPanel`. `bindReviewPanel(root)` binds one root `[data-ui-review-panel]`; `bindReviewPanels(scope)` binds each root. A file button `:scope > ul > li > button[data-value]` sends the cancelable event `showFile` with `{ file }`. If no listener cancels it, `aria-current="true"` moves to that button. The page then puts the changes of the file in the slot. The commit button `button[data-value="commit"]` of the row `[data-ui-actions]` sends the cancelable event `commit`. If no listener cancels it, `closeReviewPanel(root)` runs: the root gets `data-closed`, the file buttons, `[data-ui-changes]` and `[data-ui-actions]` hide, the file texts `[data-ui-file-text]` show, `[data-ui-status]` gets the text of `data-ui-closed-label`, and the focus moves to the `h3`. A page that cancels `commit` calls `closeReviewPanel(root)` after its commit. Until the behaviour binds, the file buttons and `[data-ui-actions]` are `hidden` and the file texts show (JS-1). A held Enter or Space does not repeat |
| `src/behaviours/filters.ts` | `filters` | The filter behaviour of the FilterBar. `bindFilterBars(page)` calls `bindFilterBar` on each `[data-ui-filter-bar]` root. `bindFilterBar` binds a root once: it finds the table by the id in `data-table`, reads each `tbody tr` again at each press, shows a row when its `data-values` hold the value of the pressed chip, writes the count in the `[role="status"]` part, with the text of the `caption` of the table in place of `{caption}` (else its `aria-label`, else its `id`, read at each press), then removes `hidden` from the root. So the live region is filled before a screen reader can read it. With no table, it changes nothing and returns an empty cleanup. The cleanup hides the root, shows each row, presses the first chip again and clears the count. `filterValues` splits the cells of a row on spaces and joins the parts with one space: the `data-values` of a DataTable row. |
| `src/behaviours/frame.ts` | none | `nextFrame`, the next animation frame, or a timeout of 0 ms with no frames. `shared/status.ts` uses it |
| `src/behaviours/shared/` | none | The helpers of the behaviours. `bind.ts` gives `bindOnce` (the guard), `rootsOf` and `bindEach` (each root of a scope). `held-key.ts` gives `stopHeldKey`, which stops the repeat of a held Enter or Space. `status.ts` gives `say`, which clears a status region and writes the message on the next frame, and `dropMessage`, which drops a message that waits. The entry does not export them |
| `src/behaviours/mode.ts` | `mode` | The colour mode switch. `bindModeSwitch(root, env)` binds one root `[data-ui-mode]`; `bindModeSwitches(scope, env)` binds each root. Each switch watches `data-mode` on the page root with a `MutationObserver`, so each switch shows the same mode. That also holds for a switch of another call or of another copy of core. The local storage key is `MODE_KEY`. A repeated key does not switch the mode again. `mode.fixtures.ts` holds the fakes of its 3 test files |
| `src/behaviours/progress.ts` | `progress` | The progress behaviour. `clampValue` keeps a value between 0 and `max` and refuses a bad `max` or a `NaN` value. `fillTemplate` puts the percent in place of the first `{percent}`. The painter also sets `aria-valuetext` |
| `src/behaviours/scrollspy.ts` | `scrollspy` | Scroll spy for the Toc, the PartNav and the `detailTemplate` of a ProgressBar. `bindPageScrollspy(win)` binds a page once: a later call returns an empty cleanup, and only the cleanup of the first call unbinds the page. At each update the behaviour reads the page again: the Parts and the Markdown texts with a part (`main :is(.ui-part, .ui-markdown)[data-part]`, so the `data-part` of a chart or of StatTiles does not count), their sections (`:scope > [data-section]`), the rows with `data-part-link` and the lists with `data-toc`. It writes `aria-current="location"` on the `a` of the part and the section in view, and only while the line at 30 % of the window height is between the top and the bottom of the part. On a row that is not an `a`, it marks the `a` inside. It shows the Toc of the nearest part and hides each other Toc, but not a Toc that holds the focus. A `focusout` runs the update again. Below the top of the page, it writes the id in view into the address with `history.replaceState`, and passes the current `history.state`, because the router of the page keeps its state there. At the top, it clears an address that it wrote |
| `src/behaviours/summary.ts` | `summary` | `bindSummaries` binds each `button[data-ui-summary]`: the root of a WorkSummary. A held Enter or Space does not send the event again. A click sends the bubbling `CustomEvent` `summaryToggle` with `{ open }`, the opposite of `aria-expanded`. It never changes `aria-expanded`: the page owns `open`. A page that adds a WorkSummary later calls `bindSummaries` on it |
| `src/behaviours/task-review.ts` | `taskReview` | The review button of a `TaskCard`. `bindTaskCard(root)` shows the button `:scope > button[data-value="review"]` and sends the bubbling event `review` from the root on a click. A held Enter or Space does nothing. The cleanup hides the button again. `bindTaskCards(scope)` binds each `[data-ui-task-card]` |
| `src/behaviours/index.ts` | | Exports the 12 behaviours |

## Coverage scope

`vitest.config.ts` counts `src/**/*.ts`. It leaves out only `src/**/*.test.ts`, `src/**/index.ts` and `src/test/**`. `make test coverage` fails when a measure is under 90. The report is text only. An HTML report would write CSS files under `coverage/` that `pnpm run lint` reads.

## Use in a framework

Astro, SvelteKit and React import the same names, for example `import { mode, components, layouts, agentParts } from '@odere-pro/core';`.

## Rules

- No runtime dependency outside the workspace.
- No framework code here.
- Layer order: tokens, css, core, then the libraries. A package imports only from its own layer or below.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
