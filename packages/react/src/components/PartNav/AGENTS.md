---
description: 'The folder of the PartNav for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# PartNav

**Bottom line:** A numbered list of links to the parts of a long page, that marks the part in view.

## Why

All files of the PartNav are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/PartNav.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/PartNav.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/PartNav): the same part, with the same files

## How

| File                                | Role                                          |
| ----------------------------------- | --------------------------------------------- |
| `PartNav.stories.ts`                | The states in Storybook, each with its check  |
| `PartNav.svelte`                    | The component. An app gets this file          |
| `PartNav.test.ts`                   | The tests of the HTML that it renders         |
| `example/PartNav.svelte`            | The example: the code to copy for a first use |
| `example/PartNavExample.stories.ts` | Shows the example in Storybook                |

The component needs:

- Other components: [Link](../Link)
- Shared files: [checked.ts](../../checked.ts), [page-scrollspy.ts](../../page-scrollspy.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
