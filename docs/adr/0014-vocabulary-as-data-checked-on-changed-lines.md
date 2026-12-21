---
description: "Decision record: keep the vocabulary as CSV data, check only the lines that a change adds, and work together with the STE skill."
tags: [adr, docs]
timestamp: 2026-12-21T12:00:00Z
---

# ADR 0014: Keep the vocabulary as data and check the changed lines

Bottom line: The approved terms will be data in `docs/standard/vocabulary.csv`. The vocabulary check will read only the lines that a change adds. The skill for Simplified Technical English (STE) will keep each term.

## Status

Accepted on 2026-12-21. This record adds to [record 0009](0009-own-vocabulary-and-design-standard.md) and follows [record 0008](0008-affected-only-checks.md).

## Context

The first vocabulary was a set of Markdown tables. The check had to parse the tables, and code had no way to read the terms. The check also read whole files. Then an agent had to change lines that it did not write. The STE vocabularies of `house-rules` list some approved terms of the project, for example `Link`, as words not to use.

## Decision

- The terms and the groups will be CSV data in `docs/standard/`. People and code will read the same files.
- The vocabulary check will read only the lines that a change adds, at the points of record 0008.
- The Claude Code hook will also read the lines that each edit adds. Then an agent finds a fault when it writes the line, not at the commit.
- The vocabulary will add to the STE skill: the terms will be its project glossary, and the STE checker will keep each term.
- [vocabulary.md](../standard/vocabulary.md) will tell how the check works.

## Consequences

- An agent fixes only its own lines, so a change stays small.
- An old word stays in a line that no change touches until the nightly run or a change of the vocabulary finds it.
- Code in `packages/` can read the same file, for example to make a type of the states.

Back to the [index of the records](README.md).
