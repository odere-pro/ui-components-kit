---
description: "Decision record: 7 test layers, pattern pages in the fixture app, and a command that puts known faults in the code to prove the tests."
tags: [adr, testing]
timestamp: 2026-12-22T13:30:00Z
---

# ADR 0020: Test in 7 layers, and prove the tests with known faults

Bottom line: each fault has 1 cheapest layer that must see it. A command puts known faults in a copy of the code and fails when that layer stays green. This record is Accepted.

## Status

Accepted on 2026-12-22. The owner approved the plan, with 2 limits: Astro only, and the fault command does not run in `make check`.

## Context

An evaluation of the tests put 65 faults in the code. The tests found 58. Each of the 7 others was on a real page, under a real pointer or in a layout that no story showed. The tests of each single component were good. No file told which layer a test belongs to, so nothing stopped a new test in a layer that cannot see the fault.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Add the missing tests, and no more. | The next gap stays unseen until a user finds it. |
| B | Use a mutation test tool on each package. | Such a tool does not change `.astro` or CSS files, and most of the missed faults were in CSS. |
| C (chosen) | Add the tests, name the layers, and keep a small list of known faults. | A person adds a fault to the list by hand. |

## Decision

- 7 layers: core, tokens, css, render, story, page and image. [Test a component](../guides/test-a-component.md) tells which one to use.
- A composition of components gets a page in `fixtures/astro-app/src/pages/pattern/`, because only that app uses the packed components, their scripts and a real pointer.
- `scripts/faults-data.mjs` holds the known faults. `make test faults` puts each one in a temporary copy and runs the 1 layer that must find it.
- The command runs by hand and each night. It takes minutes, and it tests the tests, not the change. The nightly run splits the faults into jobs that run at the same time. Each fault of the layer measure has its own job, because each run of that layer takes minutes.
- CI runs the page layer in Chromium and WebKit. The stories run in Chromium only: the evaluation ran them in WebKit 1 time and found no difference.

## Consequences

- `make check` fails when a change moves the text that a known fault replaces. The person who makes the change corrects the fault in the list.
- A fault that no layer can see is a gap. Add the test first, then the fault.
- A caught fault counts only if the same tests pass with no fault, and if a test ran.
- Firefox has no test. `fixtures/astro-app/TODO.md` holds the open item.

Back to the [index of the records](README.md).
