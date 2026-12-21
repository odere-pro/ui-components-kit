---
description: "Decision record: run visual regression in CI, with no hosted service."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0006: Run visual regression in CI, with no hosted service

Bottom line: Playwright screenshots run in the CI of the repo. The baselines live in the repo.

## Status

Accepted on 2026-12-20.

## Context

A hosted visual service adds a vendor, a key and a cost. Screenshots must come from one stable platform to be comparable.

## Decision

The baselines come from Linux CI and are committed. A test compares each story in each mode against its baseline. A change that moves a baseline needs a review of the new image.

## Consequences

- Baselines add binary files to the repo.
- A local run on another platform can differ from the baseline. CI is the reference.

Back to the [index of the records](README.md).
