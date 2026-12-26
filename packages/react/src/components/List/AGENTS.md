---
description: 'The folder of the List for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# List

**Bottom line:** The items of a text: with bullets, with numbers, or with the box of a task.

## Why

All files of the List are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/List.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/List.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/List): the same part, with the same files

## How

| File                             | Role                                          |
| -------------------------------- | --------------------------------------------- |
| `List.svelte`                    | The component. An app gets this file          |
| `List.test.ts`                   | The tests of the HTML that it renders         |
| `example/List.svelte`            | The example: the code to copy for a first use |
| `example/ListExample.stories.ts` | Shows the example in Storybook                |
| `stories/List.stories.ts`        | The states in Storybook, each with its check  |
| `stories/ListCases.stories.ts`   | More cases in Storybook, each with its check  |
| `stories/ListWithSlot.svelte`    | Used by the stories only                      |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [list/TaskMark.svelte](../../list/TaskMark.svelte), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/ListWithSlot.svelte` is a List with items in its slot, and a List in Small text.
