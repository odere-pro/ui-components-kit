---
description: 'The folder of the Disclosure for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Disclosure

**Bottom line:** A short label that shows and hides 1 block of more detail in its place in the page. The text under it moves down, and nothing lies over the page.

## Why

All files of the Disclosure are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Disclosure.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Disclosure.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Disclosure): the same part, with the same files

## How

| File | Role |
|---|---|
| `Disclosure.svelte` | The component. An app gets this file |
| `Disclosure.test.ts` | The tests of the HTML that it renders |
| `example/Disclosure.svelte` | The example: the code to copy for a first use |
| `example/DisclosureExample.stories.ts` | Shows the example in Storybook |
| `stories/Disclosure.stories.ts` | The states in Storybook, each with its check |
| `stories/DisclosureGroup.stories.ts` | More cases in Storybook, each with its check |
| `stories/DisclosureGroup.svelte` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
