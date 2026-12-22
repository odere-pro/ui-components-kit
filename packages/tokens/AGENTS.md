# @odere-pro/tokens

Bottom line: the base layer of the library. It holds the design tokens. Every other package may import it. It imports no other package.

## Job

Give each design token its name and its value. The token source is `packages/tokens/tokens.json` (ADR 0004). Edit that file to change a token. The values come from the rules of `docs/design/`. A style reads a token as a `--ui-*` variable. The build (`build.mjs`, Style Dictionary with the Tokens Studio transforms) writes `dist/tokens.css`: one `--ui-<path with dashes>` variable for each semantic token, for example `--ui-color-page`. It writes no primitive. A value that is the same in each mode goes in `:root`. Each mode gets a `[data-mode='<mode>']` block and a `prefers-color-scheme` block for the root without `data-mode`. Without both, the dark values apply (S-4). Each mode block sets `color-scheme`. Import it as `@odere-pro/tokens/tokens.css`.

## Layers and sets

`tokens.json` uses the DTCG and Tokens Studio multi-set form, so Figma tools import it.

| Set | Layer | What it holds |
|---|---|---|
| `primitive` | primitive | The raw values: the palette of C-1, C-2 and C-4, and the dimensions of L-1. A style never reads a primitive |
| `semantic` | semantic | The tokens that no mode changes: the spacing steps |
| `light` | semantic | The colour roles in light mode (C-1, C-4) |
| `dark` | semantic | The colour roles in dark mode (C-2, C-4) |

Each semantic token is an alias of one primitive. The themes `light` and `dark` in `$themes` use `primitive` as their source.

## Names

This table is the contract for the other packages. A test checks that it has one row for each semantic token of `tokens.json`, and no other row.

| Path | Role |
|---|---|
| `color.page` | The page |
| `color.surface` | Cards and panels |
| `color.side` | Side columns |
| `color.mesh-spot` | The worst-case spot of the mesh: the contrast reference for text on the mesh. Not a fill |
| `color.chart-context` | Bars and lines of context in a chart: 45% of the text colour, K-9 |
| `color.text` | Text and headings |
| `color.muted` | Secondary text, labels, the lead |
| `color.subtle` | The control edge and icons. Not for text |
| `color.line` | Dividers. Decoration only |
| `color.seal` | The one accent: a fill, the focus ring or one mark. Not for text |
| `color.on-seal` | Text on a seal fill |
| `color.agent.working` | The colour of the state working |
| `color.agent.working-wash` | The wash of the state working |
| `color.agent.waiting-for-input` | The colour of the state waiting for input |
| `color.agent.waiting-for-input-wash` | The wash of the state waiting for input |
| `color.agent.error` | The colour of the state error |
| `color.agent.error-wash` | The wash of the state error |
| `color.agent.done` | The colour of the state done |
| `color.agent.done-wash` | The wash of the state done |
| `space.1` | 3 px, L-1 |
| `space.2` | 5 px, L-1 |
| `space.3` | 8 px, L-1 |
| `space.4` | 13 px, L-1 |
| `space.5` | 21 px, L-1 |
| `space.6` | 34 px, L-1 |
| `space.7` | 55 px, L-1 |
| `space.8` | 89 px, L-1 |
| `space.9` | 144 px, L-1 |

## Commands

Run `pnpm --filter @odere-pro/tokens run <script>`: `build` runs `build.mjs`, then `tsc`, `typecheck` checks the types, `test` runs Vitest and needs `dist/tokens.css`, so run `build` first. Turbo does this for you.

## Files

| Path | Role |
|---|---|
| `tokens.json` | The token source: each token, its layer and its value |
| `build.mjs` | The token build: `tokens.json` to `dist/tokens.css` |
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | The public API |
| `src/index.test.ts` | Test of the public API |
| `src/tokens.test.ts` | Test of `tokens.json` against the rules and the vocabulary, in each mode |
| `src/build.test.ts` | Test of the CSS: one variable for each semantic token, the prefix, the mode blocks, the `:root` block, the resolved values and the written file |
| `src/names.test.ts` | Test that the names table above equals the semantic paths of `tokens.json` |
| `turbo.json` | The test task builds first, and the rule files and the vocabulary are its inputs, so a rule change runs the tests again |

## Rules

- No runtime dependency outside the workspace. Layer order: tokens, css, core, then the libraries. A package imports only from its own layer or below.
- No agent publishes this package (RL-4).
- No comments or docstrings in code. No agent chooses a look value: a value comes from a rule of `docs/design/`, or the owner gives it.
