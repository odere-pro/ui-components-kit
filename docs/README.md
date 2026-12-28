---
description: "The index of the guides of the design library: what each guide holds and its state."
tags: [docs, readme]
timestamp: 2026-12-20T20:40:00Z
---

# Guides

Bottom line: this folder is the one place to read about the design system and the rules of the project. Each guide is a Markdown file in Simplified Technical English. This index lists each guide. A guide with the state "planned" has no file yet. The author adds its link when the file exists, because `make docs all` fails on a broken link.

## Guides

| Guide | What it holds | State |
|---|---|---|
| [`design-system.md`](design-system.md) | What the system is: the layers, the themes and modes, the way from a spec to 3 libraries, parity, and how to use and extend it | written |
| [`standards.md`](standards.md) | The register of each standard, best practice and rule of the project, with the check that enforces it | written |
| [`standard/vocabulary.md`](standard/vocabulary.md) | How to use and change the approved terms of the project. The terms are in `standard/vocabulary.csv` | written |
| [`standard/skill-standard.md`](standard/skill-standard.md) | The standard of the skills, the agents and their eval cases in `.claude/` | written |
| [`standard/design-standard.md`](standard/design-standard.md) | The design standard: the 7 rules DS-1 to DS-7 with their checks, in the folder `standard/` | written |
| [`guides/write-a-spec.md`](guides/write-a-spec.md) | How to write a component spec from the template, with the rules DS-1 to DS-7, in the folder `guides/` | written |
| [`guides/change-a-guide.md`](guides/change-a-guide.md) | How to add or change a guide so that the index, the links and the checks stay green, in the folder `guides/` | written |
| [`guides/change-a-token.md`](guides/change-a-token.md) | How to add or change a design token, with the modes, the contrast test and the names, in the folder `guides/` | written |
| [`guides/test-a-component.md`](guides/test-a-component.md) | How to test an Astro component: which layer finds which fault, the rules, and how to prove that a test can fail, in the folder `guides/` | written |
| [`guides/release.md`](guides/release.md) | How a package gets to npm: the names, the 1 version, the changesets, the dry run, and the steps of the owner for a release, in the folder `guides/` | written |
| [design/](design/README.md) | The design system in 11 sections, from the principles and the layout to forms and reading progress. The one home of each design rule | written, phase 2 |
| [design/principles/](design/principles/README.md) | The principles of the look, and the UX and UI principles in 8 areas, each with a source | written, phase 2 |
| [references/](references/README.md) | The research record: the verdicts of the owner, the sources, the rejected options and the licences | written, phase 2 |
| [patterns/](patterns/README.md) | UX patterns that use the components, with do and do not: filter a table, document page, agent task view | written, phase 3 |
| [live-docs/](live-docs/README.md) | Live docs sites: the index of the 4 documents | written |
| [`live-docs/spec.md`](live-docs/spec.md) | The spec of a live docs site: its parts, their behaviour, the content rules, the data and the acceptance checks | written |
| [`live-docs/clean-room.md`](live-docs/clean-room.md) | How to build a live docs site from the spec, the packages and the skill alone, and how to compare the result | written |
| [`live-docs/coverage.md`](live-docs/coverage.md) | The component for each part of a live docs site, and what the kit still needs | written |
| [`live-docs/best-practices.md`](live-docs/best-practices.md) | The best practices for live docs, each with a reason and a check | written |
| `guides/` | How to add a component, add a theme and use a library | planned, phases 1 to 5 |
| [`adr/`](adr/README.md) | The architecture decision records | written, phase 1 |

## Plan

The plan, the team profile and the task files are local working files in `tmp/plan/`. Git ignores `tmp/`, so they are not in the repo. A decision that must stay goes to `adr/`.

## Rules for a guide

- Each guide starts with front matter: a description, tags and a timestamp.
- This index lists each guide. `make docs all` checks each link.
- A guide never names the import source. Write "the import source".
