---
description: 'The panel "When to use" of each Storybook: where its words come from, what it links and how the checks prove it.'
tags: [storybook, testing]
timestamp: 2026-12-29T01:00:00Z
---

# advice

**Bottom line:** the panel shows when to use the component of the open story. Its words come from the facts of the library, so no text is written here.

## Why

`packages/core/advice/` tells when to use a component, and the facts for agents give that text in the words of each library. A copy in Storybook would get old. So the panel shows the facts.

## How

1. `advicePlugin` of `plugin.ts` gets the pages of `makeFacts` from `.storybook/main.ts` of the library.
2. In dev it answers `advice.json` from the files as they are now. In the static build it writes `advice.json` next to `index.html`.
3. `manager.ts` loads `advice.json` when the panel opens and when the component changes.

| File | Role |
|---|---|
| `advice.ts` | Reads the advice from a page of the facts, finds the components that a text names, and gives the story of a component |
| `plugin.ts` | The Vite plugin that gives `advice.json` |
| `manager.ts`, `preset.ts` | The panel, and the preset that adds it to a Storybook |
| `check.ts` | `checkAdvice`: the checks that each library runs in `.storybook/advice.test.ts` |
| `advice.node.test.ts` | The tests of `advice.ts` and `plugin.ts` |

- After a change of a file in `packages/core/advice/`, open another component or load the page again. A change of the code in `facts/` needs a new start of Storybook.
- `preset.ts` puts the panel before the panels of Storybook, so its tab is the first one, beside "Controls". The panel "Code" stays open at the start.
- `TITLES` in `advice.ts` holds the sections that the panel shows. The sections "Slots" and "Accessibility" are in the facts only.
- The component of a story is the folder of its file. A link goes to the example of a component, or to its first story when it has no example.
- A name in code, in an example text between quotes, or of the open component is not a link. A name with no contract is not a link until the component exists.

## Checks

| Check | What it proves |
|---|---|
| `advice.node.test.ts` | The sections, the names in a text, the story of a component, and `advice.json` in dev and in the static build |
| `packages/<library>/.storybook/advice.test.ts` | Each contract has a text, the panel has the same words as the facts, and each link leads to a story that exists |
