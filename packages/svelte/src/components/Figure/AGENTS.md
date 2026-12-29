---
description: 'The folder of the Figure for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Figure

**Bottom line:** A picture, a drawing or a chart with a caption under it. A diagram with small text can open in a window of the full screen.

## Why

All files of the Figure are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Figure.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Figure.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Figure): the same part, with the same files

## How

| File | Role |
|---|---|
| `Figure.stories.ts` | The states in Storybook, each with its check |
| `Figure.svelte` | The component. An app gets this file |
| `Figure.test.ts` | The tests of the HTML that it renders |
| `example/Figure.svelte` | The example: the code to copy for a first use |
| `example/FigureExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
