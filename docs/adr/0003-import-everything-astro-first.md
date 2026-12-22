---
description: "Decision record: import everything from the import source, Astro first."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0003: Import everything from the import source, Astro first

Bottom line: The first import takes all the design system parts of the import source. The Astro library comes first. Svelte and React follow.

## Status

Accepted on 2026-12-20.

## Context

The import source holds tokens, theme styles, components, layouts, behaviours, guideline text and a refined vocabulary. A partial import splits the system and leaves gaps in the vocabulary.

## Decision

The import takes the design system, the components and the vocabulary. It does not take the workbench, the command line tool or the site code of the import source. Astro goes first because the import source is an Astro project. This repo never names the import source in a tracked file or a commit message. `make redline source` enforces this.

## Consequences

- The work is large but has one direction.
- Svelte and React start from specs that the Astro work has already tested.
- The second theme from the import source is the first item in the cut order.

Back to the [index of the records](README.md).
