---
description: 'Decision record: the owner starts a release with a version tag, and a start by hand is a dry run.'
tags: [adr, release]
timestamp: 2026-12-26T00:00:00Z
---

# ADR 0031: Start a release with a version tag

Bottom line: a tag of the shape `v1.2.3` starts `release.yml`, and only the owner sets it. A start by hand is a dry run and cannot publish. This record is Accepted.

## Status

Accepted on 2026-12-26. The owner asked for it after the first release. It replaces the trigger of [record 0005](0005-manual-release.md).

## Context

- The first release ran by hand. The same button started the dry run and the real release, with 1 input as the only difference.
- The workflow made the version commit and pushed it to `main` after the approval. A merge during the wait stopped a release, because `main` had moved.
- GitHub starts no checks for a commit that a workflow pushes. A fault in the changelogs was thus found only after the release.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Keep the start by hand | A wrong input releases. A merge stops the release |
| B | A merge of the version pull request starts the release | A merge can be a mistake, and an agent can merge |
| C (chosen) | A version tag starts the release | The owner sets 1 tag, and the versions need 1 pull request |

## Decision

- The versions and the changelogs go to `main` in a pull request, with all checks.
- The tag must equal the version of each public package. No changeset can wait, and the commit must be on `main`. `scripts/release-tag.mjs` checks this in both jobs.
- The file name `release.yml` and the environment `npm` stay. The trusted publishers on npm are tied to them.
- The environment `npm` still asks the owner before the publish.
- Red line RL-4 stays. The hooks refuse each command of an agent that sets or pushes a tag, and `make redline release` accepts only this shape of tag in a workflow.

## Consequences

- The workflow pushes nothing to `main`. A merge during a release does no harm.
- A failed publish can run again on the same commit.
- A release needs 1 more pull request.
- A tag of 1 package never starts a release, because it has another shape.

Back to the [index of the records](README.md).
