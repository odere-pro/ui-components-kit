---
description: 'The folder of the PartNav for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# PartNav

**Bottom line:** A numbered list of links to all parts of a long page, that marks the part in view. A Toc lists the sections in 1 part.

## Why

All files of the PartNav are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/PartNav.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/PartNav.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/PartNav): the same part, with the same files

## How

| File | Role |
|---|---|
| `PartNav.astro` | The component. An app gets this file |
| `PartNav.test.ts` | The tests of the HTML that it renders |
| `example/PartNav.astro` | The example: the code to copy for a first use |
| `example/PartNavExample.stories.ts` | Shows the example in Storybook |
| `stories/PartNav.stories.ts` | The states in Storybook, each with its check |
| `stories/PartNavFramed.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Other components: [Link](../Link)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
