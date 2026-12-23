---
description: "Decision record: keep the owner in the loop for each reference."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0011: Keep the owner in the loop for each reference

Bottom line: The owner validates each batch of references before anything enters the system.

## Status

Accepted on 2026-12-20.

## Context

Taste is a human judgment. An agent that picks references on its own drifts from what the owner likes.

## Decision

The researcher delivers one category at a time, as a visual review board with a short note on each candidate. The owner marks each item like, dislike or want. The verdicts go to the taste file in the folder docs/references, which phase 2 adds. Only liked items enter the reference library. Rejected items are listed as avoid. The next board builds on the taste profile. A direction proposal uses only marked items, and the owner picks one.

## Consequences

- Research waits for the owner at each board.
- The team works on tooling and the standard while a board waits.

Back to the [index of the records](README.md).
