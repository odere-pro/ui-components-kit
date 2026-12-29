---
description: 'The folder of the VisuallyHidden for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# VisuallyHidden

**Bottom line:** Words that only a screen reader reads, for a meaning that the page shows with an icon, a sign or a place. A Tooltip shows its words to each user.

## Why

All files of the VisuallyHidden are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/VisuallyHidden.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/VisuallyHidden.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/VisuallyHidden): the same part, with the same files

## How

| File | Role |
|---|---|
| `VisuallyHidden.stories.ts` | The states in Storybook, each with its check |
| `VisuallyHidden.test.ts` | The tests of the HTML that it renders |
| `VisuallyHidden.tsx` | The component. An app gets this file |
| `example/VisuallyHidden.tsx` | The example: the code to copy for a first use |
| `example/VisuallyHiddenExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
