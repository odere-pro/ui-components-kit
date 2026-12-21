# @odere-pro/css

Bottom line: the shared CSS layer of the library. It sits above `tokens` and below `core`.

## Job

Give the cascade layer order of the library. Component styles use only `--ui-*` variables.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/css run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/css run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/css run test` | Runs the tests with Vitest |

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
