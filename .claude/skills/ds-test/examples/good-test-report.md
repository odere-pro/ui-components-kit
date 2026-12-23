---
description: "A good test report: a hover test with a real pointer, and its proof."
tags: [skills, ds-test, example]
timestamp: 2026-12-22T13:30:00Z
---

# Good example: a hover test with a real pointer

````markdown
Fault: a quiet Button does not react when the pointer is on it
Layer: page, because a story sends simulated events that do not turn on `:hover`
Test: fixtures/astro-app/test/pointer.test.mjs > a quiet Button shows rest, hover and held
Expected value from: the token `--ui-color-fill-quiet-hover`

| Run | Command | Result |
|---|---|---|
| no fault | `make pkg fixture` | 101 of 101 pass, exit 0 |
| fault in | `make pkg fixture` | the test fails: "hover: background", exit 1 |

Known fault: quiet-hover
Images: none
Defects found: none
````

Why it is good:

- The layer can see the fault, and the report tells why a cheaper one cannot.
- The expected value comes from the token, not from a run.
- The same command passes with no fault and fails with the fault.
