# @odere-pro/core

Bottom line: the framework-free logic of the library. It sits above `css`. The framework packages build on it.

## Job

Give small pure functions that the Astro, Svelte and React versions of a component share.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/core run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/core run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/core run test` | Runs the tests with Vitest |

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | The public API |
| `src/index.test.ts` | Test of the public API |

## Rules

- No runtime dependency outside the workspace.
- No framework code here.
- Layer order: tokens, css, core, then the libraries. A package imports only from its own layer or below.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
