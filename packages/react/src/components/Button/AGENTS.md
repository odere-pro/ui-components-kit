---
description: 'The folder of the Button for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Button

**Bottom line:** A control that starts an action on the page, such as save, delete, run or open a Dialog. To go to another page, use a Link.

## Why

All files of the Button are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Button.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Button.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Button): the same part, with the same files

## How

| File | Role |
|---|---|
| `Button.stories.ts` | The states in Storybook, each with its check |
| `Button.test.ts` | The tests of the HTML that it renders |
| `Button.tsx` | The component. An app gets this file |
| `example/Button.tsx` | The example: the code to copy for a first use |
| `example/ButtonExample.stories.ts` | Shows the example in Storybook |
| `stories/ButtonCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/ButtonOpen.tsx` | Used by the stories only |
| `stories/button-form.ts` | Used by the stories only |
| `stories/button-look.ts` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [has-content.ts](../../has-content.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
