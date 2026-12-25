# @odere-pro/ui-components-kit-icons

Bottom line: the icon package of the library. It gives the icon size scale (16 and 20 px) and 74 icons. Each icon set needs an open licence and a row in the licence table of the repo (RL-3) before it enters this package.

## Job

Give the icon sizes and the 74 icons of rule M-2 at 16 and 20 px, as tree-shakeable SVG strings. The set is Fluent System Icons, regular (`MIT`, row in the licence table). The export name is the package name in camelCase with the size as suffix. The search icon uses the approved term `filters`. The set has no 16 px drawing of `share_ios`, `window_console` and `panel_bottom` (M-2). At 16 px, `share_ios` uses `share_16_regular`, `window_console` uses `window_dev_tools_16_regular` and `panel_bottom` uses `layout_row_two_16_regular`. An icon alone needs a text label for a screen reader (M-1). The package sets `sideEffects` to `false`.

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/ui-components-kit-icons run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/ui-components-kit-icons run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/ui-components-kit-icons run test` | Runs the tests with Vitest |

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports and `publishConfig` (public access, provenance) |
| `turbo.json` | The inputs of the test task, with `docs/design/icons.md`, so a change of a rule runs the tests again |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | The public API: the icon exports and the size scale |
| `src/index.test.ts` | Test of the size scale |
| `src/icons.ts` | Generated. One named export for each icon and size, such as `panelLeft16`. Each value is an SVG string with `aria-hidden="true"`, `focusable="false"` and `fill="currentColor"` |
| `src/icons.test.ts` | Test of the 74 names, the sizes, the drawings, the 16 px drawings of share, terminal and panel bottom, the label attributes and the package form |
| `packages/icons/scripts/icon-names.mjs` | The 74 package names, the 16 px drawings of share, terminal and panel bottom, and the export name rule |
| `packages/icons/scripts/generate.mjs` | Writes `src/icons.ts` from the pinned `@fluentui/svg-icons`. Run it, then `pnpm exec prettier --write packages/icons` |
| `NOTICE.md` | The MIT notice of Fluent System Icons. `files` in `package.json` ships it in the package (RL-3). The npm package of the set has no licence file, so the text is from the source repository |
| `TODO.md` | The open items of the package |

## Rules

- No runtime dependency outside the workspace.
- No icon set becomes the default without the owner (design direction).
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
