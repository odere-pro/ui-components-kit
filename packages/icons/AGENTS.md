# @odere-pro/icons

Bottom line: the icon package of the library. It gives the icon size scale now. Each icon set needs an open licence and a row in the licence table of the repo (RL-3) before it enters this package.

## Job

Give the icon sizes. The icons come in a later task, after the owner picks an icon set.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/icons run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/icons run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/icons run test` | Runs the tests with Vitest |

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | The public API |
| `src/index.test.ts` | Test of the public API |

## Rules

- No runtime dependency outside the workspace.
- No icon set becomes the default without the owner (design direction).
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
