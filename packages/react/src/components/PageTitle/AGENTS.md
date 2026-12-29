---
description: 'The folder of the PageTitle for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# PageTitle

**Bottom line:** The large title of an app screen with 1 opening sentence, on a soft ink background. A page has 1. A DocLayout writes its own title.

## Why

All files of the PageTitle are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/PageTitle.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/PageTitle.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/PageTitle): the same part, with the same files

## How

| File | Role |
|---|---|
| `PageTitle.test.ts` | The tests of the HTML that it renders |
| `PageTitle.tsx` | The component. An app gets this file |
| `example/PageTitle.tsx` | The example: the code to copy for a first use |
| `example/PageTitleExample.stories.ts` | Shows the example in Storybook |
| `stories/AppScreen.tsx` | Used by the stories only |
| `stories/LandingScreen.tsx` | Used by the stories only |
| `stories/PageTitle.stories.ts` | The states in Storybook, each with its check |
| `stories/PageTitleFramed.stories.ts` | More cases in Storybook, each with its check |
| `stories/PageTitleLanding.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Other components: [Lead](../Lead)
- Shared files: [checked.ts](../../checked.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/AppScreen.tsx` puts a PageTitle in the slot `header` of a Frame.
