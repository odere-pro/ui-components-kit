# @odere-pro/css

Bottom line: the shared CSS of the library: the cascade layer order, the theme, the self-hosted fonts and one style file for each component. It sits above `tokens` and below `core`. Each library imports these files and writes no style of its own.

## Job

Give the layer order, the theme and the component styles. Each style reads only `--ui-*` variables of `@odere-pro/tokens/tokens.css` (DS-3).

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/css run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/css run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/css run test` | Runs the tests with Vitest. They need the built `tokens.css` |
| `pnpm --filter @odere-pro/css run pack-check` | `publint` and `attw` on the packed form |
| `node scripts/design-check.mjs <files>` | The design rules on the given style files |

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports (`.`, `./layers.css`, `./theme.css`, `./components/*.css`), `files` and `sideEffects` for the CSS |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | `layerOrder` and `layerStatement`: the one source of the layer order |
| `src/index.test.ts`, `src/styles.test.ts` | Tests of the layer order, the export paths, the fonts and DS-3 |
| `styles/layers.css` | The layer statement alone |
| `styles/theme.css` | The theme: the tokens in the layer `tokens`, then the files of `styles/theme/` |
| `styles/theme/fonts.css` | `@font-face` of Geist (variable, 100 to 900) and Fragment Mono (400) (T-1) |
| `styles/theme/base.css` | The reset layer, the page ground, the body type role, greyscale smoothing, the scrollbar (M-4), reduced motion (M-5). The reset makes `hidden` win with `!important`, so a component class never shows a part that waits for its behaviour (JS-1) |
| `styles/theme/type.css` | The type roles of T-2 on `h1` to `h6`, `small` and code |
| `styles/theme/print.css` | Print: no motion. The print colours wait on the print mode of the tokens |
| `styles/components/<name>.css` | One style for each component, for example `button.css` |
| `fonts/geist/`, `fonts/fragment-mono/` | The font files and their `OFL.txt`. Rows in `docs/references/licences.md` (RL-3) |
| `TODO.md` | The open items: the variables that the tokens package does not give yet |

## The component pattern

Each batch copies this pattern. Button is the reference: `styles/components/button.css`.

1. Read the spec in `specs/`. Then write `styles/components/<name>.css`. `<name>` is the component name in kebab case.
2. Line 1 is the layer statement of `layerStatement()`. Each rule sits in `@layer components { ... }`.
3. The root class is `.ui-<name>`. A part of the component is a child selector, such as `.ui-button > svg`.
4. A variant is `[data-variant='<value>']`. A boolean prop is a data attribute with no value, such as `[data-seal]`.
5. A state uses its native or ARIA selector: `:disabled`, `:focus-visible`, `[aria-pressed='true']`, `[aria-current='page']`. Never a state class.
6. Read only the `--ui-*` variables of `tokens.css`, with no fallback. If a rule value has no token, add the token first with the skill `ds-token`. A test and `make token lint` refuse any other variable.
7. A fill of a rule reads its component token, for example the quiet fill `var(--ui-color-fill-quiet)` (K-1).
8. The focus ring is `var(--ui-focus-width)` solid `var(--ui-color-focus)` with `var(--ui-focus-offset)` (L-4).
9. Each transition stops in `@media (prefers-reduced-motion: reduce)` (M-5).
10. Run `node scripts/design-check.mjs` on the file and `pnpm exec stylelint` until both give 0 findings.

## Rules

- No runtime dependency outside the workspace. Layer order: tokens, css, core, then the libraries.
- A style never defines a `--ui-*` variable. The tokens package gives each one.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
