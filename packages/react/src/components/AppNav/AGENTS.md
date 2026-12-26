---
description: 'The folder of the AppNav for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# AppNav

**Bottom line:** The links between the pages of an app: a list in the side column, and a top bar with a menu button on a phone.

## Why

All files of the AppNav are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/AppNav.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/AppNav.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/AppNav): the same part, with the same files

## How

| File                               | Role                                          |
| ---------------------------------- | --------------------------------------------- |
| `AppNav.svelte`                    | The component. An app gets this file          |
| `AppNav.test.ts`                   | The tests of the HTML that it renders         |
| `example/AppNav.svelte`            | The example: the code to copy for a first use |
| `example/AppNavExample.stories.ts` | Shows the example in Storybook                |
| `stories/AppNav.stories.ts`        | The states in Storybook, each with its check  |
| `stories/AppNavFramed.stories.ts`  | More cases in Storybook, each with its check  |
| `stories/AppNavFramed.svelte`      | Used by the stories only                      |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [icon-named.ts](../../icon-named.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/AppNavFramed.svelte` puts an AppNav in the left slot of a Frame, with or without a control in its slot `end`. A story outside a Frame shows only the look of the side column.
