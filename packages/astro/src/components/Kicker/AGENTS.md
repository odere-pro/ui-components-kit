---
description: 'The folder of the Kicker for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Kicker

**Bottom line:** A very short label above a heading that you build yourself. It tells where the part sits, such as Part 1. A Lead tells the point, under the heading.

## Why

All files of the Kicker are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Kicker.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Kicker.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Kicker): the same part, with the same files

## How

| File | Role |
|---|---|
| `Kicker.astro` | The component. An app gets this file |
| `Kicker.stories.ts` | The states in Storybook, each with its check |
| `Kicker.test.ts` | The tests of the HTML that it renders |
| `example/Kicker.astro` | The example: the code to copy for a first use |
| `example/KickerExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
