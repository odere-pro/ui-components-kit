---
description: 'The folder of the Part for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Part

**Bottom line:** A major unit of a long document, with a small label, a title and an opening sentence.

## Why

All files of the Part are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Part.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Part.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Part): the same part, with the same files

## How

| File                             | Role                                          |
| -------------------------------- | --------------------------------------------- |
| `Part.svelte`                    | The component. An app gets this file          |
| `Part.test.ts`                   | The tests of the HTML that it renders         |
| `example/Part.svelte`            | The example: the code to copy for a first use |
| `example/PartExample.stories.ts` | Shows the example in Storybook                |
| `stories/FramedPart.svelte`      | Used by the stories only                      |
| `stories/Part.stories.ts`        | The states in Storybook, each with its check  |
| `stories/PartCases.stories.ts`   | More cases in Storybook, each with its check  |
| `stories/PartFramed.stories.ts`  | More cases in Storybook, each with its check  |
| `stories/PartPair.svelte`        | Used by the stories only                      |

The component needs:

- Other components: [Kicker](../Kicker), [Lead](../Lead)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/PartPair.svelte` renders 2 Parts for the cases of the spec. `stories/FramedPart.svelte` puts a Part in a Frame.
