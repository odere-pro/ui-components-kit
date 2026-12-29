---
description: 'The folder of the Divider for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Divider

**Bottom line:** A thin line between 2 topics of a text that have no heading between them. If the new topic has a name, use a Section.

## Why

All files of the Divider are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Divider.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Divider.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Divider): the same part, with the same files

## How

| File | Role |
|---|---|
| `Divider.stories.ts` | The states in Storybook, each with its check |
| `Divider.svelte` | The component. An app gets this file |
| `Divider.test.ts` | The tests of the HTML that it renders |
| `example/Divider.svelte` | The example: the code to copy for a first use |
| `example/DividerExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
