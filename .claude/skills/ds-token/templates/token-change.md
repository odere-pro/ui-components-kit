---
description: "The template of the report of a token change."
tags: [skills, ds-token, template]
timestamp: 2026-12-21T12:54:24Z
---

# Template: the report of a token change

Copy the template below. Replace each field in angle brackets.

````markdown
Token: <path> (<layer: primitive, semantic or component>)
Change: <old value or name> to <new value or name>
Why: <the reason, and the choice of the owner when it is a look value>
Packages that changed: <package>, <package>
Changeset: <file in .changeset/>

| Command | Exit code |
|---|---|
| `make check` | <code> |
| contrast test | <code> |
| `pnpm --filter @odere-pro/ui-components-kit-astro run test` | <code> |
| `pnpm --filter @odere-pro/ui-components-kit-svelte run test` | <code> |
````
