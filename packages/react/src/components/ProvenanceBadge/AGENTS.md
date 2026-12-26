---
description: 'The folder of the ProvenanceBadge for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ProvenanceBadge

**Bottom line:** A small mark that says which agent wrote the text under it, such as Written by agent-2.

## Why

All files of the ProvenanceBadge are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ProvenanceBadge.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ProvenanceBadge.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ProvenanceBadge): the same part, with the same files

## How

| File                                        | Role                                          |
| ------------------------------------------- | --------------------------------------------- |
| `ProvenanceBadge.stories.ts`                | The states in Storybook, each with its check  |
| `ProvenanceBadge.svelte`                    | The component. An app gets this file          |
| `ProvenanceBadge.test.ts`                   | The tests of the HTML that it renders         |
| `example/ProvenanceBadge.svelte`            | The example: the code to copy for a first use |
| `example/ProvenanceBadgeExample.stories.ts` | Shows the example in Storybook                |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
