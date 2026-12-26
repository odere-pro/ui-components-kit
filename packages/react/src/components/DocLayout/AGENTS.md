---
description: 'The folder of the DocLayout for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# DocLayout

**Bottom line:** The layout of a document, a guide or a settings page: navigation on the left, the title and the text, and an optional outline on the right.

## Why

All files of the DocLayout are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/DocLayout.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/DocLayout.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/DocLayout): the same part, with the same files

## How

| File                                  | Role                                          |
| ------------------------------------- | --------------------------------------------- |
| `DocLayout.svelte`                    | The component. An app gets this file          |
| `DocLayout.test.ts`                   | The tests of the HTML that it renders         |
| `example/DocLayout.svelte`            | The example: the code to copy for a first use |
| `example/DocLayoutExample.stories.ts` | Shows the example in Storybook                |
| `stories/DocLayout.stories.ts`        | The states in Storybook, each with its check  |
| `stories/DocParts.svelte`             | Used by the stories only                      |
| `stories/DocWithParts.svelte`         | Used by the stories only                      |

The component needs:

- Other components: [Frame](../Frame), [Kicker](../Kicker)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/DocParts.svelte` gives a Part of level 2 with 2 Sections of level 3. `stories/DocWithParts.svelte` puts it in a DocLayout for the render test.
