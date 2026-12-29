---
description: 'The generator of the facts for agents in the Svelte package: what it reads, what it writes and when it stops.'
tags: [agents, facts, svelte]
timestamp: 2026-12-24T13:20:00Z
---

# packages/svelte/facts

**Bottom line:** `build.ts` writes `dist/facts/`, the facts that an agent reads in an app that installed the package. The build stops with a list when a component has no file, no advice, no example or a wrong section.

## Why

An agent guesses the props of a component that it does not know. The facts come from the contracts and from files that the checks read, so they are true for the version that ships them. [Architecture decision record (ADR) 0024](../../../docs/adr/0024-component-facts-in-the-packages.md) holds the decision. [ADR 0028](../../../docs/adr/0028-separate-libraries-equal-output.md) tells why this folder has its own code.

## How

| File | Role |
|---|---|
| `build.ts` | `makeFacts(version)` gives the files and the problems. As a script it writes the files, or prints the problems and exits 1 |
| `component.ts` | The page of a component: import line, advice, props, snippets, events and the example. `adviceProblems` checks the advice |
| `svelte-words.ts` | The advice, the specs and the patterns are the same for each library. `svelteWords` puts the words of Svelte in place of a slot, a stopped build and a script that changes an element |
| `props.ts` | The table of the props, from the contract of `core` |
| `pattern.ts` | The page of a pattern, from `docs/patterns/<name>.md` and `examples/patterns/<name>.svelte` |
| `theme.ts` | `theme.md` and `theme.json`: each `--ui-` variable, its value in each mode, and the colour pairs with the contrast that each needs |
| `index-page.ts` | `index.md`: the start page, with the rules for each component. Its section "Choose by need" comes from `packages/core/advice/needs.json` |
| `cases.json` in the output | A copy of `packages/core/advice/cases.json`: needs with the right component and the near wrong ones, for the evals of the plugins. `index.md` does not name it, so an agent in an eval does not read the answers |
| `markdown.ts`, `text.ts` | Read the sections of a Markdown file. `plain` drops the rule IDs, the links and the sentences about this repo. It points to the section "Needs" in place of the section "Side controls", which only the spec has |
| `example-problems.ts` | Compiles an example for the browser and the server, and compares each prop and each snippet with the contract. Only the tests use it |
| `example-server.ts` | Renders an example with the components of `src/`. Only the tests use it |
| `facts.test.ts` | Each contract has a page with each prop, no page has a word of another framework, and a wrong source gives a problem |
| `examples.test.ts` | Each example compiles with no warning, fits the contracts and renders |
| `patterns.test.ts`, `patterns-page.ts` | The chat and the task view do the work of their user in Chromium: an answer, an error and the review of a task |

## Rules

- An agent plugin reads the file names, the headings and the keys of `theme.json`. They are the same as those of the Astro package. The section "Slots" keeps its name and lists the snippet props.
- A new component needs `packages/core/advice/<Name>.md` and `src/components/<Name>/example/<Name>.svelte`. A new pattern needs a page in `examples/patterns/`.
- If a sentence of the advice is wrong for Svelte, add a rule to `svelte-words.ts`. A test fails when no source has the text of a rule.
- An example imports from `@odere-pro/ui-components-kit-svelte`, as an app does. It keeps a changing value in `$state` and gives it to a prop.
- A component sends its events as `CustomEvent`. An example listens with a prop, such as `onconfirm`. `src/events.ts` has the types.
- Svelte reads `{count}` in a quoted attribute as code. Write `countLabel={'{count} stores'}`.
