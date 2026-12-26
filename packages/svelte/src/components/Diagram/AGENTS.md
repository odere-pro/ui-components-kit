---
description: 'The folder of the Diagram for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Diagram

**Bottom line:** A drawing with boxes, lines and words that follows the light and the dark mode.

## Why

All files of the Diagram are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Diagram.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Diagram.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Diagram): the same part, with the same files

## How

| File | Role |
|---|---|
| `Diagram.stories.ts` | The states in Storybook, each with its check |
| `Diagram.svelte` | The component. An app gets this file |
| `Diagram.test.ts` | The tests of the HTML that it renders |
| `example/Diagram.svelte` | The example: the code to copy for a first use |
| `example/DiagramExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Figure](../Figure)
- Shared files: [checked.ts](../../checked.ts), [drawing/Drawing.svelte](../../drawing/Drawing.svelte), [given-props.ts](../../given-props.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
