---
description: 'The folder of the Callout for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Callout

**Bottom line:** A note, a tip or a warning in a text that the reader must not miss, with an icon and a word. It is a part of the text, not the answer to an action.

## Why

All files of the Callout are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Callout.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Callout.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Callout): the same part, with the same files

## How

| File | Role |
|---|---|
| `Callout.stories.ts` | The states in Storybook, each with its check |
| `Callout.svelte` | The component. An app gets this file |
| `Callout.test.ts` | The tests of the HTML that it renders |
| `example/Callout.svelte` | The example: the code to copy for a first use |
| `example/CalloutExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
