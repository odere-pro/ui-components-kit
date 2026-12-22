---
description: "The design system guide of the library as text: 8 sections in the order of the guide, from the principles to the screens."
tags: [design, readme, guide]
timestamp: 2026-12-21T12:21:30Z
---

# Design system

Bottom line: this folder is the one home of each design rule of the library. It has 8 sections, in the same order as the design system guide. A component, a token or a page takes its look and its behaviour from these files only.

The [design system guide](https://claude.ai/artifact/AmejiAwMbup7QHmDYDz2Lp) draws each rule of this folder on one page, in dark mode and in light mode. It is a private artifact of the owner. If the guide and a file of this folder disagree, the file is correct.

## Sections

| # | Section | What it holds |
|---|---|---|
| 1 | [principles/](principles/README.md) | The 7 principles of the library, and the UX and UI principles in 8 areas, each with a source |
| 2 | [type.md](type.md) | The fonts, the type roles, the page title and H1 |
| 3 | [layout.md](layout.md) | Spacing, the grid, the padding rule of components, borders and corners |
| 4 | [colour.md](colour.md) | The palettes of the 3 modes, the seal, the agent state colours and the contrast of each pair |
| 5 | [components.md](components.md) | The specs of the core components, button states, controls, tables, charts and pictures |
| 6 | [agent-parts.md](agent-parts.md) | The agent components, the agent states, AI text and the agent glow |
| 7 | [icons-and-motion.md](icons-and-motion.md) | The icon set, its sizes and names, and the motion tokens |
| 8 | [screens.md](screens.md) | The app screen, the page title over the mesh and the screen on a phone |

## Where the reasons are

- [../references/taste.md](../references/taste.md) records each verdict of the owner, with its date and its reason.
- [../references/](../references/README.md) holds the sources, the options that the owner rejected and the licences.
- [../adr/0016-ink-and-light-direction.md](../adr/0016-ink-and-light-direction.md) records the decision for the direction.

## Rules for this folder

- Each rule has one home. A rule is in one section only. Other files link to it.
- Each rule section has an ID in its heading, for example "Spacing (L-1)". The letter names the file: P, T, L, C, K, A, M or S. A check, a review and a fix cite the ID. Do not reuse or renumber an ID.
- Only the owner adds or changes a rule. [AGENTS.md](AGENTS.md) gives the steps.
- A file states the rule, not its history. The verdict and the date go to [../references/taste.md](../references/taste.md).
