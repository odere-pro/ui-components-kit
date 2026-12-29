---
description: 'The folder of the CardGrid for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# CardGrid

**Bottom line:** An even grid of independent cards next to each other, such as the charts and lists of an overview. The user can move and remove a card when the page permits it.

## Why

All files of the CardGrid are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/CardGrid.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/CardGrid.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/CardGrid): the same part, with the same files

## How

| File | Role |
|---|---|
| `CardGrid.stories.ts` | The states in Storybook, each with its check |
| `CardGrid.test.ts` | The tests of the HTML that it renders |
| `CardGrid.tsx` | The component. An app gets this file |
| `example/CardGrid.tsx` | The example: the code to copy for a first use |
| `example/CardGridExample.stories.ts` | Shows the example in Storybook |
| `stories/StoryCards.tsx` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
