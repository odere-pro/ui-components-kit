---
description: 'The folder of the Kicker for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Kicker

**Bottom line:** A very short label above a heading that tells where the part sits, such as its number or its group.

## Why

All files of the Kicker are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Kicker.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Kicker.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Kicker): the same part, with the same files

## How

| File                               | Role                                          |
| ---------------------------------- | --------------------------------------------- |
| `Kicker.stories.ts`                | The states in Storybook, each with its check  |
| `Kicker.svelte`                    | The component. An app gets this file          |
| `Kicker.test.ts`                   | The tests of the HTML that it renders         |
| `example/Kicker.svelte`            | The example: the code to copy for a first use |
| `example/KickerExample.stories.ts` | Shows the example in Storybook                |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
