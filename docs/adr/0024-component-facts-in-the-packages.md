---
description: "Decision record: the package of each library ships the facts of its components for an agent, and the agent plugins have their own repo."
tags: [adr, release]
timestamp: 2026-12-23T12:00:00Z
---

# ADR 0024: Ship the component facts in the packages, and keep the agent plugins in their own repo

Bottom line: the build of `@odere-pro/ui-components-kit-astro` writes the facts about each component into the package. The plugins that teach an agent to use them are in the repo `ui-components-kit`. This record is Accepted.

## Status

Accepted on 2026-12-23. The owner chose the plugins, their own repo and the licence `MIT`. [ADR 0026](0026-the-plugins-have-their-own-repo.md) confirms the own repo, after one day in this repo.

## Context

- An agent that builds a page does not know the props of the components. It guesses them, or it writes plain HTML.
- An app can stay on an old version of the components. Advice of a newer version is then wrong.
- Claude Code installs a plugin from a marketplace. A marketplace is a list in a git repo, not an npm package.
- The owner wants npm to hold the components only.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Each plugin holds the facts of the components | The facts of the plugin and the installed components can have different versions |
| B | The plugins are in this repo | The first install copies this whole repo. The checks of the plugins and of the components mix |
| C (chosen) | The packages hold the facts. The plugins have their own repo | 2 repos. A change of the shape of the facts can break a plugin |

## Decision

- The build of `@odere-pro/ui-components-kit-astro` writes `dist/facts/`: 1 file for each component, 1 for each pattern, the theme and an index.
- The facts have 3 sources. The contracts of `core` and the specs give the props. `packages/core/advice/` gives the advice that a person writes. The folder of each component gives the example ([ADR 0030](0030-component-folder-and-code-to-copy.md)).
- The advice is in `core`, because the Svelte and the React library use the same text. Each library has its own examples.
- The plugins `astro-kit`, `design-principles` and `storybook-kit` are in `ui-components-kit`. A skill reads the facts from the installed package.
- The licence of the packages is `MIT`.

## Consequences

- A new component needs an advice file and an example. The build stops when one of them is missing.
- Each example is a real file. The type check, a render test and the fixture app read it, so a wrong example fails a check.
- The skills of `.claude/skills/` stay for work on this repo. No plugin holds them.
- A change of the names or the headings in `dist/facts/` needs a change of `astro-kit`.

Back to the [index of the records](README.md).
