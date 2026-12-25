---
description: "A good component change: it follows the loop from the spec."
tags: [skills, ds-component, example]
timestamp: 2026-12-21T12:54:24Z
---

# Good example: a change that follows the loop

````markdown
Component: Badge
Spec: specs/badge.md

| Layer | File |
|---|---|
| css | packages/css/src/badge.css |
| core | packages/core/src/badge.ts |
| astro | packages/astro/src/components/Badge/Badge.astro |
| svelte | packages/svelte/src/components/Badge/Badge.svelte |

Stories: 4, 1 for each fixture and each variant
Tests: render finds a wrong role, story finds a low contrast, both seen to fail
Pattern page: in no pattern
Checks: `pnpm --filter @odere-pro/ui-components-kit-astro run test` 0, `pnpm --filter @odere-pro/ui-components-kit-svelte run test` 0, `pnpm --filter @odere-pro/ui-components-kit-parity run test` 0, `make check` 0
Reviews: ds-a11y-reviewer pass, ds-design-reviewer pass
Open: none
````

Why it is good:

- The spec came first, and each layer has its file.
- Each fixture and each variant has a story.
- The checks and the reviews have a result.
