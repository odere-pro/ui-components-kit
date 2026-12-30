---
description: 'The folder of the Frame for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Frame

**Bottom line:** The outer columns of an app screen. The navigation is at the side or at the top, the content is in the middle, and a right column is optional. For a document, use a DocLayout.

## Why

All files of the Frame are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Frame.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Frame.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Frame): the same part, with the same files

## How

| File | Role |
|---|---|
| `Frame.astro` | The component. An app gets this file |
| `Frame.test.ts` | The tests of the HTML that it renders |
| `example/Frame.astro` | The example: the code to copy for a first use |
| `example/FrameExample.stories.ts` | Shows the example in Storybook |
| `stories/Frame.stories.ts` | The states in Storybook, each with its check |
| `stories/FrameBars.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameControls.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameGlass.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameSides.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameTop.stories.ts` | More cases in Storybook, each with its check |
| `stories/StoryBar.astro` | Used by the stories only |
| `stories/StoryBarList.astro` | Used by the stories only |
| `stories/StoryNotice.astro` | Used by the stories only |

The component needs:

- Other components: [Button](../Button)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/StoryBar.astro` puts 2 texts in the top bar. `stories/StoryBarList.astro` puts a button with an open list in the top bar. `stories/StoryNotice.astro` puts a bar with a notice at the top of the main slot, and it stays there.
