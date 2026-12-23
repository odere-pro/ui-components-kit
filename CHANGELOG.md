---
description: "The changes of each plugin, for each version."
tags: [changelog, root]
timestamp: 2026-12-23T12:00:00Z
---

# Changelog

This file lists the changes of each plugin release. The owner sets the tags.

## Not released

### astro-kit 0.1.0: the first version

- 8 skills for an app with the `@odere-pro` components: set up, build, compose, theme, check, test, debug and upgrade.
- 3 read-only commands: `ui_astro.facts`, `ui_astro.audit` and `ui_astro.theme`. They read the facts of the installed version.

### design-principles 0.1.0: the first version

- 4 skills: plan a screen, review an interface, choose colours and design an interface for an agent.
- 69 principles in 8 topics, each with an ID, a source and a way to check it.
- 2 read-only commands: `ui_principles.contrast` and `ui_principles.sources`.

### storybook-kit 0.2.0: it moves to this marketplace

- The plugin moves here from the marketplace `agentic-dev-kit`. Its skills and commands keep their names.
- The new skill `storybook-design` plans the stories before anyone writes them.
- The new command `devkit_storybook.states` lists each closed prop value and the stories that prove it.
- The skills give the command form that works with only this plugin installed.
