---
description: "A good look question: sourced options and no pick."
tags: [skills, ds-brand, example]
timestamp: 2026-12-21T12:54:24Z
---

# Good example: a question with sourced options

````markdown
Question: which accent role does the default theme use?
Why now: the `Button` spec names the accent token, and the theme has no value for it.

| Option | Source | What it gives | Limits |
|---|---|---|---|
| A: the accent of board 2 | docs/references/boards.md, row 4 | Strong focus on the main action | Low contrast on the dark ground |
| B: the accent of board 5 | docs/references/boards.md, row 9 | Calm, and fits the data charts | Close to the series colours |

No default: the owner picks. The task waits until then.
````

Why it is good:

- Each option has a source, and the question writes no colour value.
- The limits help the owner compare the options.
- The agent stops and does not pick.
