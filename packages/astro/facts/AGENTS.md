---
description: "The generator of the facts for agents: what it reads, what it writes and when it stops."
tags: [agents, facts, astro]
timestamp: 2026-12-23T12:00:00Z
---

# packages/astro/facts

Bottom line: `build.ts` writes `dist/facts/`, the facts that an agent reads in an app that installed the package. The build stops with a list when a component has no advice, no example or a wrong section.

## Why

An agent guesses the props of a component that it does not know. The facts come from the contracts and from files that the checks read, so they are true for the version that ships them. [ADR 0024](../../../docs/adr/0024-component-facts-in-the-packages.md) holds the decision.

## How

| File | Role |
|---|---|
| `build.ts` | `makeFacts(version)` gives the files and the problems. As a script it writes the files, or prints the problems and exits 1 |
| `component.ts` | The page of a component: advice, props, slots, events and the example. `adviceProblems` checks the advice |
| `props.ts` | The table of the props, from the contract of `core` |
| `pattern.ts` | The page of a pattern, from `docs/patterns/<name>.md` and `examples/patterns/<name>.astro` |
| `theme.ts` | `theme.md` and `theme.json`: each `--ui-` variable, its value in each mode, and the colour pairs with the contrast that each needs |
| `index-page.ts` | `index.md`: the start page. Its section "Choose by need" comes from `packages/core/advice/needs.json` |
| `cases.json` in the output | A copy of `packages/core/advice/cases.json`: needs with the right component and the near wrong ones, for the evals of the plugins. `index.md` does not name it, so an agent in an eval does not read the answers |
| `markdown.ts`, `text.ts` | Read the sections of a Markdown file. `plain` drops the rule IDs, the links and the sentences about this repo. It points to the section "Needs" in place of the section "Side controls", which only the spec has |
| `facts.test.ts` | Each contract has a page with each prop, each example renders, and a wrong source gives a problem |

## Rules

- The plugin `astro-kit` reads the file names, the headings and the keys of `theme.json`. A change of one needs a change of the plugin.
- A new component needs `packages/core/advice/<Name>.md` and `src/components/<Name>/example/<Name>.astro`. A new pattern needs a page in `examples/patterns/`.
- An advice file has the sections "Use it when", "Use something else when", "Accessibility" and "Mistakes". It has "Slots" when the component has a slot, with 1 line for each slot.
- Advice holds no rule ID, no owner remark and no link to a file of this repo. The reader has only the package.
- An example imports from `@odere-pro/ui-components-kit-astro`, as an app does.
