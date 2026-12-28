---
description: "Decision record: run only the checks that a change touches."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0008: Run only the checks that a change touches

Bottom line: Checks and CI/CD run only the work that a change touches or affects. Turborepo caches the rest.

## Status

Superseded in part on 2026-12-28 by [record 0035](0035-light-checks-before-a-push.md): the full affected run is in CI, not on pre-push. It was accepted on 2026-12-20. The rest stays.

## Context

A full run on each commit is slow. Slow checks make people skip them.

## Decision

`turbo run --affected` runs the tasks of the changed packages and of the packages that depend on them. Unchanged work comes from the cache, locally and in CI. Turborepo selects a task by its inputs, so a change of a rule in `docs/` runs each package test that reads the rule. The pre-commit hook runs lint and format on the staged files only. The full affected run is on pre-push and in CI. A nightly run of all checks finds drift. A change to a token or to shared CSS reaches each dependent package.

## Consequences

- The task graph and the inputs of each task must be correct, or a check is missed.
- The nightly full run is the safety net.
- `make test speed` proves a full cache hit on a second run.

Back to the [index of the records](README.md).
