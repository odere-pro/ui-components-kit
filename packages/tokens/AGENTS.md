# @odere-pro/tokens

Bottom line: the base layer of the library. It holds the design tokens. Every other package may import it. It imports no other package.

## Job

Give the name of each token: the `--ui-` prefix and the `var()` form. The token values come in a later task.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/tokens run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/tokens run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/tokens run test` | Runs the tests with Vitest |

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | The public API |
| `src/index.test.ts` | Test of the public API |

## Rules

- No runtime dependency outside the workspace.
- Layer order: tokens, css, core, then the libraries. A package imports only from its own layer or below.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
