---
description: "Decision record: keep one vocabulary and one UX and UI design standard."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0009: Keep one vocabulary and one UX and UI design standard

Bottom line: The project has its own approved vocabulary and a design standard written in Simplified Technical English for designers.

## Status

Accepted on 2026-12-20.

## Context

Without one word for one thing, names drift between specs, props, CSS classes and Figma. Work from many agents drifts faster.

## Decision

Phase 2 adds the folder docs/standard. Its vocabulary file gives one approved term for each thing, with its definition and the terms not to use. Token names, prop names, class names, spec headings and Figma names come from it. Its design-standard file gives the spec format, the rules a component meets and the definition of done. A vocabulary lint in `make check` fails on an unapproved term.

## Consequences

- A new word needs an entry in the vocabulary first.
- The vocabulary is never cut when time runs out.

Back to the [index of the records](README.md).
