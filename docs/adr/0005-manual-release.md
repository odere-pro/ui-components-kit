---
description: "Decision record: release by hand first, with a changelog from day one."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0005: Release by hand first, with a changelog from day one

Bottom line: A release runs only from a manual workflow that the owner starts. Changesets keep the changelog from the first change.

## Status

Superseded in part on 2026-12-26 by [record 0031](0031-a-tag-starts-the-release.md): a version tag of the owner starts the release, not a start by hand. It was accepted on 2026-12-20. The changelog from day one stays.

## Context

The first publish is an owner decision. An automatic publish on a tag can release by mistake.

## Decision

The workflow `release.yml` runs on a manual trigger. It versions with Changesets, writes the changelogs, publishes with provenance and tags. No agent publishes a package or pushes a tag. `make redline release` enforces this. A later change can move the trigger to a tag push.

## Consequences

- The owner stays in control of each release.
- A release needs the owner to start the workflow.
- Each package has a changelog from the first change.

Back to the [index of the records](README.md).
