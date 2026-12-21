---
description: "A bad component change: no spec and a check turned off."
tags: [skills, ds-component, example]
timestamp: 2026-12-21T12:54:24Z
---

# Bad example: no spec and a check turned off

````markdown
I added a Tooltip component in Tooltip.astro with inline styles.
The axe check failed on the dark story, so I turned it off for that story.
I will write the spec later.
````

Why it is bad:

- No spec came first. The spec is the source of the component.
- Inline styles skip the CSS file and the `--ui-*` variables.
- The agent turned off a check in place of a fix of the component.
