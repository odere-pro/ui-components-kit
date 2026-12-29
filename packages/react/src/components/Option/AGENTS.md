---
description: 'The folder of the Option for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Option

**Bottom line:** 1 radio button with its label, for a group that the page draws itself. For a plain list of answers, use an OptionGroup.

## Why

All files of the Option are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Option.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Option.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Option): the same part, with the same files

## How

| File | Role |
|---|---|
| `Option.stories.ts` | The states in Storybook, each with its check |
| `Option.test.ts` | The tests of the HTML that it renders |
| `Option.tsx` | The component. An app gets this file |
| `example/Option.tsx` | The example: the code to copy for a first use |
| `example/OptionExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [form/controls.ts](../../form/controls.ts), [form/use-form-value.ts](../../form/use-form-value.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- Each radio button with the same `name` in 1 form must come from React. React 19 throws an error when it finds one that React did not draw.
