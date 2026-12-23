---
description: "Decision record: work with a team of agents, with state in files and fresh sessions."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0013: Work with a team of agents, with state in files and fresh sessions

Bottom line: A team of agents with roles and fitting models delivers the work. State lives in files. Each phase starts in a fresh session.

## Status

Accepted on 2026-12-20.

## Context

A long session fills its context and loses facts. A task needs a small, clean context.

## Decision

The `team-build` plugin runs the roles. Each agent gets a task card and a list of files to read, and answers in a short form. Pass or fail comes from the exit codes of acceptance commands, not from prose. One task for each lane (code, docs and qa) runs at the same time. Bigger streams with separate files run in their own git worktrees and merge through pull requests. The plan, the profile and the task files are local working files in `tmp/plan/`, which git ignores and which no tracked file links to. A decision that must last goes to `docs/adr/`. The owner stops the run after the task plan of each phase, at each reference board, at the design direction pick, at a large replan or blocked task, and before the first publish.

## Consequences

- The repo is public. The plan holds internal process, so it stays local.
- A fresh session resumes from the handover file alone.

Back to the [index of the records](README.md).
