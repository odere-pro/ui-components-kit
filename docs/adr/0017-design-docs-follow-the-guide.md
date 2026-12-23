---
description: "Decision record: the design rules live in docs/design in the 8 sections of the design system guide, and docs/references keeps only the research record."
tags: [adr, docs]
timestamp: 2026-12-21T12:21:30Z
---

# ADR 0017: Keep the design rules in the order of the guide

Bottom line: The design rules will live in `docs/design/`. Each section of the design system guide will have one file there. `docs/references/` will keep only the research record: verdicts, sources, rejected options and licences.

## Status

Accepted on 2026-12-21. This record follows [record 0016](0016-ink-and-light-direction.md).

Superseded in part on 2026-12-23 by [record 0023](0023-guide-in-storybook-order.md):

- The 8 sections and their order. `docs/design/` now has 11 sections in another order.
- The first design system guide as the picture of the files. The guide in Storybook takes that role.

The other decisions stay: one home for each rule, the principles in `docs/design/principles/`, the research record in `docs/references/`, and the file as the correct source.

## Context

The research of phase 2 wrote each rule into the record file of its board. A rule was often in 2 or 3 files: the board file, `direction.md` and a principle file. The owner approved the design system guide, which shows all rules on one page in 8 sections. The owner asked for files in the same order as the guide, with no duplicates. The owner also asked for a harness that tells agents how to use the files.

## Decision

- `docs/design/` will hold the rules in 8 sections: principles, type, layout, colour, components, agent parts, icons and motion, and screens.
- Each rule will have one home. Other files will link to it.
- The principles will move from `docs/principles/` to `docs/design/principles/`.
- `docs/references/` will keep the verdicts, the sources, the rejected options and the licences. `licences.md` stays in its place, because RL-3 reads it.
- `docs/design/AGENTS.md` and `docs/references/AGENTS.md` will tell agents how to read and change each folder. The skill `ds-design-rule` will run the change of a rule.
- The guide will be a picture of the files. If the guide and a file disagree, the file is correct.

## Consequences

- The token work of phase 3 can start from `docs/design/`.
- The agents and skills that read `direction.md` for rules now read `docs/design/`.
- Older records, for example [record 0016](0016-ink-and-light-direction.md), keep their history. Their links now point to the new homes.
- Each rule change touches 3 places: the rule, the verdict and the guide. The skill lists the steps, so an agent does not miss one.

Back to the [index of the records](README.md).
