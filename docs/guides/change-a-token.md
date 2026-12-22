---
description: "How to add or change a design token in packages/tokens so that each mode, the contrast test and the names stay correct."
tags: [guide, tokens]
timestamp: 2026-12-22T12:00:00Z
---

# Change a token

Bottom line: find the rule that gives the value, edit `packages/tokens/tokens.json`, then run `make token test` and `make check`. No agent chooses a value: a rule of [design/](../design/README.md) or the owner gives it. The skill `ds-token` follows this guide.

## Before you start

- The token layers, the themes and the modes are in "Token layers" and "Themes and modes" of [design-system.md](../design-system.md).
- The package guide [packages/tokens/AGENTS.md](../../packages/tokens/AGENTS.md) tells which set holds which token, and what the build writes.
- The contrast targets are rule DS-2 of [design-standard.md](../standard/design-standard.md).

## Themes

The library has 2 themes. Each theme has the 3 modes below and its own CSS file.

| Theme | Sets in `tokens.json` | CSS file | Rule |
|---|---|---|---|
| default | `semantic`, `light`, `dark`, `print` | `dist/tokens.css` | C-1, C-2, C-4, C-7, C-8 |
| classic | `semantic`, `classic`, `classic-light`, `classic-dark`, `print` | `dist/classic.css` | C-9, T-1 |

- If you change a colour role that C-9 lists, edit `classic-light` or `classic-dark` and its row in C-9.
- If you change a role that C-9 does not list, edit the default set and the same path in `classic-light` and `classic-dark`. A test fails when they differ.

## Modes

| Mode | Set in `tokens.json` | Block in `dist/tokens.css` | State |
|---|---|---|---|
| light | `light` | `[data-mode='light']`, and `prefers-color-scheme: light` | live |
| dark | `dark` | `[data-mode='dark']`, the root without `data-mode`, and `prefers-color-scheme: dark` | live |
| print | `print` | `[data-mode='print']`, and `@media print`, last in the file | live |

[Record 0018](../adr/0018-print-mode.md) tells why print is a mode. C-8 of [colour.md](../design/colour.md) holds the values that the owner gave on 2026-12-22.

## Steps

1. Find the rule ID in [design/](../design/README.md) that gives the value. If no rule gives it, stop. Use the skill `ds-design-rule` to get a verdict of the owner first.
2. Decide the layer:
   - If the raw value changes, edit the `primitive` set.
   - If the role points to a different value, edit the semantic set.
   - If the value changes by mode, edit the `light`, `dark` and `print` sets. Each mode set must hold the same paths.
3. Edit `packages/tokens/tokens.json`. Keep the DTCG form: each token has `$type` and `$value`, and a semantic value is an alias such as `{palette.ink}`.
4. If you add a semantic path, add its row to [names.md](../../packages/tokens/names.md). Exactly 1 row of the group `token-role`, `size` or `anatomy` in [vocabulary.csv](../standard/vocabulary.csv) must name it. Then run `make docs vocab-keep`.
5. If a colour changed, compute each of its pairs in code. Update the ratio rows of C-5 in [colour.md](../design/colour.md).
   - The print, chart series and B1 tests read their rows from `colour.md`, and fail when a row and the tokens disagree.
   - The light and dark rows have a copy in `packages/tokens/src/contrast.test.ts`. Update that copy too.
6. Run `make token test`. It builds `dist/tokens.css` and `dist/classic.css`, and runs each test of the package: the values against the rules, the contrast of each mode, print and the names.
7. Run `make check`. A token change marks each package that depends on `tokens` as affected, so their tests run too.
8. Add a changeset with `pnpm exec changeset` for each package that changes.

## Checks

| Check | What it proves |
|---|---|
| `make token test` | Each token has the value of its rule, each pair meets DS-2 in each mode, and each semantic path has a row in `names.md` |
| `make token figma` | `tokens.json` stays in the DTCG and Tokens Studio form, each alias resolves, and each set is in `$themes` |
| `make token lint` | Each `var(--ui-*)` on a changed line of `packages/` names a token |
| `make design changed` | No raw colour or size of `docs/design/` is on a changed line of a style file |
