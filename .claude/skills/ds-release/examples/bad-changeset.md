---
description: "A bad changeset: a wrong bump and a line for the author."
tags: [skills, ds-release, example]
timestamp: 2026-12-21T12:54:24Z
---

# Bad example: a wrong bump and a line for the author

````markdown
---
'@odere-pro/ui-components-kit-tokens': major
'@odere-pro/ui-components-kit-css': major
---

fix stuff from review
````

Why it is bad:

- A fix with no change to the interface is not a `major` bump.
- `@odere-pro/ui-components-kit-css` did not change, but the file names it.
- The line tells the user nothing about the change.
