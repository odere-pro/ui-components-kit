---
description: 'The folder of the CopyButton for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# CopyButton

**Bottom line:** A button in the corner of a code block that copies the full block and tells the user the result. For a short command in a sentence, use an InlineCommand.

## Why

All files of the CopyButton are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/CopyButton.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/CopyButton.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/CopyButton): the same part, with the same files

## How

| File | Role |
|---|---|
| `CopyButton.stories.ts` | The states in Storybook, each with its check |
| `CopyButton.svelte` | The component. An app gets this file |
| `CopyButton.test.ts` | The tests of the HTML that it renders |
| `bind-with-code.ts` | A helper of the component |
| `example/CopyButton.svelte` | The example: the code to copy for a first use |
| `example/CopyButtonExample.stories.ts` | Shows the example in Storybook |
| `stories/ColouredCode.svelte` | Used by the stories only |
| `stories/CopyButtonInCell.stories.ts` | More cases in Storybook, each with its check |
| `stories/CopyButtonInCell.svelte` | Used by the stories only |
| `stories/CopyButtonPair.stories.ts` | More cases in Storybook, each with its check |
| `stories/CopyButtonPair.svelte` | Used by the stories only |
| `stories/copy-checks.ts` | Used by the stories only |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `bind-with-code.ts` shows the button when a code block comes after the mount, and hides it when the block goes.
