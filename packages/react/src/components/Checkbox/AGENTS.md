---
description: 'The folder of the Checkbox for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Checkbox

**Bottom line:** A box that turns 1 option of a form on or off. The form sends it later, and nothing changes at the press.

## Why

All files of the Checkbox are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Checkbox.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Checkbox.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Checkbox): the same part, with the same files

## How

| File | Role |
|---|---|
| `Checkbox.test.ts` | The tests of the HTML that it renders |
| `Checkbox.tsx` | The component. An app gets this file |
| `example/Checkbox.tsx` | The example: the code to copy for a first use |
| `example/CheckboxExample.stories.ts` | Shows the example in Storybook |
| `stories/Checkbox.stories.ts` | The states in Storybook, each with its check |
| `stories/ChooseAll.stories.ts` | More cases in Storybook, each with its check |
| `stories/ChooseAll.tsx` | Used by the stories only |
| `stories/InTable.stories.ts` | More cases in Storybook, each with its check |
| `stories/InTable.tsx` | Used by the stories only |

The component needs:

- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [form/controls.ts](../../form/controls.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
