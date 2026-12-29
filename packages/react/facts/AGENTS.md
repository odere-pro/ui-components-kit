---
description: 'The generator of the facts for agents in the React package: what it reads, what it writes and when it stops.'
tags: [agents, facts, react]
timestamp: 2026-12-26T18:30:00Z
---

# packages/react/facts

**Bottom line:** `build.ts` writes `dist/facts/`, the facts that an agent reads in an app that installed the package. The build stops with a list when a component has no file, no advice, no example or a wrong section.

## Why

An agent guesses the props of a component that it does not know. The facts come from the contracts and from files that the checks read, so they are true for the version that ships them. [Architecture decision record (ADR) 0024](../../../docs/adr/0024-component-facts-in-the-packages.md) holds the decision. [ADR 0028](../../../docs/adr/0028-separate-libraries-equal-output.md) tells why this folder has its own code.

## How

| File | Role |
|---|---|
| `build.ts` | `makeFacts(version)` gives the files and the problems. As a script it writes the files, or prints the problems and exits 1 |
| `component.ts` | The page of a component: import line, client or shared, advice, props, slots, events and the example. `adviceProblems` checks the advice |
| `control-props.ts` | The props of a form control that only React has: `defaultValue`, `defaultValues` or `defaultChecked`, and `onChange`. It reads them from the source of the component |
| `react-words.ts`, `script-words.ts` | The advice, the specs and the patterns are the same for each library. `reactWords` puts the words of React in place of a slot and a stopped build. The rules of `script-words.ts` do this for a script that changes an element |
| `props.ts` | The table of the props, from the contract of `core` |
| `pattern.ts` | The page of a pattern, from `docs/patterns/<name>.md` and `examples/patterns/<name>.tsx` |
| `theme.ts` | `theme.md` and `theme.json`: each `--ui-` variable, its value in each mode, and the colour pairs with the contrast that each needs |
| `index-page.ts` | `index.md`: the start page, with the rules for each component. Its section "Choose by need" comes from `packages/core/advice/needs.json` |
| `cases.json` in the output | A copy of `packages/core/advice/cases.json`: needs with the right component and the near wrong ones, for the evals of the plugins. `index.md` does not name it, so an agent in an eval does not read the answers |
| `markdown.ts`, `text.ts` | Read the sections of a Markdown file. `plain` drops the rule IDs, the links and the sentences about this repo. It points to the section "Needs" in place of the section "Side controls", which only the spec has |
| `example-types.ts` | `typeProblems` compiles the examples with the types of `src/`. `formProblems` checks the import names and `'use client'`. Only the tests use it |
| `server-parts.ts` | `browserNames` follows the imports of a Shared Component and lists each name that React does not have on the server. Only the tests use it |
| `facts.test.ts` | Each contract has a page with each prop, no page has a word of another framework, and a wrong source gives a problem |
| `examples.test.ts` | Each example compiles, renders on the server, and has `'use client'` only when it needs it |
| `patterns.test.ts`, `patterns-page.tsx` | Do the work of the user in each pattern, in Chromium and in StrictMode |

## Rules

- An agent plugin reads the file names, the headings and the keys of `theme.json`. They are the same as those of the Astro package. The section "Slots" keeps its name and lists the props. The table of the events has 1 more column, "Prop".
- A new component needs `packages/core/advice/<Name>.md` and `src/components/<Name>/example/<Name>.tsx`. A new pattern needs a page in `examples/patterns/`.
- If a sentence of the advice is wrong for React, add a rule to `react-words.ts` or `script-words.ts`. A test fails when no source has the text of a rule.
- An example imports from `@odere-pro/ui-components-kit-react`, as an app does. It keeps a changing value in `useState` and gives it to a prop.
- An example with a listener or a hook starts with `'use client'`. Without it, the example fails in a Server Component.
- The page of the pattern "document page" has no script for the saved mode. That script goes in the component that draws the `html` element, and only when a server renders the page. The page of the ModeSwitch tells how.
