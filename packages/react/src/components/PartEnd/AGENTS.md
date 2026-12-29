---
description: 'The folder of the PartEnd for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# PartEnd

**Bottom line:** The links at the end of a part of a text: the part before, the part after and the source. A PartNav lists all parts.

## Why

All files of the PartEnd are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/PartEnd.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/PartEnd.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/PartEnd): the same part, with the same files

## How

| File | Role |
|---|---|
| `PartEnd.test.ts` | The tests of the HTML that it renders |
| `PartEnd.tsx` | The component. An app gets this file |
| `example/PartEnd.tsx` | The example: the code to copy for a first use |
| `example/PartEndExample.stories.ts` | Shows the example in Storybook |
| `stories/PartEnd.stories.ts` | The states in Storybook, each with its check |
| `stories/PartEndPage.stories.ts` | More cases in Storybook, each with its check |
| `stories/PartEndPage.tsx` | Used by the stories only |

The component needs:

- Other components: [Link](../Link)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
