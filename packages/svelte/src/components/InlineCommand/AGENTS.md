---
description: 'The folder of the InlineCommand for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# InlineCommand

**Bottom line:** A short command of 1 line in a sentence, that the user copies with 1 press on it. For a code block, use a CopyButton.

## Why

All files of the InlineCommand are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/InlineCommand.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/InlineCommand.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/InlineCommand): the same part, with the same files

## How

| File | Role |
|---|---|
| `InlineCommand.stories.ts` | The states in Storybook, each with its check |
| `InlineCommand.svelte` | The component. An app gets this file |
| `InlineCommand.test.ts` | The tests of the HTML that it renders |
| `example/InlineCommand.svelte` | The example: the code to copy for a first use |
| `example/InlineCommandExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [VisuallyHidden](../VisuallyHidden)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
