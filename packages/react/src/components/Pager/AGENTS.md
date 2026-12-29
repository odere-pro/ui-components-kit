---
description: 'The folder of the Pager for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Pager

**Bottom line:** The controls under a long list of rows: the previous page, the next page, the page numbers and the range in view. For the parts of a text, use a PartEnd.

## Why

All files of the Pager are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Pager.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Pager.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Pager): the same part, with the same files

## How

| File | Role |
|---|---|
| `Pager.test.ts` | The tests of the HTML that it renders |
| `Pager.tsx` | The component. An app gets this file |
| `example/Pager.tsx` | The example: the code to copy for a first use |
| `example/PagerExample.stories.ts` | Shows the example in Storybook |
| `stories/Pager.stories.ts` | The states in Storybook, each with its check |
| `stories/PagerPage.tsx` | Used by the stories only |

The component needs:

- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
