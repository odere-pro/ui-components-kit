---
description: 'The folder of the Popover for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Popover

**Bottom line:** A button that opens a small panel with any content, such as a short form, while the page behind it stays in use. For a list of actions, use a Menu.

## Why

All files of the Popover are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Popover.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Popover.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Popover): the same part, with the same files

## How

| File | Role |
|---|---|
| `Popover.astro` | The component. An app gets this file |
| `Popover.test.ts` | The tests of the HTML that it renders |
| `example/Popover.astro` | The example: the code to copy for a first use |
| `example/PopoverExample.stories.ts` | Shows the example in Storybook |
| `stories/Popover.stories.ts` | The states in Storybook, each with its check |
| `stories/PopoverForm.astro` | Used by the stories only |
| `stories/PopoverPlaces.astro` | Used by the stories only |
| `stories/PopoverPlaces.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Other components: [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/PopoverPlaces.astro` puts a Popover at 3 edges of the page. `stories/PopoverForm.astro` is a short form for a panel.
