---
description: 'The folder of the Menu for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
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
| `Menu.svelte` | The component. An app gets this file |
| `Menu.test.ts` | The tests of the HTML that it renders |
| `example/Menu.svelte` | The example: the code to copy for a first use |
| `example/MenuExample.stories.ts` | Shows the example in Storybook |
| `stories/Menu.stories.ts` | The states in Storybook, each with its check |
| `stories/MenuPlaces.stories.ts` | More cases in Storybook, each with its check |
| `stories/MenuPlaces.svelte` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [icon-named.ts](../../icon-named.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/MenuPlaces.svelte` puts a Menu at 3 edges of the page.
