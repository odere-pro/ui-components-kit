---
description: "Decision record: the Claude Code plugins are in their own repo, ui-components-marketplace, and this repo holds the component library only."
tags: [adr, release]
timestamp: 2026-12-24T02:00:00Z
---

# ADR 0026: Give the plugins their own repo

Bottom line: `odere-pro/ui-components-marketplace` holds the Claude Code plugins. This repo holds the packages, the specs and the Storybooks. This record is Accepted.

## Status

Accepted on 2026-12-24. The owner chose 2 repos. This record replaces [ADR 0025](0025-one-repo-for-the-library-and-the-plugins.md).

## Context

- For one day, this repo held the library and the plugins.
- Claude Code clones the whole repo of a marketplace. A user of a plugin then gets about 60 MB, and the plugins are about 1 MB.
- The library and the plugins have different users, different releases and different tools: pnpm and npm for one, Python and GitHub for the other.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | One repo | Each install copies the library. Python tools run in a TypeScript repo |
| B (chosen) | The plugins move to a new repo | A change of the facts needs a second pull request there |
| C | The library moves to a new repo | The Storybook address, the package links and the open pull requests change |

## Decision

- The plugins, their tests and the marketplace list are in `odere-pro/ui-components-marketplace`, with their own history and gate.
- This repo keeps its name, its Storybook address and the component facts in `dist/facts/` of each library package.
- npm holds the components only.

## Consequences

- After a change of the component facts, run `make facts` in the marketplace repo. The tests of `astro-kit` then show what breaks. No check in this repo sees it.
- `make check` in this repo needs no Python and no clone of `agentic-dev-kit`.

Back to the [index of the records](README.md).
