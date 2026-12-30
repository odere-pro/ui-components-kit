---
description: 'The folder of the Menu for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Menu

**Bottom line:** A button that opens a short list of actions for 1 item, such as copy, pin and delete. A Popover opens a panel with any other content.

## Why

All files of the Menu are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Menu.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Menu.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Menu): the same part, with the same files

## How

| File | Role |
|---|---|
| `Menu.test.ts` | The tests of the HTML that it renders |
| `Menu.tsx` | The component. An app gets this file |
| `example/Menu.tsx` | The example: the code to copy for a first use |
| `example/MenuExample.stories.ts` | Shows the example in Storybook |
| `stories/Menu.stories.ts` | The states in Storybook, each with its check |
| `stories/MenuPlaces.stories.ts` | More cases in Storybook, each with its check |
| `stories/MenuPlaces.tsx` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [icon-named.ts](../../icon-named.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/MenuPlaces.tsx` puts a Menu at 3 edges of the page.
