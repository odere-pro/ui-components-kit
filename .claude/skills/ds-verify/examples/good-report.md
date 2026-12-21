---
description: "A good report of the ds-verify skill: one check failed."
tags: [skills, ds-verify, example]
timestamp: 2026-12-21T12:54:24Z
---

# Good example: a report with one failed check

````markdown
Changed files: 1 (docs/guides/change-a-guide.md)

| Command | Exit code | Last line of the output |
|---|---|---|
| `make check` | 0 | vocab-check: 74 terms, 110 deny words, 1 files, changed lines since origin/main, ok |
| `make docs-check` | 2 | docs/guides/change-a-guide.md:14: the link to write-a-specs.md does not resolve |

Not run: none.
Result: not green: `make docs-check`.
````

Why it is good:

- Each command has its exit code and the last line of its output.
- The rows come from the checks table: a Markdown file needs `make docs-check`.
- The result names the command that failed. It does not say "green".
