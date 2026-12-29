---
description: "Decision record: the pre-push hook runs only the light checks, and CI runs the package tests and the fixture apps."
tags: [adr, ci, hooks]
timestamp: 2026-12-28T02:50:00Z
---

# ADR 0035: Run only the light checks before a push

Bottom line: the `pre-push` hook runs `make test gates`. CI runs each command of `make check`, and the job `CI passed` gives 1 result for all jobs.

## Status

Accepted on 2026-12-28 by the owner. It replaces 1 point of [record 0008](0008-affected-only-checks.md): the full affected run is no longer on pre-push.

## Context

- The hook ran `make check`, about 5 minutes. CI ran the same commands again.
- Many sessions share 1 computer, and only 1 heavy run can start at a time. A push waited for the runs of the other sessions.
- The slow hook made people push with `--no-verify`. This also skips the check of the tags.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Keep `make check` in the hook | A push waits for minutes, and people skip the hook |
| B (chosen) | Run `make test gates` in the hook | CI, not the hook, finds a failed package test |
| C | Run no check in the hook | A red line can reach the public repo before CI finds it |

## Decision

- `pre-push` refuses each tag, finds the base and runs `make -j4 --no-print-directory test gates`. On 2026-12-28 this took 11 s on an M1 Pro with 10 cores, and 19 s with 1 job.
- The hook does not run `make test lint`, `make test affected` or `make pkg fixture-changed`. The `pre-commit` hook still checks the lint, the format and the types of the staged files.
- The job `CI passed` of `ci.yml` waits for each other job. It fails when a job failed, was cancelled or was skipped.
- `make check` stays the full local check.

## Consequences

- A push needs no place in the queue for heavy runs.
- A branch on GitHub can have a failed test until its CI run ends. Merge only when `CI passed` is green.
- `CI passed` can be the 1 required check of `main`. A new job of `ci.yml` must be in its `needs`, and `scripts/ci-passed.test.mjs` checks this.

Back to the [index of the records](README.md).
