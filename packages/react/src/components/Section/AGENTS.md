---
description: 'The folder of the Section for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Section

**Bottom line:** A topic inside a Part of a document, with a title that a link can go to.

## Why

All files of the Section are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Section.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Section.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Section): the same part, with the same files

## How

| File                                | Role                                          |
| ----------------------------------- | --------------------------------------------- |
| `Section.svelte`                    | The component. An app gets this file          |
| `Section.test.ts`                   | The tests of the HTML that it renders         |
| `example/Section.svelte`            | The example: the code to copy for a first use |
| `example/SectionExample.stories.ts` | Shows the example in Storybook                |
| `stories/Section.stories.ts`        | The states in Storybook, each with its check  |
| `stories/SectionCases.stories.ts`   | More cases in Storybook, each with its check  |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
