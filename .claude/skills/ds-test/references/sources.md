---
description: "Where the facts about the tests of the design library live."
tags: [skills, ds-test, reference]
timestamp: 2026-12-22T13:30:00Z
---

# Where the facts about the tests live

Bottom line: read the fact in its file. This page copies none of them.

| Fact | File |
|---|---|
| The layers, the choice of a layer, the rules and the commands | [test-a-component.md](../../../../docs/guides/test-a-component.md) |
| Why there are test layers, and why the known faults do not run in `make check` | [ADR 0020](../../../../docs/adr/0020-test-layers-and-known-faults.md) |
| Why each story is measured | [ADR 0022](../../../../docs/adr/0022-measure-each-story.md) |
| How to write a story and its `play` test | "Tests" in [packages/astro/AGENTS.md](../../../../packages/astro/AGENTS.md), and [packages/svelte/AGENTS.md](../../../../packages/svelte/AGENTS.md) for the Svelte library |
| The pages and the browser tests of the built app | [fixtures/astro-app/AGENTS.md](../../../../fixtures/astro-app/AGENTS.md) |
| The baseline images | [packages/astro/visual/AGENTS.md](../../../../packages/astro/visual/AGENTS.md) |
| The helpers that stories share | [test-kit/AGENTS.md](../../../../test-kit/AGENTS.md) |
| The expected look and behaviour of a component | `specs/<Name>.md` |
| How the components work together | [docs/patterns/](../../../../docs/patterns/README.md) |
| The check that the 2 libraries draw the same | [e2e/parity/AGENTS.md](../../../../e2e/parity/AGENTS.md) |
| The known faults | `scripts/faults-data.mjs`, `scripts/faults-browser.mjs` and `scripts/faults-svelte.mjs` |
