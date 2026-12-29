---
description: 'The folder of the WorkSummary for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# WorkSummary

**Bottom line:** 1 line with the totals of the work of an agent: run time, files read, files changed and commands. A press on it opens the ProgressLog.

## Why

All files of the WorkSummary are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/WorkSummary.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/WorkSummary.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/WorkSummary): the same part, with the same files

## How

| File | Role |
|---|---|
| `WorkSummary.stories.ts` | The states in Storybook, each with its check |
| `WorkSummary.svelte` | The component. An app gets this file |
| `WorkSummary.test.ts` | The tests of the HTML that it renders |
| `example/WorkSummary.svelte` | The example: the code to copy for a first use |
| `example/WorkSummaryExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
