---
description: "A bad test report: the test reads the text of a rule and was never seen to fail."
tags: [skills, ds-test, example]
timestamp: 2026-12-22T13:30:00Z
---

# Bad example: a hover test that reads only the rule

````markdown
I added a play test to Button.stories.ts. It calls userEvent.hover and then
reads the :hover rule from the style sheet. All tests pass, so hover is covered.
The first run was slow, so I made the limit 15 seconds.
````

Why it is bad:

- `userEvent.hover` does not turn on `:hover`. The test reads the text of the rule, and it passes when another rule wins.
- Nobody put the fault in, so the report cannot say that the test finds it.
- A longer limit hides a slow machine or a real fault.
