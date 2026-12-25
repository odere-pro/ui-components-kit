---
description: "Decision record: use one Storybook 11 for each library."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0002: Use one Storybook 11 for each library

Bottom line: Each library has its own Storybook 11 with its own run, build and deploy commands.

## Status

Accepted on 2026-12-20.

## Context

An Astro developer must not build Svelte or React. A shared Storybook would force each person to install each framework.

## Decision

Astro, Svelte and React each get a Storybook with a light and dark mode toolbar. Each Storybook renders the shared fixtures of `@odere-pro/ui-components-kit-core`, so the three show the same cases and the parity test pairs them by story id. The Astro Storybook uses a pinned community framework add-on. It gives one story for each variant, because a static build has no live controls.

## Consequences

- Three Storybooks need three builds. The affected-only checks keep this fast.
- The community add-on is a supply risk. The version stays pinned.

Back to the [index of the records](README.md).
