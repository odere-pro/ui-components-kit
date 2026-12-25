---
name: ds-component
description: "Add or change a component of the design library through the loop spec, style, implementation, stories, tests. Use when asked to add, build or fix a component in a library package. To bring a component from another design system, first use ds-design-drift in Migrate mode."
---

# ds-component

Bottom line: the spec is the source. Write or read the spec first, then the style, then each implementation, then the stories and the tests. Each step ends with its check.

## Steps

1. Read the spec of the component in `specs/`. If no spec exists, ask the agent `ds-spec-author` for one. Do not start without a spec.
2. Write the style as 1 CSS file in `packages/css`, with the class `.ui-<name>`. Use only `--ui-*` variables. Then run `node scripts/design-check.mjs <style file>`, and fix each finding with the skill `ds-design-drift`.
3. Write the contract in `packages/core`: the prop types and the named fixtures. The fixture values equal the values in the spec. If you change one, change the other in the same change.
4. Write the component in each library folder: `packages/astro/src/components/<Name>/<Name>.astro` and `packages/svelte/src/components/<Name>/<Name>.svelte`. The libraries share no code. Read the `AGENTS.md` of the package first.
5. Write 1 story for each fixture and each variant in each library, with the same names. All files of a component are in its folder: see "The folder of a component" in the `AGENTS.md` of the package. For the other tests, use the skill `ds-test`: it picks the layer. If the component is part of a pattern in `docs/patterns/`, put it on the test page of that pattern.
6. Write the example in `example/<Name>.astro` and `example/<Name>.svelte`, with `example/<Name>Example.stories.ts` next to it. It is the code that a user copies first. Then run `make docs guides`.
7. Run `pnpm --filter @odere-pro/ui-components-kit-astro run test`, `pnpm --filter @odere-pro/ui-components-kit-svelte run test` and `pnpm --filter @odere-pro/ui-components-kit-parity run test`. The story tests run in the light and the dark mode with the axe check. The last command compares the 2 libraries.
8. Run the skill `ds-verify` for the rest of the checks.
9. Ask the agents `ds-a11y-reviewer` and `ds-design-reviewer` for a review. After a change in 1 library, ask `ds-parity-checker`.
10. Report in the shape of [templates/component-report.md](templates/component-report.md).

## Rules

- A component imports only from its own layer or below: `tokens`, `css`, `core`, then the library. ESLint enforces it.
- Names of props, classes, parts and states come from the vocabulary of the project.
- An axe violation fails the test. Do not turn the check off for a story. Fix the component.
- Use `A11Y_FAULT=1` or `A11Y_FAULT=dark` only to prove that the check still fails a fault.

## References and examples

- [references/sources.md](references/sources.md): where the facts about a component live.
- [templates/component-report.md](templates/component-report.md): the shape of the report of a component change.
- [examples/good-component-report.md](examples/good-component-report.md): a change that follows the loop.
- [examples/bad-component-report.md](examples/bad-component-report.md): a change with no spec and a check turned off.
