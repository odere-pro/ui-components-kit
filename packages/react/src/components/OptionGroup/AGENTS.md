---
description: 'The folder of the OptionGroup for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# OptionGroup

**Bottom line:** A question of a form with 2 to 6 answers that are all in view, where the user picks 1. A Select asks the same in less space.

## Why

All files of the OptionGroup are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/OptionGroup.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/OptionGroup.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/OptionGroup): the same part, with the same files

## How

| File | Role |
|---|---|
| `OptionGroup.stories.ts` | The states in Storybook, each with its check |
| `OptionGroup.test.ts` | The tests of the HTML that it renders |
| `OptionGroup.tsx` | The component. An app gets this file |
| `example/OptionGroup.tsx` | The example: the code to copy for a first use |
| `example/OptionGroupExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Option](../Option)
- Shared files: [checked.ts](../../checked.ts), [form/FilledLine.tsx](../../form/FilledLine.tsx), [form/FormMessage.tsx](../../form/FormMessage.tsx), [form/controls.ts](../../form/controls.ts), [form/use-filled.ts](../../form/use-filled.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
