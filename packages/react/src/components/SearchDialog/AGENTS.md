---
description: 'The folder of the SearchDialog for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# SearchDialog

**Bottom line:** A window on top of the page where the user finds a page, a record or an action of the full app by its name. A shortcut or a button opens it.

## Why

All files of the SearchDialog are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/SearchDialog.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/SearchDialog.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/SearchDialog): the same part, with the same files

## How

| File | Role |
|---|---|
| `SearchDialog.test.ts` | The tests of the HTML that it renders |
| `SearchDialog.tsx` | The component. An app gets this file |
| `example/SearchDialog.tsx` | The example: the code to copy for a first use |
| `example/SearchDialogExample.stories.ts` | Shows the example in Storybook |
| `parts/EndRow.tsx` | A helper of the component |
| `parts/SearchResults.tsx` | A helper of the component |
| `stories/SearchDialog.stories.ts` | The states in Storybook, each with its check |
| `stories/SearchDialogKeys.stories.ts` | More cases in Storybook, each with its check |
| `stories/SearchDialogPlaces.stories.ts` | More cases in Storybook, each with its check |
| `stories/SearchPlace.tsx` | Used by the stories only |
| `use-search-window.ts` | A helper of the component |

The component needs:

- Other components: [Button](../Button), [Link](../Link), [VisuallyHidden](../VisuallyHidden)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [events.ts](../../events.ts), [icon-named.ts](../../icon-named.ts), [use-root.ts](../../use-root.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- React draws the message and the list of results 1 time, in `parts/SearchResults.tsx` with `memo`. After that only `core` changes them.
- The icons go into the `template` as HTML text, because React puts the children of a `template` outside its `content`.
- With `remote`, a new array of `groups` ends the loading state. An app keeps the same array until the answer comes.
