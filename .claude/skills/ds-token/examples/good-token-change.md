---
description: "A good token change: the value changes in the correct layer."
tags: [skills, ds-token, example]
timestamp: 2026-12-21T12:54:24Z
---

# Good example: a value change in the correct layer

````markdown
Token: color.seal (light set)
Change: points to the primitive palette.english-red.deep in place of palette.english-red.base
Why: the owner chose the deeper seal for light mode, so a white label passes (C-3, docs/references/taste.md)
Packages that changed: @odere-pro/ui-components-kit-tokens
Changeset: .changeset/deeper-seal.md

| Command | Exit code |
|---|---|
| `make check` | 0 |
| contrast test | 0 |
| `pnpm --filter @odere-pro/ui-components-kit-astro run test` | 0 |
| `pnpm --filter @odere-pro/ui-components-kit-svelte run test` | 0 |
````

Why it is good:

- The role changed, so the semantic token changed. The component style did not change.
- The choice of the owner is the reason for a look value.
- Each check has its exit code, and the contrast test ran.
