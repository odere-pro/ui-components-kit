---
description: 'The folder of the Lead for Astro: its files, what it needs and where its rules are.'
tags: [astro, component]
timestamp: 2026-12-25T23:45:00Z
---

# Lead

**Bottom line:** 1 larger sentence under a heading that you build yourself. It tells the point of the page or the part. A Kicker is the label above the heading.

## Why

All files of the Lead are in this folder: the code, the example, the stories and the tests. The rules that each library shares have 1 home outside it:

- [The spec](../../../../../specs/Lead.md): the props, the look, the behaviour and the cases
- [The advice](../../../../core/advice/Lead.md): when to use it, and the mistakes
- [The Svelte version](../../../../svelte/src/components/Lead): the same part, with the same files

## How

| File | Role |
|---|---|
| `Lead.astro` | The component. An app gets this file |
| `Lead.test.ts` | The tests of the HTML that it renders |
| `example/Lead.astro` | The example: the code to copy for a first use |
| `example/LeadExample.stories.ts` | Shows the example in Storybook |
| `stories/FramedLeads.astro` | Used by the stories only |
| `stories/Lead.stories.ts` | The states in Storybook, each with its check |
| `stories/LeadFramed.stories.ts` | More cases in Storybook, each with its check |

The component needs:

- Packages: `@odere-pro/ui-components-kit-core`, `@odere-pro/ui-components-kit-css`

If you change a file or an import, run `make docs guides`. It keeps the text under "Facts".

## Facts

- `stories/FramedLeads.astro` puts Leads in a Frame.
