---
description: "Decision record: each make target is a command in a group, with help at each level and a default command for each group."
tags: [adr, docs]
timestamp: 2026-12-22T12:00:00Z
---

# ADR 0019: Call each make target as a group and a command

Bottom line: each make target is a command in a group: `make <group> [command]`. Help is available at each level, and each group has a default command. This record is Accepted.

## Status

Accepted on 2026-12-22. The owner asked for the same command form as the other projects of the owner.

## Context

The repo had 30 flat make targets, such as `docs-check`, `redline-source` and `design-refs`, in 11 files. No target had help. A reader had to read `AGENTS.md` to find a target, and the names did not show which targets belong together.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Keep the flat names and add a help target. | The names still do not group. |
| B (chosen) | Call each target as `make <group> [command]`. The real name of a target is `<group>.<command>`. | Each doc, hook, workflow and skill that names a target changes once. |

## Decision

- 9 groups: `dev`, `test`, `redline`, `docs`, `design`, `spec`, `token`, `skill` and `pkg`. `mk/help.mk` holds the groups.
- `help`, `check` and `check-all` stay top-level targets. Plain `make` prints the help.
- Help at each level: `make help`, `make <group> help` and `make <group> <command> help`. The last one prints the parameters with their values and the recipe, and runs nothing.
- `make <group>` runs the default command of the group, for example `make docs` runs `make docs all`.
- Each parameter has a default, so each command runs with no parameter.
- An old flat name stops with exit 2 and points to `make help`.

## Consequences

- A group command must not be named `help`, `check` or `check-all`. The dispatch makes the words after the group into no-op goals, and a no-op `check` would replace the recipe of the gate. The test `MK-8` of `scripts/make-targets.test.mjs` checks this.
- One call cannot name commands of 2 groups. The git hooks call the dotted names, for example `make redline.licences redline.release`.
- `scripts/make-targets.mjs` resolves a `make` call to its target. The skill check (SK-7) and the standards check use it, so a doc or a skill that names an old target fails.
- `mk/AGENTS.md` tells how to add a command.

Back to the [index of the records](README.md).
