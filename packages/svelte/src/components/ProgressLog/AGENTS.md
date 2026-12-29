---
description: 'The folder of the ProgressLog for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ProgressLog

**Bottom line:** The steps of an agent in a list, where the user opens a step to see its tool call. A WorkSummary is the 1 line with the totals that opens it.

## Why

All files of the ProgressLog are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ProgressLog.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ProgressLog.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ProgressLog): the same part, with the same files

## How

| File | Role |
|---|---|
| `ProgressLog.stories.ts` | The states in Storybook, each with its check |
| `ProgressLog.svelte` | The component. An app gets this file |
| `ProgressLog.test.ts` | The tests of the HTML that it renders |
| `example/ProgressLog.svelte` | The example: the code to copy for a first use |
| `example/ProgressLogExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [ToolCallCard](../ToolCallCard)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
