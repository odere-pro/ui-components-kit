---
description: "The template of the report of a component change."
tags: [skills, ds-component, template]
timestamp: 2026-12-21T12:54:24Z
---

# Template: the report of a component change

Copy the template below. Replace each field in angle brackets.

````markdown
Component: <Name>
Spec: specs/<name>.md

| Layer | File |
|---|---|
| css | packages/css/src/<name>.css |
| core | packages/core/src/<name>.ts |
| astro | packages/astro/src/components/<Name>/<Name>.astro |

Stories: <count>, 1 for each fixture and each variant
Checks: <command and exit code for each>
Reviews: <agent and verdict for each>
Open: <each open question, or "none">
````
