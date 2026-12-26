---
description: 'The folder of the Frame for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Frame

**Bottom line:** The outer layout of an app screen: navigation on the left, the content in the middle, and an optional column on the right.

## Why

All files of the Frame are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Frame.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Frame.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Frame): the same part, with the same files

## How

| File | Role |
|---|---|
| `Frame.test.ts` | The tests of the HTML that it renders |
| `Frame.tsx` | The component. An app gets this file |
| `example/Frame.tsx` | The example: the code to copy for a first use |
| `example/FrameExample.stories.ts` | Shows the example in Storybook |
| `stories/Frame.stories.ts` | The states in Storybook, each with its check |
| `stories/FrameCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameControls.stories.ts` | More cases in Storybook, each with its check |
| `stories/StoryBar.tsx` | Used by the stories only |
| `stories/StoryBarList.tsx` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [has-content.ts](../../has-content.ts), [markdown/PageTexts.tsx](../../markdown/PageTexts.tsx), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/StoryBar.tsx` puts 2 texts in the top bar. `stories/StoryBarList.tsx` puts a button with an open list in the top bar.
