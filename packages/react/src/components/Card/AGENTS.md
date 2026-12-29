---
description: 'The folder of the Card for React: its files, what it needs and where its rules are.'
tags: [react, component]
timestamp: 2026-12-25T23:45:00Z
---

# Card

**Bottom line:** A block for 1 item of a page, with a title, a text, more content and its buttons. Use it when no other component fits the item.

## Why

All files of the Card are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Card.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Card.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Card): the same part, with the same files

## How

| File | Role |
|---|---|
| `Card.test.ts` | The tests of the HTML that it renders |
| `Card.tsx` | The component. An app gets this file |
| `example/Card.tsx` | The example: the code to copy for a first use |
| `example/CardExample.stories.ts` | Shows the example in Storybook |
| `stories/Card.stories.ts` | The states in Storybook, each with its check |
| `stories/CardActions.tsx` | Used by the stories only |
| `stories/CardOwnWidths.stories.ts` | More cases in Storybook, each with its check |
| `stories/OwnWidths.tsx` | Used by the stories only |

The component needs:

- Other components: [Kicker](../Kicker)
- Shared files: [checked.ts](../../checked.ts), [has-content.ts](../../has-content.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
