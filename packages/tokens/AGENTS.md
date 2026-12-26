# @odere-pro/ui-components-kit-tokens

Bottom line: the base layer of the library. It holds the design tokens. Every other package may import it. It imports no other package.

## Job

Give each design token its name and its value. The token source is `packages/tokens/tokens.json` (ADR 0004). Edit that file to change a token. The values come from the rules of `docs/design/`. A style reads a token as a `--ui-*` variable. The build (`build.mjs`, Style Dictionary with the Tokens Studio transforms) writes `dist/tokens.css`: one `--ui-<path with dashes>` variable for each semantic token, for example `--ui-color-page`. It writes no primitive. A value that is the same in each mode goes in `:root`. Each mode gets a `[data-mode='<mode>']` block. Light and dark also get a `prefers-color-scheme` block for the root without `data-mode`. Without both, the dark values apply (S-4). Each mode block sets `color-scheme`. A `prefers-reduced-motion` block sets each duration to `0s` (M-5). Print is the third mode (C-8, ADR 0018): an `@media print` block, last in the file, sets the print values on the root and on each `data-mode`. Import it as `@odere-pro/ui-components-kit-tokens/tokens.css`. The build also writes `dist/classic.css` for the classic theme (C-9), with the same blocks: import `@odere-pro/ui-components-kit-tokens/classic.css` in its place.

## Layers and sets

`tokens.json` uses the DTCG and Tokens Studio multi-set form, so Figma tools import it.

| Set | Layer | What it holds |
|---|---|---|
| `primitive` | primitive | The raw values: the palette of C-1, C-2 and C-4, the dimensions of L-1, L-4 and T-2, the times (`time.*`) and the curves (`curve.*`) of M-3, the weights (`weight.*`), the letter spacings (`tracking.*`) and the fonts (`typeface.*`) of T-1 and T-2, and the shadows (`drop.*`) of L-4. A style never reads a primitive |
| `semantic` | semantic | The tokens that no mode changes: the spacing steps, radius, height, border, focus, duration, easing, the shadows (`shadow.*`), the fonts (`font.*`) and the type roles (`type.*`). Both themes use it, so classic has the same fonts (T-1) |
| `light` | semantic | The colour roles in light mode (C-1, C-4, C-7) |
| `dark` | semantic | The colour roles in dark mode (C-2, C-4, C-7) |
| `component` | component | The tokens of K-1, K-2, K-7 and L-4: the quiet fills, the focus and strong colours, the row heights. Each points to a semantic token |
| `print` | semantic | The colour roles in print mode (C-8): ink on white paper. The classic theme uses it too |
| `classic-light` | semantic | The colour roles of the classic theme in light mode (C-9) |
| `classic-dark` | semantic | The colour roles of the classic theme in dark mode (C-9) |

Each semantic token is an alias of one primitive. Each of the 6 themes in `$themes` (`light`, `dark`, `print`, `classic-light`, `classic-dark`, `classic-print`) uses `primitive` as its source.

## Names

[names.md](names.md) lists each semantic path with its role. It is the contract for the other packages.

## Commands

Run `pnpm --filter @odere-pro/ui-components-kit-tokens run <script>`: `build` runs `build.mjs`, then `tsc`, `typecheck` checks the types, `test` runs Vitest with coverage and needs `dist/tokens.css`, so run `build` first. Turbo does this for you. `make token test` runs both. To add or change a token, follow [docs/guides/change-a-token.md](../../docs/guides/change-a-token.md).

## Files

| Path | Role |
|---|---|
| `tokens.json` | The token source: each token, its layer and its value |
| `build.mjs` | The token build: `tokens.json` to `dist/tokens.css` (the default theme) and `dist/classic.css` (classic). Both files have the same blocks and variables |
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests and `src/testing` are not in the build |
| `vitest.config.ts` | The coverage limit: 90 % of the lines, functions, branches and statements of `build.mjs` and `src/` together. The tests and `src/testing/` do not count |
| `src/index.ts` | The public API |
| `src/index.test.ts` | Test of the public API |
| `src/tokens.test.ts` | Test of `tokens.json` against the rules and the vocabulary, in each mode |
| `src/contrast.ts` | The contrast ratio of WCAG 2.2, the token pairs of each mode and their targets of DS-2 |
| `src/contrast.test.ts` | The contrast test: each pair of each mode meets DS-2, and the light and dark pairs match C-5. It fails if `tokens.json` is missing |
| `src/testing/contrast-rows.ts` | The rows of C-5 for the contrast test |
| `src/build.test.ts` | Test of the CSS: one variable for each semantic token, the prefix, the mode blocks, the `:root` block, the resolved values and the written file |
| `names.md` | The names table: each semantic path and its role |
| `src/names.test.ts` | Test that the table of `names.md` equals the semantic paths of `tokens.json` |
| `src/testing/rules.ts` | Test helpers, not in the build: read `tokens.json` and the rule tables of `docs/design/` |
| `src/layout.test.ts` | Test of the radius, height, border and focus tokens against L-3, L-4 and L-5 |
| `src/component.test.ts` | Test of the component tokens against K-1, K-2, K-7, L-4 and the B1 ground of C-5 |
| `src/themes.test.ts` | Test of the classic theme against C-9 and T-1, its contrast in each mode, and the CSS file of each theme |
| `src/mesh.test.ts` | Test of the mesh fields against S-2 and C-9, and of C-5 on the 2 strongest fields in the order that the browser draws them |
| `src/series.test.ts` | Test of the chart series tokens against C-7 in each mode, and of their ratios against C-5 |
| `src/overlay.test.ts` | Test of the shadow tokens against L-4 and of the scrim against C-10 in each mode, and of their CSS |
| `src/diagram.test.ts` | Test of the diagram tokens against C-11 in each mode of both themes, of the share of each wash, and of the contrast that the rule names |
| `src/print.test.ts` | Test of the print tokens against C-8, of the print pairs against C-5, and of the print block of the CSS |
| `src/type.test.ts` | Test of the font and type tokens against T-1 and T-2, and of their CSS |
| `src/motion.test.ts` | Test of the duration and easing tokens against M-3 |
| `turbo.json` | The test task builds first, and the rule files and the vocabulary are its inputs, so a rule change runs the tests again |

## Rules

- No runtime dependency outside the workspace. Layer order: tokens, css, core, then the libraries. A package imports only from its own layer or below.
- No agent publishes this package (RL-4).
- No comments or docstrings in code. No agent chooses a look value: a value comes from a rule of `docs/design/`, or the owner gives it.
