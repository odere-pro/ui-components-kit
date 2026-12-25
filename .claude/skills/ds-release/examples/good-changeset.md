---
description: "A good changeset: a patch for a fix, in the words of the user."
tags: [skills, ds-release, example]
timestamp: 2026-12-21T12:54:24Z
---

# Good example: a patch for a fix

File `.changeset/round-space-steps.md`:

````markdown
---
'@odere-pro/ui-components-kit-tokens': patch
---

Round each space step to a whole pixel, so that the borders line up.
````

Why it is good:

- A fix with no change to the interface is a `patch`.
- It names only the package that changed.
- The line tells the user what changes for them.
