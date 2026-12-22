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

[docs/guides/test-a-component.md](../../docs/guides/test-a-component.md) tells which layer a test goes to, and how to prove it.

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports (`.`, `./layers.css`, `./theme.css`, `./components/*.css`), `files` and `sideEffects` for the CSS |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | `layerOrder` and `layerStatement`: the one source of the layer order |
| `src/index.test.ts`, `src/styles.test.ts` | Tests of the layer order, the export paths, the fonts and DS-3 |
| `src/print.test.ts` | Tests of print (C-8): each mark keeps its colour, and no part prints a button that sends an action |
| `src/overlays.test.ts` | Tests of the Dialog, the Menu and the Toast: print, the shadows (L-4), the width below 880 px, the page that does not scroll, reduced motion, and the enter movement that they share with the ChatBubble |
| `src/frame.test.ts` | Tests of the Frame: no gutter (L-2), the side ground over the full height (S-1) and the reserved space of the scrollbar in the padding (M-4) |
| `src/diff-lines.test.ts` | Tests of A-5: the washes, the box, the muted file name and count, that an empty line of an InlineDiff takes no space, and the swatch of A-6 |
| `src/shared.test.ts` | Tests that each component file works alone with its imports, and that the 2 copies of the working band are the same |
| `src/test/read.ts` | The helper that reads a style file for the tests. The build leaves it out |
| `styles/layers.css` | The layer statement alone |
| `styles/theme.css` | The theme: the tokens in the layer `tokens`, then the files of `styles/theme/` |
| `styles/theme/fonts.css` | `@font-face` of Geist (variable, 100 to 900) and Fragment Mono (400) (T-1) |
| `styles/theme/base.css` | The reset layer, the page ground, the body type role, greyscale smoothing, the scrollbar (M-4), reduced motion (M-5). The reset makes `hidden` win with `!important`, so a component class never shows a part that waits for its behaviour (JS-1) |
| `styles/theme/type.css` | The type roles of T-2 on `h1` to `h6`, `small` and code |
| `styles/theme/print.css` | Print: no motion. The print colours come from the print mode of `tokens.css` (C-8) |
| `styles/components/<name>.css` | One style for each component, for example `button.css` |
| `styles/shared/card.css` | The card of the Card, the ChangePreview, the ReviewPanel and the TaskCard, with its edge in print (K-6, C-8) |
| `styles/shared/diff-lines.css` | The box and the lines of a diff in the ChangePreview and the InlineDiff: the 2 washes, the sign column of 2 characters, the muted same line (A-5) and the swatch of a colour value (A-6). Each component file gives the fill of its box |
| `fonts/geist/`, `fonts/fragment-mono/` | The font files and their `OFL.txt`. Rows in `docs/references/licences.md` (RL-3) |
| `turbo.json` | The inputs of the test task, with `docs/design/icons-and-motion.md`, so a change of a rule runs the tests again |
| `TODO.md` | The open items of the package |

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

## Shared styles

- A rule that 2 or more components need sits in 1 file, with one selector for each component. The component file imports it with a relative `@import`, after the layer statement. So a user who imports only 1 component file gets the full style.
- `styles/shared/` is not an export path. The BarChart, the BulletChart and the LineChart import `visually-hidden.css`, which holds the clip of the hidden text.
- A bundler can write a shared file again for each component that imports it. So put a base rule and its print rule in the same shared file. Then a later copy never wins over the print rule.
- The working band has 2 copies: see `TODO.md`.

## The mesh of the PageTitle

- The mesh has `z-index: -1` in the stacking context of the PageTitle, so it is under the text and over the page.
- A stacking context in the main slot covers the outline of `main`. So with a header, the Frame draws the ring in `main::after`.
- The browser paints the first gradient on top: the ink field is over the seal field. The test `src/mesh.test.ts` of the tokens computes C-5 in that order too.

## The list of the AppNav

- The list is absolute in the top bar of the Frame, so the top bar is its containing block and must not clip it.
- The top bar does not scroll while it holds `[aria-expanded]`. So the list has its own height limit, the viewport less the bar, and its own scroll.
- `@media (scripting: none)` puts the list in the flow, in `app-nav.css` and in `frame.css`. A selector on `[hidden]` moves the page when the script starts.

## Print

- A mark that `background` draws needs `print-color-adjust: exact` on its element. Without it, the browser leaves the mark out, because it prints no backgrounds by default. An SVG `fill` needs nothing.
- The quiet fill and the washes do not set it. A sign or a word carries their meaning (C-8).
- A part hides each button that sends an action, in `@media print` and in `[data-mode='print']`. The file buttons of the ReviewPanel print, because they hold the file names and the counts. The chips of the FilterBar print, because they show the filter that is on.

## Parts on top of the page

- The Dialog and the list of the Menu are in the top layer of the browser, so they need no `z-index`. The Toast is fixed with `z-index: 2`, over the top bar of the Frame.
- The width of the Dialog is only on `:modal`. A page that shows an `open` Dialog in its flow, such as the design guide, gives it a width.
- The page behind a Dialog does not scroll: `:root:has(.ui-dialog:modal)`. The rule is in `@media screen`, so a print of the page is not cut.
- The opacity of a disabled entry is on its icon and its label, so its focus ring keeps the full colour.

## Rules

- No runtime dependency outside the workspace. Layer order: tokens, css, core, then the libraries.
- A style never defines a `--ui-*` variable. The tokens package gives each one.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
