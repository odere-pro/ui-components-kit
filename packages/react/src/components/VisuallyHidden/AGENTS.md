---
description: 'The folder of the VisuallyHidden for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# VisuallyHidden

**Bottom line:** Words that only a screen reader reads, for a meaning that the page shows in another way.

## Why

All files of the VisuallyHidden are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/VisuallyHidden.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/VisuallyHidden.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/VisuallyHidden): the same part, with the same files

## How

| File                                       | Role                                          |
| ------------------------------------------ | --------------------------------------------- |
| `VisuallyHidden.stories.ts`                | The states in Storybook, each with its check  |
| `VisuallyHidden.svelte`                    | The component. An app gets this file          |
| `VisuallyHidden.test.ts`                   | The tests of the HTML that it renders         |
| `example/VisuallyHidden.svelte`            | The example: the code to copy for a first use |
| `example/VisuallyHiddenExample.stories.ts` | Shows the example in Storybook                |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
