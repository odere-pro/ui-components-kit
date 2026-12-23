---
description: "The template of the report of a new or changed test."
tags: [skills, ds-test, template]
timestamp: 2026-12-22T13:30:00Z
---

# Template: the report of a test

Copy the template below. Replace each field in angle brackets.

````markdown
Fault: <what the user sees when it breaks>
Layer: <core, tokens, css, render, story, measure, page or image>, because <why no cheaper layer sees it>
Test: <file> > <name of the test>
Expected value from: <spec, rule or token>

| Run | Command | Result |
|---|---|---|
| no fault | <command> | <pass of total, exit code> |
| fault in | <the same command> | <failed test and its message, or "not proven" and why> |

Known fault: <id in scripts/faults-data.mjs, or "not new">
Images: <each new or changed baseline that you looked at, or "none">
Defects found: <each defect, or "none">
````
