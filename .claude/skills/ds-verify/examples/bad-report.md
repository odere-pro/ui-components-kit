---
description: "A bad report of the ds-verify skill: it says green with no evidence."
tags: [skills, ds-verify, example]
timestamp: 2026-12-21T12:54:24Z
---

# Bad example: a report with no evidence

````markdown
I checked everything. All tests pass and the repo is green, so the change is ready to merge.
````

Why it is bad:

- It gives no command and no exit code. The reader cannot see what ran.
- A Markdown file changed, but the report does not show `make docs-check`.
- "Ready to merge" is a decision of the owner, not of a check.
