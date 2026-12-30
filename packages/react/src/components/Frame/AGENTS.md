---
description: 'The folder of the Frame for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Frame

**Bottom line:** The outer columns of an app screen. The navigation is at the side or at the top, the content is in the middle, and a right column is optional. For a document, use a DocLayout.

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
| `stories/FrameBars.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameCases.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameControls.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameGlass.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameSides.stories.ts` | More cases in Storybook, each with its check |
| `stories/FrameTop.stories.ts` | More cases in Storybook, each with its check |
| `stories/StoryBar.tsx` | Used by the stories only |
| `stories/StoryBarList.tsx` | Used by the stories only |
| `stories/StoryNotice.tsx` | Used by the stories only |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [events.ts](../../events.ts), [frame/SideToggles.tsx](../../frame/SideToggles.tsx), [has-content.ts](../../has-content.ts), [markdown/PageTexts.tsx](../../markdown/PageTexts.tsx)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/StoryBar.tsx` puts 2 texts in the top bar. `stories/StoryBarList.tsx` puts a button with an open list in the top bar. `stories/StoryNotice.tsx` puts a bar with a notice at the top of the main slot, and it stays there.
- With a `header`, the content sits in its own `div`, and without one it does not. So React mounts the content again when the `header` comes or goes, and the content loses its state. Give the `header` from the start.
