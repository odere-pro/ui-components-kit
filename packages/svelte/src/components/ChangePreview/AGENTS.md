---
description: 'The folder of the ChangePreview for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ChangePreview

**Bottom line:** 1 change that an agent plans, shown as a diff with Apply and Discard. Nothing happens before the user decides, and the decision is for the full change.

## Why

All files of the ChangePreview are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ChangePreview.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ChangePreview.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ChangePreview): the same part, with the same files

## How

| File | Role |
|---|---|
| `ChangePreview.stories.ts` | The states in Storybook, each with its check |
| `ChangePreview.svelte` | The component. An app gets this file |
| `ChangePreview.test.ts` | The tests of the HTML that it renders |
| `example/ChangePreview.svelte` | The example: the code to copy for a first use |
| `example/ChangePreviewExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [AgentLine](../AgentLine), [Button](../Button)
- Shared files: [checked.ts](../../checked.ts), [diff/DiffCode.svelte](../../diff/DiffCode.svelte), [events.ts](../../events.ts), [focus.ts](../../focus.ts), [given-props.ts](../../given-props.ts), [new-change.svelte.ts](../../new-change.svelte.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
