---
description: "Decision record: design the look from collected references and principles."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0010: Design the look from collected references and principles

Bottom line: The look comes from collected references and principles. It is not a default look.

## Status

Accepted on 2026-12-20.

## Context

A default look from a generator is generic. The owner wants a look that is chosen on purpose.

## Decision

Research comes before the tokens are restructured. Phase 2 adds the folder docs/principles. It holds the principles in our own words, with sources. Phase 2 also adds the folder docs/references. It holds the reference library: design systems, product UIs, fonts, icon sets and colour combinations. Fonts, icon sets and data sets need an open licence, recorded in the licences file of that folder. `make redline licences` enforces this. No colour, font, icon set or scale becomes the default theme before the owner picks a direction.

## Consequences

- Research delays the token work. The tooling work runs in parallel.
- Each third-party asset needs a licence row.

Back to the [index of the records](README.md).
