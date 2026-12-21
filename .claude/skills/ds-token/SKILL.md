---
name: ds-token
description: Change a design token of the design library safely, with the contrast check and the fan-out to each package that uses it. Use when asked to add, rename or change a token, a theme value or a mode value.
---

# ds-token

Bottom line: a token change starts in `packages/tokens`, keeps the 3 layers apart, and is done only when the contrast test and the checks of each dependent package pass.

## Steps

1. Find the token in the token file of `packages/tokens`. Keep the layers apart: primitive, semantic, component.
2. Change the semantic token when the role changes. Change the primitive token when the raw scale changes.
3. Keep the token name from the vocabulary of the project and in the form that Figma tools import.
4. Run `make check`. A token change marks each package that depends on `tokens` as affected, so their tests run too.
5. Run the contrast test of the tokens. Text needs 4.5:1, large text and the parts of a control need 3:1, in each mode.
6. Run `pnpm --filter @odere-pro/astro run test` to check the stories in the light and the dark mode.
7. Add a changeset with `pnpm exec changeset` for each package that changes.

## Rules

- A style uses only `--ui-*` variables. Never write a raw colour, size or font in a component style.
- No colour, font, icon set or scale becomes the default theme without the pick of the owner.
- Never cut the contrast test.
