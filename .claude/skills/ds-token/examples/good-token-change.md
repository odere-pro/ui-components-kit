---
description: "A good token change: the value changes in the correct layer."
tags: [skills, ds-token, example]
timestamp: 2026-12-21T12:54:24Z
---

# Good example: a value change in the correct layer

````markdown
Token: color.accent (semantic)
Change: points to the primitive red.600 in place of red.500
Why: the owner chose the darker accent in docs/references/direction.md
Packages that changed: @odere-pro/tokens
Changeset: .changeset/darker-accent.md

| Command | Exit code |
|---|---|
| `make check` | 0 |
| contrast test | 0 |
| `pnpm --filter @odere-pro/astro run test` | 0 |
````

Why it is good:

- The role changed, so the semantic token changed. The component style did not change.
- The choice of the owner is the reason for a look value.
- Each check has its exit code, and the contrast test ran.
