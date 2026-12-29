---
description: 'The folder of the Badge for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Badge

**Bottom line:** 1 or 2 words with a colour mark that tell the result of a row or an item, such as Pass, Fail or Draft. It is a text, not a control.

## Why

All files of the Badge are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Badge.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Badge.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Badge): the same part, with the same files

## How

| File | Role |
|---|---|
| `Badge.test.ts` | The tests of the HTML that it renders |
| `Badge.tsx` | The component. An app gets this file |
| `example/Badge.tsx` | The example: the code to copy for a first use |
| `example/BadgeExample.stories.ts` | Shows the example in Storybook |
| `stories/Badge.stories.ts` | The states in Storybook, each with its check |
| `stories/BadgeCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/BadgesInCells.tsx` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
