---
description: "Decision record: the component library and the Claude Code plugins are in one repo, ui-components-kit."
tags: [adr, release]
timestamp: 2026-12-23T18:00:00Z
---

# ADR 0025: Keep the library and the plugins in one repo

Bottom line: `odere-pro/ui-components-kit` holds the packages, the Storybook and the Claude Code plugins. This record is Superseded.

## Status

Superseded on 2026-12-24 by [record 0026](0026-the-plugins-have-their-own-repo.md). It was accepted on 2026-12-23, and it replaced the part of [ADR 0024](0024-component-facts-in-the-packages.md) that gives the plugins their own repo.

## Context

- The library and the plugins had 2 repos with 2 gates, 2 sets of rules and 2 addresses.
- A change of the component facts needs a change of `astro-kit`. With 2 repos, that is 2 pull requests.
- Users know the marketplace and the packages under one name.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | 2 repos | A change of the facts can break a plugin, and no check sees it |
| B (chosen) | One repo with the name of the marketplace | The first install of a plugin copies the whole repo |

## Decision

- The history of the library is in this repo as 1 commit for each milestone.
- The plugins are in `plugins/`, and the marketplace list is in `.claude-plugin/`.
- `make plugin all` holds the checks of the plugins. `make check` runs it only when a plugin or its tools changed.
- The lint tools of the library do not read `plugins/`. The lints of `house-rules` do not read the folders of the library.
- npm holds the components only.

## Consequences

- One pull request can change the facts and the skill that reads them.
- A check of the plugins needs `uv` and a clone of `odere-pro/agentic-dev-kit`. `ci.yml` pins its commit.
- The first install of a plugin takes longer, because the repo holds the library and its history.

Back to the [index of the records](README.md).
