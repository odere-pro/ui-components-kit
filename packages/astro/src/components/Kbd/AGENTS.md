---
description: 'The folder of the Kbd for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Kbd

**Bottom line:** The keys of a shortcut as small key signs, such as ⌘ K. It is a text that tells which keys to press, and a press on it does nothing.

## Why

All files of the Kbd are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Kbd.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Kbd.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Kbd): the same part, with the same files

## How

| File | Role |
|---|---|
| `Kbd.astro` | The component. An app gets this file |
| `Kbd.stories.ts` | The states in Storybook, each with its check |
| `Kbd.test.ts` | The tests of the HTML that it renders |
| `example/Kbd.astro` | The example: the code to copy for a first use |
| `example/KbdExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [page-binds.ts](../../page-binds.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
