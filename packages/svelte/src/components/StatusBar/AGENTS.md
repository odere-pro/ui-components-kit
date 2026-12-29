---
description: 'The folder of the StatusBar for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# StatusBar

**Bottom line:** A quiet row at the bottom of each screen of an app that tells what runs and which part has a fault. Its facts are true on each page, not only for 1 item.

## Why

All files of the StatusBar are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/StatusBar.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/StatusBar.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/StatusBar): the same part, with the same files

## How

| File | Role |
|---|---|
| `StatusBar.svelte` | The component. An app gets this file |
| `StatusBar.test.ts` | The tests of the HTML that it renders |
| `example/StatusBar.svelte` | The example: the code to copy for a first use |
| `example/StatusBarExample.stories.ts` | Shows the example in Storybook |
| `stories/StatusBar.stories.ts` | The states in Storybook, each with its check |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
