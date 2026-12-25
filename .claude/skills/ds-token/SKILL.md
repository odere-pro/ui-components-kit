---
name: ds-token
description: "Change a design token of the design library safely, with the contrast check and the fan-out to each package that uses it. Use when asked to add, rename or change a token, a theme value or a mode value."
---

# ds-token

Bottom line: a token change starts in `packages/tokens`, keeps the 3 layers apart, and is done only when the contrast test and the checks of each dependent package pass.

## Steps

1. Find the token in the token file of `packages/tokens`. Keep the layers apart. [references/sources.md](references/sources.md) tells where the layers are described.
2. Change the semantic token when the role changes. Change the primitive token when the raw scale changes.
3. Keep the token name from the vocabulary of the project and in the form that Figma tools import.
4. Run `make check`. A token change marks each package that depends on `tokens` as affected, so their tests run too.
5. Run the contrast test of the tokens. The targets are in rule DS-2 of `docs/standard/design-standard.md`.
6. Run `pnpm --filter @odere-pro/ui-components-kit-astro run test` and `pnpm --filter @odere-pro/ui-components-kit-svelte run test` to check the stories in the light and the dark mode.
7. Add a changeset with `pnpm exec changeset` for each package that changes.
8. Report the change in the shape of [templates/token-change.md](templates/token-change.md).

## Rules

- A style uses only `--ui-*` variables. Never write a raw colour, size or font in a component style.
- No colour, font, icon set or scale becomes the default theme without the pick of the owner.
- Never cut the contrast test.

## References and examples

- [docs/guides/change-a-token.md](../../../docs/guides/change-a-token.md): the steps, the modes and the checks of a token change.
- [references/sources.md](references/sources.md): where the facts about tokens live.
- [templates/token-change.md](templates/token-change.md): the shape of the report of a token change.
- [examples/good-token-change.md](examples/good-token-change.md): a value change in the correct layer.
- [examples/bad-token-change.md](examples/bad-token-change.md): a raw value in a component style.
