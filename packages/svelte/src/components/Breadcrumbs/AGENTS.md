---
description: 'The folder of the Breadcrumbs for Svelte: its files, what it needs and where its rules are.'
tags: [svelte, component]
timestamp: 2026-12-25T23:45:00Z
---

# Breadcrumbs

**Bottom line:** The path from the top of an app to the open page, where each level above the page is a link. It shows the place of a deep page, not all pages of the app.

## Why

All files of the Breadcrumbs are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Breadcrumbs.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Breadcrumbs.md): when to use it, and the mistakes
- [The Astro version](../../../../astro/src/components/Breadcrumbs): the same part, with the same files

## How

| File | Role |
|---|---|
| `Breadcrumbs.stories.ts` | The states in Storybook, each with its check |
| `Breadcrumbs.svelte` | The component. An app gets this file |
| `Breadcrumbs.test.ts` | The tests of the HTML that it renders |
| `example/Breadcrumbs.svelte` | The example: the code to copy for a first use |
| `example/BreadcrumbsExample.stories.ts` | Shows the example in Storybook |

The component needs:

- Other components: [Link](../Link)
- Shared files: [checked.ts](../../checked.ts), [given-props.ts](../../given-props.ts), [root-attributes.ts](../../root-attributes.ts)
- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`, `@odere-pro/ui-components-kit-icons`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".
