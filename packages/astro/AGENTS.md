# @odere-pro/astro

Bottom line: the Astro library of the design library. It sits on the top layer and may import `tokens`, `css`, `core` and `icons`. Each component is an `.astro` file that the package ships as source. Storybook 11 is its workbench.

## Job

Give the Astro components. A page imports `@odere-pro/css/theme.css` once, then each component from `@odere-pro/astro/<Name>.astro`. The Frame and the DocLayout import the theme, so a page that uses one needs no theme import. Each component imports its own style from `@odere-pro/css`.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/astro run build` | Builds `dist` (the package entry) with `tsc` from `tsconfig.build.json` |
| `pnpm --filter @odere-pro/astro run typecheck` | Checks the types of `src`, `.storybook`, `visual` and `vitest.config.ts` |
| `pnpm --filter @odere-pro/astro run lint` | Runs ESLint on `src`, `.storybook` and `visual` |
| `pnpm --filter @odere-pro/astro run test` | Runs the render tests, then the story tests in Chromium in the light and the dark mode with the axe check |
| `make test visual` | Compares each story with its baseline image in a Linux container |
| `make test visual-update` | Writes the baseline images in the same container |
| `pnpm --filter @odere-pro/astro run storybook` | Starts Storybook on port 6006 |
| `pnpm --filter @odere-pro/astro run build-storybook` | Builds the static Storybook in `storybook-static` |

The story tests need Chromium: `pnpm --filter @odere-pro/astro exec playwright install chromium`.

## Tests

- Vitest runs 3 projects. `unit` (Node) renders each component with the Astro container API (`astro/container`), through the Vite config of `getViteConfig`. `stories-light` and `stories-dark` (Chromium) run each story, its `play` checks and axe.
- `.storybook/preview.ts` loads `@odere-pro/css/theme.css`, sets `a11y.test` to `error` and starts in the dark mode (S-4).
- The toolbar has 2 switches: the mode (light, dark) and the theme (default, classic). For classic, the global `uiTheme` adds `@odere-pro/tokens/classic.css` as a style outside any layer, as an app does (C-9). A story can set `globals: { uiTheme: 'classic' }`: the Button story `Classic` does.
- The visual regression test is in `visual/`: a new story needs a baseline image. [visual/AGENTS.md](visual/AGENTS.md) tells how to make it.
- `A11Y_MODE=light` or `dark` runs 1 mode. `A11Y_FAULT=1` adds a button with no name, `A11Y_FAULT=dark` adds low contrast in the dark mode only. Each must fail.
- `src/test/motion.ts` reads a rule inside a media block (`mediaRuleOf`) and the play time of the animations of an element (`playSeconds`). The agent parts use it for reduced motion and the limit of 5 s (WCAG 2.2.2).
- `src/test/nav-page.ts` builds a page of parts and sections for the Toc and the PartNav stories, scrolls it, removes it and reads the `current` Links, the current line, the hover line and the focus ring.
- A story project is ready only after a warm-up render: see [The render server warm-up](#the-render-server-warm-up).
- `src/test/computed.ts` reads a token and a computed style in a story. `src/test/StoryIcon.astro` puts an icon in a slot: the slot sanitiser of Storybook drops a plain SVG string.
- `src/test/colour.ts` reads a token colour in the mode of an element, puts a colour with alpha on its ground, and computes its contrast. `printOn` sets the print mode on a story, because the story modes are light and dark. A chart story uses it to check each mark (3:1) and each text (4.5:1).
- `src/test/StoryText.astro` puts paragraphs in the slot of a layout. `src/test/layout.ts` gives the story text, the gap between 2 boxes and the reflow check at a width. `src/test/SectionPair.astro` renders 2 Sections, with a prefix for their ids and a level. `src/test/PartPair.astro` renders 2 Parts for the cases of the Part spec. `src/test/FramedPart.astro` puts a Part in a Frame, and `src/test/DocParts.astro` gives a Part of level 2 with 2 Sections of level 3, and `src/test/DocWithParts.astro` puts it in a DocLayout for the render test. `src/test/StoryList.astro` puts a list in a side slot of the Frame.
- A play check of a layout sets the width of the story root (`canvasElement`). The Frame is a size container, so its columns follow that width and not the 414 px viewport of the test browser.
- A play check never follows a link to `#id`: the test page then leaves, and the browser connection closes.
- A case of a spec that is not a core fixture, such as `empty` or `narrow`, is a story after the fixture stories. If the case needs other markup, such as 2 Sections, its story goes in `<Name>Cases.stories.ts`, with a helper of `src/test/` as its component. A second helper gets its own file, such as `PartFramed.stories.ts` for a Part in a Frame.

## The render server warm-up

The story projects wait for a warm-up render, so that the first story of a file gets its render in less than 5000 ms.

- The browser asks the Astro render server of `@storybook-astro/framework` for each story. The browser waits 5000 ms for the answer. The renderer sets this limit, and a story cannot change it.
- The render server compiles a component at its first render. Without the warm-up, under the load of 3 runs at a time, the first renders took 8.7 s to 9.8 s. Then the first story of a file failed with "Unable to reach Astro rendering server", and a rerun passed.
- `src/test/RenderServerWarmUp.astro` imports each component with `import.meta.glob`. One render of it compiles each component, its style and `@odere-pro/core`.
- The plugin `render-server-ready:listen` keeps the render listener of the framework. The plugin `render-server-ready:wait` sends the warm-up render to it and holds the Vitest server until the answer comes. The framework starts one render server for each story project, so each story project does its own warm-up.
- Put `renderServerReady(...)` after `storybookTest(...)` in `plugins`. If no render listener is on the server, or if the warm-up render fails, the run stops with an error. The plugin finds a failed render by the text `Error rendering Astro component`, which the render server of the framework writes. After an update of `@storybook-astro/framework`, make sure that this text is the same.
- Do not make the time limit longer and do not retry a story. A slow first story is a render server that is not warm.
- `src/components/FilterBar/FilterBar.stories.ts` binds the filter bar in `play` (JS-1). Its stories do not wait for the script of the component, because that script loads late under load.

## Files

| Path | Role |
|---|---|
| `package.json` | Exports `.` (the package entry) and `./*.astro` (`src/components/*/*.astro`). `files` ships only the `.astro` files of the components |
| `tsconfig.json` | The type check of each source file. No output |
| `tsconfig.build.json` | The build of `src/index.ts` to `dist` |
| `vitest.config.ts` | The 3 test projects. Each story project adds the render server warm-up |
| `src/test/renderServerReady.ts`, `src/test/RenderServerWarmUp.astro` | The render server warm-up and the component that imports each component |
| `.storybook/` | `main.ts` (stories, add-ons, the Astro framework; telemetry is off), `preview.ts`, `modes.ts`, `themes.ts` and `storybook.lock` (Storybook writes it) |
| `visual/` | The visual regression test and its baseline images |
| `src/index.ts`, `src/index.test.ts` | The package entry and its test. It gives `rootAttributes` of core, for a page that writes its own component. The fixture check needs 1 export in each entry. A page imports each component from its own path |
| `src/components/root-attributes.test.ts` | Renders each fixture of each component with the attributes of a page. It finds the components by their files, so a new one cannot miss it |
| `src/components/same-build.test.ts` | Renders each component 2 times, and compares the HTML. Each id must have the form of `partId`, so a random id fails |
| `src/env.d.ts` | The types of Astro files for `tsc` |
| `src/components/<Name>/` | One component or one layout (Section, Part, Frame, DocLayout): `<Name>.astro`, `<Name>.stories.ts`, `<Name>.test.ts`. A page imports a layout as `@odere-pro/astro/<Name>.astro`, as a component |
| `TODO.md` | The open items of the package |
| `src/a11y-fault/` | The fault stories that prove the axe check fails |

## The component pattern

Each batch copies this pattern. Button is the reference: `src/components/Button/`.

1. Read the spec and the contract `<name>` in `@odere-pro/core`. Write the style first: see `packages/css/AGENTS.md`.
2. Write `<Name>.test.ts` first and see it fail. It renders each fixture of `<name>.fixtures` with the container API and checks the markup: the native element, each ARIA attribute, each data attribute, no `style` and no inline handler.
3. Write `<Name>.astro`. `type Props` is the props type of core and the `HTMLAttributes` of the root element. Take each prop from `Astro.props` and put the rest in `attributes`. Give the attributes of the root to `rootAttributes` of core, and write `{...root}` on the root ([the rule](../../specs/README.md#attributes-of-the-root)). An id comes from `partId`, never from a random value. The frontmatter imports `@odere-pro/css/components/<name>.css`, after the style of each component that it reuses, such as `button.css`. If core gives a problems function, such as `buttonProblems`, throw its problems.
4. Write `<Name>.stories.ts`: one story for each fixture, with the fixture as its `args`. The export name is the fixture name in PascalCase. A unit test checks the match. Each story has a `play` check of the computed size, colour or state.
5. A slot is the default slot. An icon in a slot is an SVG of `@odere-pro/icons` with `aria-hidden="true"`, so the label stays the name (M-1). A story fills the slot with `{ component: StoryIcon, props: { svg } }`.
6. A fixed icon of a part with no slot, such as the bot icon of AgentLabel, comes from `@odere-pro/icons` in the component, with `set:html`. `block-size: 1lh` in the style keeps it on the first line of a text that wraps.
7. A part that sends an event, such as WorkSummary, has one `<script>` that calls its core behaviour on `document`. The story calls the behaviour too when the script did not bind (`data-ui-bound`).
8. A component with a behaviour renders its part with `hidden` and a `<script>` that binds the core behaviour. The behaviour removes `hidden` and binds each root once, so a story can bind first with a fake writer or a fake mode root.
9. A story that needs other markup, such as the table of a FilterBar, uses a frame component in `src/test/`, for example `FilterBarTable.astro`. The package does not ship `src/test/`.
10. Exception: the Toc and the PartNav render no `hidden`. Their `<script>` calls `scrollspy.bindPageScrollspy(window)`, which binds the page once, also with many Tocs on it. Without the script, each Link still works.
11. Add the export to the fixture app only if it is part of the contract of the package.

A page with a ModeSwitch puts `<script is:inline set:html={mode.prePaint} />` in its `head`, so the stored mode is set before the first paint.

## Agent parts

- A part with a behaviour of core renders the first markup only. Its `<script>` binds the behaviour, and each story binds it in its `play` (JS-1). The `InlineDiff` binds `diffDecisions`, the `ChangePreview` binds `previewDecisions`, the `ReviewPanel` binds `reviewFlow` and the `TaskCard` binds `taskReview`, and `packages/core/AGENTS.md` gives its data attributes.
- A part whose buttons need `aria-describedby`, `aria-current` or `hidden` uses the Button with the prop `describedBy` (BT-5), `current` or `hidden` (BT-6). The `InlineDiff`, the `ChangePreview`, the `ReviewPanel` and the `TaskCard` do so. The prop `value` holds the action or the file name, and the behaviour of core reads it as `data-value`.
- A Button whose label has more than one text style, such as a file button of the `ReviewPanel`, fills the slot `labelContent`. Its `label` holds the same words as plain text. The story checks the accessible name, which comes from the slot. No test reads `label`, so change the 2 together.
- A part with a slot that holds another part, such as the `ReviewPanel` with an `InlineDiff`, reads only its own children with `:scope >` selectors. The parts in the slot use the same data attributes.

## Rules

- No runtime dependency outside the workspace. `astro` is a peer dependency.
- A component has no `<style>` block. Its style lives in `packages/css`.
- An axe violation fails the test. Do not turn the check off for a story.
- Static Storybook builds have no live controls. Write 1 story for each variant.
- No agent publishes this package (RL-4). No comments or docstrings in code.
