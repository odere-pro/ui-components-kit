---
description: 'The folder of the ModeSwitch for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# ModeSwitch

**Bottom line:** A button with a sun or a moon that changes the full page between the dark mode and the light mode. It keeps the choice for the next visit. For another setting, use a Checkbox or a Button.

## Why

All files of the ModeSwitch are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/ModeSwitch.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/ModeSwitch.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/ModeSwitch): the same part, with the same files

## How

| File | Role |
|---|---|
| `ModeSwitch.stories.ts` | The states in Storybook, each with its check |
| `ModeSwitch.svelte` | The component. An app gets this file |
| `ModeSwitch.test.ts` | The tests of the HTML that it renders |
| `example/ModeSwitch.svelte` | The example: the code to copy for a first use |
| `example/ModeSwitchExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts), [while-shown.ts](../../while-shown.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
