---
description: 'The folder of the Toc for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Toc

**Bottom line:** A list of links to the sections of 1 part of a document, that marks the section in view.

## Why

All files of the Toc are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Toc.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Toc.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Toc): the same part, with the same files

## How

| File                            | Role                                          |
| ------------------------------- | --------------------------------------------- |
| `Toc.stories.ts`                | The states in Storybook, each with its check  |
| `Toc.svelte`                    | The component. An app gets this file          |
| `Toc.test.ts`                   | The tests of the HTML that it renders         |
| `example/Toc.svelte`            | The example: the code to copy for a first use |
| `example/TocExample.stories.ts` | Shows the example in Storybook                |

The component needs:

- Other components: [Link](../Link)
- Shared files: [checked.ts](../../checked.ts), [page-scrollspy.ts](../../page-scrollspy.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
