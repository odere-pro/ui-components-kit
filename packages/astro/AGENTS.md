# @odere-pro/astro

Bottom line: the Astro library of the design library. It sits on the top layer and may import `tokens`, `css`, `core`, `icons` and `markdown`. Each component is an `.astro` file that the package ships as source. Storybook 11 is its workbench.

## Job

Give the Astro components. A page imports `@odere-pro/css/theme.css` once, then each component from `@odere-pro/astro/<Name>.astro`. The Frame and the DocLayout import the theme, so a page that uses one needs no theme import. Each component imports its own style from `@odere-pro/css`.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/astro run build` | Builds `dist` (the package entry) with `tsc` from `tsconfig.build.json`, then writes `dist/facts` with `facts/build.ts` |
| `pnpm --filter @odere-pro/astro run typecheck` | Checks the types of `src`, `.storybook`, `visual`, `measure` and `vitest.config.ts`: `tsc` for the TypeScript files, `astro check` for the `.astro` files |
| `pnpm --filter @odere-pro/astro run lint` | Runs ESLint on `src`, `.storybook`, `visual` and `measure`, also on the `.astro` files |
| `pnpm --filter @odere-pro/astro run test` | Runs the render tests, then the story tests in Chromium in the light and the dark mode with the axe check |
| `make test measure` | Measures each story of the static Storybook in Chromium. [measure/AGENTS.md](measure/AGENTS.md) tells how |
| `make test visual` | Compares each story with its baseline image in a Linux container |
| `make test visual-update` | Writes the baseline images in the same container |
| `pnpm --filter @odere-pro/astro run storybook` | Starts Storybook on port 6006 |
| `pnpm --filter @odere-pro/astro run build-storybook` | Builds the static Storybook in `storybook-static` |

The story tests need Chromium: `pnpm --filter @odere-pro/astro exec playwright install chromium`.

## Tests

- Vitest runs 3 projects. `unit` (Node) renders each component with the Astro container API (`astro/container`), through the Vite config of `getViteConfig`. `stories-light` and `stories-dark` (Chromium) run each story, its `play` checks and axe.
- [docs/guides/test-a-component.md](../../docs/guides/test-a-component.md) tells which layer a test goes to, and how to prove it.
- `.storybook/preview.ts` loads `@odere-pro/css/theme.css`, sets `a11y.test` to `error` and starts in the dark mode (S-4).
- All stories share 1 page in Storybook. A `play` can set a width or a mode on the story root. `canvas.ts` keeps the attributes that the root had before the first story, and `beforeEach` of `preview.ts` puts them back after each story and scrolls to the top. It keeps them 1 time only: the renderer sets a `min-height` between 2 stories, and a copy for each story would keep that height.
- `afterEach` of `preview.ts` scrolls back to the start edge. The focus in a `play` can scroll a wide story to the side, and its left column is then out of view. `scrollAtOnce` turns the smooth scroll off during a `play`, because Chromium adds 1 step to a smooth scroll that stops.
- `paintFrame` gives the frame around the story the page colour. The mode does not set `color-scheme`, so without it the strip of the scrollbar is white in the dark mode.
- `parameters.a11y.options` turns on the axe rule `target-size` (24 px), which axe has off.
- A story of a full page (the guide, the Frame, the DocLayout, a Part in a Frame) has `layout: 'fullscreen'`. Without it, Storybook adds 16 px around the page and the page scrolls sideways.
- The image and the canvas show the state after `play`. The story with the name of a fixture ends in that state. A `play` that changes the look goes in its own story, such as `Copied` or `Commit`.
- The toolbar has 2 switches: the mode (light, dark) and the theme (default, classic). For classic, the global `uiTheme` adds `@odere-pro/tokens/classic.css` as a style outside any layer, as an app does (C-9). A story can set `globals: { uiTheme: 'classic' }`: the Button story `Classic` does.
- The visual regression test is in `visual/`: a new story needs a baseline image. [visual/AGENTS.md](visual/AGENTS.md) tells how to make it.
- `A11Y_MODE=light` or `dark` runs 1 mode. `A11Y_FAULT=1` adds a button with no name, `A11Y_FAULT=dark` adds low contrast in the dark mode only. Each must fail.
- The story checks that use no Astro code are in the private package `@odere-pro/test-kit`: see [`test-kit/AGENTS.md`](../../test-kit/AGENTS.md). A story imports them by file, such as `@odere-pro/test-kit/colour.ts`.
- `motion.ts` of the test kit reads a rule inside a media block (`mediaRuleOf`) and the play time of the animations of an element (`playSeconds`). The agent parts use it for reduced motion and the limit of 5 s (WCAG 2.2.2).
- `nav-page.ts` of the test kit builds a page of parts and sections for the Toc, the PartNav and the ProgressBar stories, scrolls it, removes it and reads the `current` Links, the current line, the hover line and the focus ring.
- A story project is ready only after a warm-up render: see [The render server warm-up](#the-render-server-warm-up).
- `src/test/baseline.ts` gives the baseline of the first line of a text, to check that 2 texts sit on 1 line.
- `computed.ts` of the test kit reads a token and a computed style in a story. `src/test/StoryIcon.astro` puts an icon in a slot: the slot sanitiser of Storybook drops a plain SVG string.
- `colour.ts` of the test kit reads a token colour in the mode of an element, puts a colour with alpha on its ground, and computes its contrast. `printOn` sets the print mode on a story, because the story modes are light and dark. A chart story uses it to check each mark (3:1) and each text (4.5:1).
- `src/test/AppNavFramed.astro` puts an AppNav in the left slot of a Frame, with or without a control in its slot `end`. A story outside a Frame shows only the look of the side column.
- `src/test/StoryText.astro` puts paragraphs in the slot of a layout. `layout.ts` of the test kit gives the story text, the gap between 2 boxes and the reflow check at a width. `src/test/SectionPair.astro` renders 2 Sections, with a prefix for their ids and a level. `src/test/PartPair.astro` renders 2 Parts for the cases of the Part spec. `src/test/FramedPart.astro` puts a Part in a Frame, `src/test/StatTilesFramed.astro` puts StatTiles in a Frame, and `src/test/DocParts.astro` gives a Part of level 2 with 2 Sections of level 3, and `src/test/DocWithParts.astro` puts it in a DocLayout for the render test. `src/test/StoryList.astro` puts a list in a side slot of the Frame, and `src/test/StoryBar.astro` puts 2 texts in its top bar. `src/test/StoryBarList.astro` puts a button with an open list in the top bar. `src/test/AppScreen.astro` puts a PageTitle in the slot `header` of a Frame. `src/test/FramedLeads.astro` puts Leads in a Frame. `src/test/StatTilesCounts.astro` renders one StatTiles for each count of tiles, so 1 image shows the rows of each count.
- The script of a component also runs in a story, at a time that the story does not control. `stopComponentScripts()` of `src/test/component-scripts.ts` stops its bind. The CopyButton and the ModeSwitch stories call it first, then bind with a fake writer or a fake mode root. So the result does not depend on who binds first.
- A story of a Dialog, a Menu, a Popover, a MultiSelect, an Autocomplete, a SearchDialog, a Tooltip or a Toast ends with the part open, so the baseline shows it. It gives the canvas a height, because the baseline is an image of the `body`. `src/test/DialogWithField.astro` puts 2 fields in a Dialog, and `src/test/MenuPlaces.astro` puts a Menu at 3 edges of the page. `src/test/PopoverPlaces.astro` and `src/test/TooltipPlaces.astro` do the same for their part, and `src/test/PopoverForm.astro` is a short form for a panel.
- Astro writes `multiple="false"` for `multiple={false}`, and the browser reads that as on. The FileField gives `undefined`.
- `src/test/choice-group.ts` holds the checks that the OptionGroup and the CheckboxGroup share. `src/test/GroupButtons.astro` puts Buttons in the slot of a ButtonGroup. Each fixture of an Option or an OptionGroup has its own `name`, because the browser joins the radio buttons of 1 name on a page.
- A story proves the behaviour, not the `<script>`. `fixtures/astro-app/` proves the script, and the real print, forced colours and reduced motion settings.
- A play check waits for a cause: 1 frame (`nextFrame`) or the end of a transition (`settled`), never for a time.
- A play check of a layout sets the width of the story root (`canvasElement`). The Frame is a size container, so its columns follow that width and not the 414 px viewport of the test browser.
- A play check can follow a link to `#id`. Storybook sets `<base target="_parent">`, so such a link would open the story in place of the Storybook window, and in a test the browser connection would close. `keepPlaceLinksInStory` in `.storybook/links.ts` gives a link to `#id` the frame of the story, and `preview.ts` calls it 1 time for all stories. Each other link still opens in the full window. A story must not repair this again.
- A case of a spec that is not a core fixture, such as `empty` or `narrow`, is a story after the fixture stories. If the case needs other markup, such as 2 Sections, its story goes in `<Name>Cases.stories.ts`, with a helper of `src/test/` as its component. A second helper gets its own file, such as `PartFramed.stories.ts` for a Part in a Frame.

## The groups of the sidebar

The rule is in [the design standard](../../docs/standard/design-standard.md#components-and-compositions): a component renders no other visible part of the library, and a composition renders 1 or more.

| Group | Title of a story | What it holds |
|---|---|---|
| Guide | `Guide/<Page>` | The pages of the guide |
| Components | `Components/<Subgroup>/<Name>` | The components. Form controls are in the subgroup `Forms`, a part that opens on top of the page is in `Overlays`, and the AgentAura is alone in `AI overlay`, because the owner looks for it by that name |
| Compositions | `Compositions/<Subgroup>/<Name>` | The compositions, and each example that joins parts and has no component of its own |
| Layouts | `Layouts/<Name>` | The Frame, the DocLayout, the Part and the Section |

- `src/components/story-groups.test.ts` reads the imports of each `<Name>.astro`, and of the files of `src/diff/`, `src/list/` and `src/markdown/` that it uses. It fails when the title puts a part in the wrong group, and the error gives the correct title. `make check` runs it.
- If a component gets its first visible part, it is now a composition. Change the title of each of its story files.
- `storySorts` in `.storybook/main.ts` gives the order of the groups and the subgroups. All other names sort by name, so `Guide/01 Principles` comes before `Guide/02 Layout`. The list of the subgroups is `.storybook/groups.ts`, and `story-groups.test.ts` refuses a subgroup that is not in it. Storybook 11 does not read `storySort` in `preview.ts`.
- Some parts have an other name in brackets, such as `Dialog (modal)`, because users look for that word in the sidebar. `otherNames` of `.storybook/groups.ts` is the one list. A part with more than 1 other name, such as the Field, has 1 story file and 1 title for each name. The test refuses a title of such a part without the name, a name that is not in the list, and a story file with no fixed `id`.
- The `id` of a story file is its address and the start of its image names. It does not follow the title. When a part moves to another group, keep the `id`. The first parts have the prefix `components-`, `layouts-` or `agent-parts-`. Give a new part or an example `components-<name>`.
- A story file can add a last level to the title, such as `/Cases` or `/In a Frame`. Its `id` has the same end, such as `components-card-cases`.

## The render server warm-up

The story projects wait for a warm-up render, so that the first story of a file gets its render in less than 5000 ms.

- The browser asks the Astro render server of `@storybook-astro/framework` for each story. The browser waits 5000 ms for the answer. The renderer sets this limit, and a story cannot change it.
- The render server compiles a component at its first render. Without the warm-up, under the load of 3 runs at a time, the first renders took 8.7 s to 9.8 s. Then the first story of a file failed with "Unable to reach Astro rendering server", and a rerun passed.
- `src/test/RenderServerWarmUp.astro` imports each component, each file of the guide and each file of `src/markdown/` with `import.meta.glob`. One render of it compiles each of these files, its style and `@odere-pro/core`. `src/test/warm-up-files.test.ts` fails when an Astro file is not in it (RS-2). Without the guide files, the first render of the full guide in 1 page held the server for more than 5000 ms, and 4 stories failed.
- The plugin `render-server-ready:listen` keeps the render listener of the framework. The plugin `render-server-ready:wait` sends the warm-up render to it and holds the Vitest server until the answer comes. The framework starts one render server for each story project, so each story project does its own warm-up.
- Put `renderServerReady(...)` after `storybookTest(...)` in `plugins`. If no render listener is on the server, or if the warm-up render fails, the run stops with an error. The plugin finds a failed render by the text `Error rendering Astro component`, which the render server of the framework writes. After an update of `@storybook-astro/framework`, make sure that this text is the same.
- Do not make the time limit longer and do not retry a story. A slow first story is a render server that is not warm.
- `src/components/FilterBar/FilterBar.stories.ts` binds the filter bar in `play` (JS-1). Its stories do not wait for the script of the component, because that script loads late under load.

## Files

| Path | Role |
|---|---|
| `package.json` | Exports `.` (the package entry) and `./*.astro` (`src/components/*/*.astro`). `files` ships the `.astro` files of the components, `src/diff/`, `src/form/`, `src/list/`, `src/markdown/` and `src/page-binds.ts` |
| `src/icon-named.ts` | `iconNamed`: the icon of `@odere-pro/icons` for a name of the vocabulary, such as `share_ios`, at 16 px or 20 px. `missingIcons` names each entry with no such icon. The Menu and the AppNav use them. A helper file of a component must be in `files` of `package.json`, or an app cannot build |
| `src/page-binds.ts`, `src/page-binds.test.ts` | `bindOnPages`: binds a behaviour on each page. See [Pages with the ClientRouter](#pages-with-the-clientrouter) |
| `src/form/FormControl.astro`, `src/form/FormMessage.astro` | The root, the label, the box, the message and the help text of the Field, the TextArea, the FileField, the Slider, the Select, the MultiSelect and the Autocomplete. With an `invalidLabel` and no `message`, `FormMessage` is empty and `hidden`, so a script can fill it. `src/test/FormMessages.astro` holds the 8 parts that show a message, for the test and the story that compare the script with the server. The slot `value` is the text next to the label of the Slider. They are not components of the library |
| `src/markdown/Blocks.astro`, `src/markdown/Inlines.astro`, `src/markdown/Diff.astro` | Draw the tree of `@odere-pro/markdown` for the Markdown component. Each calls itself for the nodes inside a node. They are not components of the library, so they are not in `src/components/`. Keep a tag and its content on 1 line where white space would show |
| `src/diff/DiffCode.astro` | The code of a diff line of the ChangePreview and the InlineDiff, with a swatch before each colour value (A-6). It is not a component of the library. The colour goes to the attribute `fill`, never to `style` |
| `src/list/TaskMark.astro` | The box of a task with its hidden word, for the List and for the Markdown component. It is not a component of the library. `list.css` holds its look |
| `src/test/ListWithSlot.astro` | A List with items in its slot, and a List in Small text, for `ListCases.stories.ts` |
| `src/markdown/draw.ts` | The type of the prop `components`, the name of a table, the check of `text` and `tree`, and the ids of 2 texts on 1 page (`readOnPage` keeps them for each request) |
| `src/test/MarkdownAsPage.astro`, `src/test/MarkdownTwice.astro` | The pages of the stories `Compositions/Markdown/Markdown/In a page` and `Two texts`. `MarkdownAsPage` draws the same page by hand or from Markdown, and 1 play test checks the 2 |
| `src/components/Markdown/mapping.test.ts` | Compares the 2 mapping tables of `specs/Markdown.md` with the specs, the code and the stories of `src/compositions/markdown-mapping/`. It fails when a node type of `packages/markdown/src/types.ts` has no page. `mapping.ts` holds the pages in the order of their Markdown names, and the stories keep that order |
| `src/test/MarkdownFile.astro`, `src/test/markdown/` | The stories `Compositions/Markdown/Examples/Files`: 3 sample files, the table of what the parser found (`found.ts`) and the page. The link check reads the samples too |
| `src/test/swatches.ts` | The story checks of the swatch: its size, its edge, the line height, the copied text and the wrap |
| `src/test/AuraControl.astro`, `src/test/AuraControlPart.astro`, `src/test/aura-control.ts`, `src/test/aura-controls.ts` | The page of the aura stories: 1 control, with 3 buttons for the agent, the focus and the disabled state. `aura-controls.ts` lists the controls |
| `src/test/form-control.ts` | The story checks of the 4 controls of a form: the look, the focus ring, the invalid and the disabled state, and the chevron |
| `src/test/render.ts` | `idOf`, the id of a part in the HTML, and `expectStories`, the check that each fixture has a story |
| `src/test/component-scripts.ts` | Stops the binds of the component scripts in a story |
| `src/test/live-screens.ts` | `holdLiveScreens` keeps the live screens of the guide empty in a test, so its image is stable |
| `turbo.json` | The inputs outside the package that the facts read. A change of one runs the build and the tests again |
| `tsconfig.json` | The type check of each source file. No output |
| `tsconfig.build.json` | The build of `src/index.ts` to `dist` |
| `vitest.config.ts` | The 3 test projects. Each story project adds the render server warm-up |
| `src/test/renderServerReady.ts`, `src/test/RenderServerWarmUp.astro` | The render server warm-up and the component that imports each component |
| `.storybook/` | `main.ts` (stories, the order of the sidebar, add-ons, the Astro framework; telemetry is off), `preview.ts`, `groups.ts` (the groups, the subgroups and the other names of parts), `canvas.ts`, `links.ts` (a link to `#id` stays in the story), `problem-note.ts` (a required prop with no value shows a calm note in place of the red box, in the workshop only), `modes.ts`, `themes.ts` and `storybook.lock` (Storybook writes it) |
| `facts/` | The generator of the facts for agents. [facts/AGENTS.md](facts/AGENTS.md) tells how |
| `examples/<Name>.astro`, `examples/patterns/` | 1 example for each component and 1 page for each file of `docs/patterns/`. The facts show them, a render test draws them, and the fixture app opens each one in a browser |
| `measure/` | The measures of each story of the static Storybook |
| `visual/` | The visual regression test and its baseline images |
| `src/guide/` | The 11 pages of the guide, made from the components of the package. The package does not ship it. [src/guide/AGENTS.md](src/guide/AGENTS.md) tells how |
| `src/guide/kit/` | The parts of the guide pages, such as the copyable colour and the inspect layer. The package does not ship it. [src/guide/kit/AGENTS.md](src/guide/kit/AGENTS.md) tells how |
| `src/compositions/` | The example compositions: 1 folder for each screen that joins parts, and `shared/`. The titles are `Compositions/<Subgroup>/Examples/<Name>`. The `id` of a story file is `components-<name>`, such as `components-reading-progress`. The package does not ship it. [src/compositions/AGENTS.md](src/compositions/AGENTS.md) tells how |
| `src/index.ts`, `src/index.test.ts` | The package entry and its test. It gives `rootAttributes` of core, for a page that writes its own component. The fixture check needs 1 export in each entry. A page imports each component from its own path |
| `src/components/root-attributes.test.ts` | Renders each fixture of each component with the attributes of a page. It finds the components by their files, so a new one cannot miss it |
| `src/components/anatomy.test.ts` | Renders each component whose spec has a `data-part` column in its anatomy table. Each name of the column must be in the HTML, and `root` must be on the root element |
| `src/components/same-build.test.ts` | Renders each component 2 times, and compares the HTML. Each id must have the form of `partId`, so a random id fails |
| `src/components/optional-props.test.ts`, `src/test/optional-props.ts` | Reads each prop from the contracts, also in a list or a shape. A required prop with no value or an empty value must stop the build with the name of the part. When the contract declares it with `mayBeEmpty`, the part must draw. An empty value must give the markup of no value, and each optional prop alone must draw the part. A new part is covered with no work. `REFUSED` holds the 1 exception with its reason |
| `src/test/made-ids.ts` | `withPlaces` puts the place of an id in the HTML in place of the made id, so a test can compare 2 renders |
| `src/components/story-groups.test.ts`, `src/test/story-groups.ts` | The check that the title of each story puts its part in the correct group. See [The groups of the sidebar](#the-groups-of-the-sidebar) |
| `src/env.d.ts` | The types of Astro files for `tsc` |
| `src/components/<Name>/` | One component or one layout (Section, Part, Frame, DocLayout): `<Name>.astro`, `<Name>.stories.ts`, `<Name>.test.ts`. A page imports a layout as `@odere-pro/astro/<Name>.astro`, as a component |
| `TODO.md` | The open items of the package |
| `src/a11y-fault/` | The fault stories that prove the axe check fails |

## The component pattern

Each batch copies this pattern. Button is the reference: `src/components/Button/`.

1. Read the spec and the contract `<name>` in `@odere-pro/core`. Write the style first: see `packages/css/AGENTS.md`.
2. Write `<Name>.test.ts` first and see it fail. It renders each fixture of `<name>.fixtures` with the container API and checks the markup: the native element, each ARIA attribute, each data attribute, no `style` and no inline handler.
3. Write `<Name>.astro`. `type Props` is the props type of core and the `HTMLAttributes` of the root element. Take each prop from `givenProps(<name>.props, Astro.props)` of core and put the rest in `attributes`: it drops each optional prop with an empty value. Give the attributes of the root to `rootAttributes` of core, and write `{...root}` on the root ([the rule](../../specs/README.md#attributes-of-the-root)). An id comes from `partId`, never from a random value. The frontmatter imports `@odere-pro/css/components/<name>.css`, after the style of each component that it reuses, such as `button.css`. If core gives a problems function, such as `buttonProblems`, throw its problems.
4. Write `<Name>.stories.ts`: one story for each fixture, with the fixture as its `args`. The export name is the fixture name in PascalCase. A unit test checks the match. The `title` and the `id` follow [The groups of the sidebar](#the-groups-of-the-sidebar). Each story has a `play` check of the computed size, colour or state.
5. A slot is the default slot. An icon in a slot is an SVG of `@odere-pro/icons` with `aria-hidden="true"`, so the label stays the name (M-1). A story fills the slot with `{ component: StoryIcon, props: { svg } }`.
6. A fixed icon of a part with no slot, such as the bot icon of AgentLabel, comes from `@odere-pro/icons` in the component, with `set:html`. `block-size: 1lh` in the style keeps it on the first line of a text that wraps.
7. A part that sends an event, such as WorkSummary, has one `<script>`. It gives the core behaviour on `document` to `bindOnPages`. The story calls the behaviour too when the script did not bind (`data-ui-bound`).
8. A component with a behaviour renders its part with `hidden` and a `<script>` that binds the core behaviour with `bindOnPages`. The behaviour removes `hidden` and binds each root once, so a story can stop the script and bind with a fake writer or a fake mode root. Add a check of the script to `fixtures/astro-app/test/scripts.mjs`.
9. A story that needs other markup, such as the table of a FilterBar, uses a frame component in `src/test/`, for example `FilterBarTable.astro`. The package does not ship `src/test/`.
10. Exception: the Toc and the PartNav render no `hidden`. Their `<script>` gives `scrollspy.bindPageScrollspy(window)` to `bindOnPages`, which binds the page once, also with many Tocs on it. The ProgressBar does the same, but only when the page has a bar with a `detailTemplate`. Without the script, each Link still works.
11. Exception: the Dialog renders no `hidden`, because a closed `dialog` does not show. Its script shows the controls that open it. The Toast has only its 2 buttons with `hidden`: the region with `role="status"` must be on the page from the start.
12. Exception: the MultiSelect and the Autocomplete render no `hidden`. The button of the MultiSelect opens its panel with `popovertarget` until the script binds, and the Autocomplete is an `input` with a native `datalist`.
13. Add the export to the fixture app only if it is part of the contract of the package.

A page with a ModeSwitch puts `<script is:inline set:html={mode.prePaint} />` in its `head`, so the stored mode is set before the first paint.

## Pages with the ClientRouter

Each component works on a page with the Astro `ClientRouter`, after a page change and after Back. A page needs no code for it. A page with no `ClientRouter` works as before.

- Astro runs a module script 1 time for each document. A page change keeps the document, so a script that binds only at its start does not see the new page.
- `bindOnPages(bind)` in `src/page-binds.ts` binds at the start. It stops the bind at `astro:before-swap` and binds again at `astro:page-load`. The first load sends `astro:page-load` too, so the helper keeps 1 bind at a time.
- The option `restore` runs at the start and at `astro:after-swap`, before the new page shows. The swap replaces the attributes of the `html` element. So the ModeSwitch puts the saved mode back there.
- `core` does not know Astro, so the helper is in this package. The package ships it as a file for its own components. It is not an export.

## The format of a component

Prettier formats the `.astro` files, and `astroCompressHTML` in `.prettierrc.json` is `none`. Do not change this value.

- A page renders a component with the `compressHTML` setting of its own app. With the default `jsx`, Astro removes each line break of the source. With `true` or `false`, a line break between a tag and a text becomes a space on the page.
- With `none`, Prettier adds no white space between inline elements. It writes `</span\n>` where a line must break. Leave this form as it is.
- If a component passes an optional prop to another component, spread it only when it has a value. `exactOptionalPropertyTypes` does not accept `undefined`. The DocLayout shows the form.

## Agent parts

- A part with a behaviour of core renders the first markup only. Its `<script>` binds the behaviour, and each story binds it in its `play` (JS-1). The `InlineDiff` binds `diffDecisions`, the `ChangePreview` binds `previewDecisions`, the `ReviewPanel` binds `reviewFlow` the `TaskCard` binds `taskReview`, the `EmptyState` binds `emptyStart` and the `ErrorNote` binds `errorRetry`, and `packages/core/AGENTS.md` gives its data attributes.
- A part whose buttons need `aria-describedby`, `aria-current` or `hidden` uses the Button with the prop `describedBy` (BT-5), `current` or `hidden` (BT-6). The `InlineDiff`, the `ChangePreview`, the `ReviewPanel`, the `TaskCard`, the `EmptyState` and the `ErrorNote` do so. The prop `value` holds the action or the file name, and the behaviour of core reads it as `data-value`.
- A Button whose label has more than one text style, such as a file button of the `ReviewPanel`, fills the slot `labelContent`. Its `label` holds the same words as plain text. The story checks the accessible name, which comes from the slot. No test reads `label`, so change the 2 together.
- A part with a slot that holds another part, such as the `ReviewPanel` with an `InlineDiff`, reads only its own children with `:scope >` selectors. The parts in the slot use the same data attributes.

## Rules

- No runtime dependency outside the workspace. `astro` is a peer dependency.
- A component has no `<style>` block. Its style lives in `packages/css`.
- An axe violation fails the test. Do not turn the check off for a story.
- Static Storybook builds have no live controls. Write 1 story for each variant.
- No agent publishes this package (RL-4). No comments or docstrings in code.
