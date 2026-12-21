---
description: "The template of the report of the ds-verify skill."
tags: [skills, ds-verify, template]
timestamp: 2026-12-21T12:54:24Z
---

# Template: the report of the checks

Copy the template below. Replace each field in angle brackets.

````markdown
Changed files: <count> (<path>, <path>)

| Command | Exit code | Last line of the output |
|---|---|---|
| `<command>` | <code> | <line> |

Not run: <command>: <reason>. Write "none" when each check ran.
Result: <green, or not green: the commands that failed>
````
