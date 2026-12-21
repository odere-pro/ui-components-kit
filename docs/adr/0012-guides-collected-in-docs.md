---
description: "Decision record: collect the guides in docs, with one index."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0012: Collect the guides in docs, with one index

Bottom line: The folder `docs/` is the one place to read about the system. `docs/README.md` is the index.

## Status

Accepted on 2026-12-20.

## Context

A person or an agent must find the design system, the standards and the decisions in one place.

## Decision

Each guide is a Markdown file in Simplified Technical English with a front matter block, and the index links it. The guides are the design system guide, the standards register, the vocabulary and design standard, the principles, the references, the foundations, the patterns, the how-to guides and the decision records. A docs check fails on a guide missing from the index and on a broken link. Each rule in the standards register names the check that enforces it.

## Consequences

- A new guide needs a row in the index.
- A rule with no enforcing check is a defect.

Back to the [index of the records](README.md).
