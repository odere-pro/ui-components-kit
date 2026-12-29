---
description: 'The folder of the PageFoot for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# PageFoot

**Bottom line:** The last row of a document page. It has the name of the site, the version and the date of the text, and a link to the top. A StatusBar tells how an app is now.

## Why

All files of the PageFoot are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/PageFoot.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/PageFoot.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/PageFoot): the same part, with the same files

## How

| File | Role |
|---|---|
| `PageFoot.stories.ts` | The states in Storybook, each with its check |
| `PageFoot.svelte` | The component. An app gets this file |
| `PageFoot.test.ts` | The tests of the HTML that it renders |
| `example/PageFoot.svelte` | The example: the code to copy for a first use |
| `example/PageFootExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Link](../Link)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
