---
description: "The index of the guides of the design library: what each guide holds and its state."
tags: [docs, readme]
timestamp: 2026-12-20T20:40:00Z
---

# Guides

Bottom line: this folder is the one place to read about the design system and the rules of the project. Each guide is a Markdown file in Simplified Technical English. This index lists each guide. A guide with the state "planned" has no file yet.

## Guides

| Guide | What it holds | State |
|---|---|---|
| `design-system.md` | What the system is: the layers, the themes and modes, the way from a spec to 3 libraries, parity, and how to use and extend it | planned, phase 2 |
| `standards.md` | The register of each standard, best practice and rule of the project, with the check that enforces it | planned, phase 2 |
| `standard/` | The project vocabulary and the UX and UI design standard | planned, phase 2 |
| `principles/` | The collected UX and UI principles, with sources | planned, phase 2 |
| `references/` | The reference library, the taste profile of the owner and the design direction | planned, phase 2 |
| `foundations/` | Colour, type, spacing, grid, motion, interaction and icons: the design blocks and their tokens | planned, phase 3 |
| `patterns/` | UX patterns that use the components, with do and do not | planned, phase 4 |
| `guides/` | How to add a component, change a token, add a theme, test, release and use a library | planned, phases 1 to 5 |
| [`adr/`](adr/README.md) | The architecture decision records | written, phase 1 |

## Plan

The plan, the team profile and the task files are local working files in `tmp/plan/`. Git ignores `tmp/`, so they are not in the repo. A decision that must stay goes to `adr/`.

## Rules for a guide

- Each guide has a front matter block with a description, tags and a timestamp.
- This index lists each guide. `make docs-check` checks each link.
- A guide never names the import source. Write "the import source".
