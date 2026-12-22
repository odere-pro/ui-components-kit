# @odere-pro/astro

Bottom line: the Astro library of the design library. It sits on the top layer and may import `tokens`, `css`, `core` and `icons`. Each component is an `.astro` file that the package ships as source. Storybook 11 is its workbench.

## Job

Give the Astro components. A page imports `@odere-pro/css/theme.css` once, then each component from `@odere-pro/astro/<Name>.astro`. The Frame imports the theme itself, so a page that uses it needs no theme import. Each component imports its own style from `@odere-pro/css`.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/astro run build` | Builds `dist` (the helper entry) with `tsc` from `tsconfig.build.json` |
| `pnpm --filter @odere-pro/astro run typecheck` | Checks the types of `src`, `.storybook` and `vitest.config.ts` |
| `pnpm --filter @odere-pro/astro run lint` | Runs ESLint on `src` and `.storybook` |
| `pnpm --filter @odere-pro/astro run test` | Runs the render tests, then the story tests in Chromium in the light and the dark mode with the axe check |
| `pnpm --filter @odere-pro/astro run storybook` | Starts Storybook on port 6006 |
| `pnpm --filter @odere-pro/astro run build-storybook` | Builds the static Storybook in `storybook-static` |

The story tests need Chromium: `pnpm --filter @odere-pro/astro exec playwright install chromium`.

## Tests

- Vitest runs 3 projects. `unit` (Node) renders each component with the Astro container API (`astro/container`), through the Vite config of `getViteConfig`. `stories-light` and `stories-dark` (Chromium) run each story, its `play` checks and axe.
- `.storybook/preview.ts` loads `@odere-pro/css/theme.css`, sets `a11y.test` to `error` and starts in the dark mode (S-4).
- `A11Y_MODE=light` or `dark` runs 1 mode. `A11Y_FAULT=1` adds a button with no name, `A11Y_FAULT=dark` adds low contrast in the dark mode only. Each must fail.
- `src/test/motion.ts` reads a rule inside a media block (`mediaRuleOf`) and the play time of the animations of an element (`playSeconds`). The agent parts use it for reduced motion and the limit of 5 s (WCAG 2.2.2).
- `src/test/computed.ts` reads a token and a computed style in a story. `src/test/StoryIcon.astro` puts an icon in a slot: the slot sanitiser of Storybook drops a plain SVG string.
- `src/test/StoryText.astro` puts paragraphs in the slot of a layout. `src/test/layout.ts` gives the story text, the gap between 2 boxes and the reflow check at a width. `src/test/SectionPair.astro` renders 2 Sections for the cases of the Section spec. `src/test/StoryList.astro` puts a list in a side slot of the Frame.
- A play check of a layout sets the width of the story root (`canvasElement`). The Frame is a size container, so its columns follow that width and not the 414 px viewport of the test browser.
- A play check never follows a link to `#id`: the test page then leaves, and the browser connection closes.
- A case of a spec that is not a core fixture, such as `empty` or `narrow`, is a story after the fixture stories. If the case needs other markup, such as 2 Sections, its story goes in `<Name>Cases.stories.ts`, with a helper of `src/test/` as its component.

## Files

| Path | Role |
|---|---|
| `package.json` | Exports `.` (the helper) and `./*.astro` (`src/components/*/*.astro`). `files` ships only the `.astro` files of the components |
| `tsconfig.json` | The type check of each source file. No output |
| `tsconfig.build.json` | The build of `src/index.ts` to `dist` |
| `vitest.config.ts` | The 3 test projects |
| `.storybook/` | `main.ts` (stories, add-ons, the Astro framework; telemetry is off), `preview.ts`, `modes.ts` and `storybook.lock` (Storybook writes it) |
| `src/index.ts`, `src/index.test.ts` | The class name helper and its test |
| `src/env.d.ts` | The types of Astro files for `tsc` |
| `src/components/<Name>/` | One component or one layout (Section, Part, Frame, DocLayout): `<Name>.astro`, `<Name>.stories.ts`, `<Name>.test.ts`. A page imports a layout as `@odere-pro/astro/<Name>.astro`, as a component |
| `TODO.md` | The open items of the package |
| `src/a11y-fault/` | The fault stories that prove the axe check fails |

## The component pattern

Each batch copies this pattern. Button is the reference: `src/components/Button/`.

1. Read the spec and the contract `<name>` in `@odere-pro/core`. Write the style first: see `packages/css/AGENTS.md`.
2. Write `<Name>.test.ts` first and see it fail. It renders each fixture of `<name>.fixtures` with the container API and checks the markup: the native element, each ARIA attribute, each data attribute, no `style` and no inline handler.
3. Write `<Name>.astro`. `type Props` is the props type of core. The frontmatter imports `@odere-pro/css/components/<name>.css`, after the style of each component that it reuses, such as `button.css`. If core gives a problems function, such as `buttonProblems`, throw its problems.
4. Write `<Name>.stories.ts`: one story for each fixture, with the fixture as its `args`. The export name is the fixture name in PascalCase. A unit test checks the match. Each story has a `play` check of the computed size, colour or state.
5. A slot is the default slot. An icon in a slot is an SVG of `@odere-pro/icons` with `aria-hidden="true"`, so the label stays the name (M-1). A story fills the slot with `{ component: StoryIcon, props: { svg } }`.
6. A fixed icon of a part with no slot, such as the bot icon of AgentLabel, comes from `@odere-pro/icons` in the component, with `set:html`. `block-size: 1lh` in the style keeps it on the first line of a text that wraps.
7. Add the export to the fixture app only if it is part of the contract of the package.
8. A component with a behaviour renders its part with `hidden` and a `<script>` that binds the core behaviour. The behaviour removes `hidden` and binds each root once, so a story can bind first with a fake writer or a fake mode root.
9. A story that needs other markup, such as the table of a FilterBar, uses a frame component in `src/test/`, for example `FilterBarTable.astro`. The package does not ship `src/test/`.

A page with a ModeSwitch puts `<script is:inline set:html={mode.prePaint} />` in its `head`, so the stored mode is set before the first paint.

## Agent parts

- A part with a behaviour of core renders the first markup only. Its `<script>` binds the behaviour, and each story binds it in its `play` (JS-1). The `InlineDiff` binds `diffDecisions`, and `packages/core/AGENTS.md` gives its data attributes.
- A part whose buttons need `aria-describedby` writes a native `button` with the class `ui-button` and imports `button.css`, because the Button passes no other attribute on. The `InlineDiff` does this for Accept, Reject, Undo and "Accept all".

## Rules

- No runtime dependency outside the workspace. `astro` is a peer dependency.
- A component has no `<style>` block. Its style lives in `packages/css`.
- An axe violation fails the test. Do not turn the check off for a story.
- Static Storybook builds have no live controls. Write 1 story for each variant.
- No agent publishes this package (RL-4). No comments or docstrings in code.
