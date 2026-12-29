---
description: 'The folder of the ButtonGroup for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# ButtonGroup

**Bottom line:** A named row of Buttons that belong together. It holds the 2 to 5 actions of 1 item, or Buttons that stay on or off and act at once.

## Why

All files of the ButtonGroup are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ButtonGroup.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ButtonGroup.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ButtonGroup): the same part, with the same files

## How

| File | Role |
|---|---|
| `ButtonGroup.test.ts` | The tests of the HTML that it renders |
| `ButtonGroup.tsx` | The component. An app gets this file |
| `example/ButtonGroup.tsx` | The example: the code to copy for a first use |
| `example/ButtonGroupExample.stories.ts` | Shows the example in Storybook |
| `stories/ButtonGroup.stories.ts` | The states in Storybook, each with its check |
| `stories/GroupButtons.tsx` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/GroupButtons.tsx` puts Buttons in the slot of a ButtonGroup.
