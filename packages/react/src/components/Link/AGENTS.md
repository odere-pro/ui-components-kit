---
description: 'The folder of the Link for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Link

**Bottom line:** A text that takes the user to another page, another site or another place on the page. For an action, use a Button.

## Why

All files of the Link are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Link.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Link.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Link): the same part, with the same files

## How

| File | Role |
|---|---|
| `Link.stories.ts` | The states in Storybook, each with its check |
| `Link.test.ts` | The tests of the HTML that it renders |
| `Link.tsx` | The component. An app gets this file |
| `example/Link.tsx` | The example: the code to copy for a first use |
| `example/LinkExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [Icon.tsx](../../Icon.tsx), [checked.ts](../../checked.ts), [has-content.ts](../../has-content.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
