# @odere-pro/astro

Bottom line: the Astro library of the design library. It sits on the top layer and may import `tokens`, `css` and `core`. Storybook 11 is its workbench.

## Job

Give the Astro components. Now it gives the class name helper that the components share and 1 sample component, `Button`, that proves the workbench and the story tests.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/astro run build` | Builds `dist` with `tsc` from `tsconfig.build.json` |
| `pnpm --filter @odere-pro/astro run typecheck` | Checks the types of `src`, `.storybook` and `vitest.config.ts` |
| `pnpm --filter @odere-pro/astro run lint` | Runs ESLint on `src` and `.storybook` |
| `pnpm --filter @odere-pro/astro run test` | Runs the unit tests and the story tests in Chromium, in the light and the dark mode, with the axe check |
| `pnpm --filter @odere-pro/astro run storybook` | Starts Storybook on port 6006 |
| `pnpm --filter @odere-pro/astro run build-storybook` | Builds the static Storybook in `storybook-static` |

The story tests need Chromium for Playwright. Install it once with `pnpm --filter @odere-pro/astro exec playwright install chromium`.

## Story tests and the accessibility check

- Vitest runs 3 projects: `unit` (Node), `stories-light` and `stories-dark` (Chromium).
- `.storybook/preview.ts` sets `a11y.test` to `error`, so an axe violation fails the test.
- The `data-mode` attribute on the root element selects the mode. The Storybook toolbar switches it.

| Variable | Value | Effect |
|---|---|---|
| `A11Y_MODE` | `light` or `dark` | Runs the story tests in 1 mode only |
| `A11Y_FAULT` | `1` | Adds a story with a button that has no name. Axe fails it in each mode |
| `A11Y_FAULT` | `dark` | Adds a story with low contrast in the dark mode only. Axe fails it in the dark mode |

The fault stories in `src/a11y-fault/` prove that the check fails a test. Storybook loads them only when `A11Y_FAULT` is set.

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports, scripts and `publishConfig` (public access, provenance) |
| `tsconfig.json` | The type check of each source file. No output |
| `tsconfig.build.json` | The build of `src/index.ts` to `dist` |
| `vitest.config.ts` | The 3 test projects |
| `.storybook/main.ts` | Stories, add-ons and the Astro framework. Telemetry is off |
| `.storybook/preview.ts` | The mode toolbar, the start mode and the axe setting |
| `.storybook/preview.css` | Stand-in `--ui-*` values for the light and the dark mode, until the tokens package gives them |
| `.storybook/modes.ts` | The list of modes |
| `.storybook/storybook.lock` | The first Storybook version that ran here. Storybook writes it |
| `src/index.ts` | The public API |
| `src/index.test.ts` | Test of the public API |
| `src/env.d.ts` | The types of Astro files for `tsc` |
| `src/components/Button/` | The sample component and its stories |
| `src/a11y-fault/` | The fault stories and the contrast probe |

## Rules

- No runtime dependency outside the workspace.
- Each component style uses only `--ui-*` variables.
- Layer order: tokens, css, core, then the libraries. A package imports only from its own layer or below.
- Static Storybook builds have no live controls. Write 1 story for each variant.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
