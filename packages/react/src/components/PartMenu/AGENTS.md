---
description: 'The folder of the PartMenu for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# PartMenu

**Bottom line:** A closed list of the sections of 1 part, at the start of the part. It shows only on a screen that has no column for the Toc.

## Why

All files of the PartMenu are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/PartMenu.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/PartMenu.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/PartMenu): the same part, with the same files

## How

| File | Role |
|---|---|
| `PartMenu.test.ts` | The tests of the HTML that it renders |
| `PartMenu.tsx` | The component. An app gets this file |
| `example/PartMenu.tsx` | The example: the code to copy for a first use |
| `example/PartMenuExample.stories.ts` | Shows the example in Storybook |
| `stories/MenuPart.tsx` | Used by the stories only |
| `stories/PartMenu.stories.ts` | The states in Storybook, each with its check |
| `stories/PartMenuFramed.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Other components: [Disclosure](../Disclosure), [Link](../Link)
- Shared files: [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
