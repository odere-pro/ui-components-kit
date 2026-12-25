---
description: "Decision record: build each component three times, natively."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0001: Build each component three times, natively

Bottom line: Each component has one native version for Astro, one for Svelte and one for React. The versions share tokens, styles, specs and behaviour logic.

## Status

Accepted on 2026-12-20.

## Context

Developers use Astro, SvelteKit or React. A wrapper or a compiled cross-framework component gives an unnatural result in each framework and hides the DOM.

## Decision

Each component is built three times from one spec. The shared parts live once: tokens in `@odere-pro/ui-components-kit-tokens`, styles in `@odere-pro/ui-components-kit-css`, behaviours and component contracts in `@odere-pro/ui-components-kit-core`. A parity end-to-end test mounts the three versions and checks that they behave the same.

## Consequences

- Each component costs three implementations.
- The spec is the source. A version that differs from the spec is a defect.
- The parity test is the proof. It starts when a second library exists.

Back to the [index of the records](README.md).
