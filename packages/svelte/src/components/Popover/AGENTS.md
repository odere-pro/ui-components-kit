---
description: 'The folder of the Popover for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Popover

**Bottom line:** A button that opens a small panel with any content, such as a short form, while the page behind it stays in use. For a list of actions, use a Menu.

## Why

All files of the Popover are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Popover.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Popover.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Popover): the same part, with the same files

## How

| File | Role |
|---|---|
| `Popover.svelte` | The component. An app gets this file |
| `Popover.test.ts` | The tests of the HTML that it renders |
| `example/Popover.svelte` | The example: the code to copy for a first use |
| `example/PopoverExample.stories.ts` | Shows the example in Storybook |
| `stories/Popover.stories.ts` | The states in Storybook, each with its check |
| `stories/PopoverForm.svelte` | Used by the stories only |
| `stories/PopoverPlaces.stories.ts` | More cases in Storybook, each with its check |
| `stories/PopoverPlaces.svelte` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/PopoverPlaces.svelte` puts a Popover at 3 edges of the page. `stories/PopoverForm.svelte` is a short form for a panel.
