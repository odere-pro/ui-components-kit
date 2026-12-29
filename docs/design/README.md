---
description: "The design system of the library as text: 11 sections in the order of the guide in Storybook, from the principles to the reading progress."
tags: [design, readme, guide]
timestamp: 2026-12-21T12:21:30Z
---

# Design system

Bottom line: this folder is the one home of each design rule of the library. It has 11 sections, in the same order as the guide in Storybook. A component, a token or a page takes its look and its behaviour from these files only.

The group Guide in Storybook shows these rules on live components. [Record 0023](../adr/0023-guide-in-storybook-order.md) gives its order. If the guide and a file of this folder disagree, the file is correct.

The [first design system guide](https://claude.ai/artifact/AmejiAwMbup7QHmDYDz2Lp) is a private artifact of the owner. It stays as it is, and it does not follow a new rule.

## Sections

| # | Section | What it holds | Rules |
|---|---|---|---|
| 1 | [principles/](principles/README.md) | The 7 principles of the library, and the UX and UI principles in 8 areas, each with a source | P-1 to P-7 |
| 2 | [layout.md](layout.md) | Spacing, the grid, the app screen, the mesh, the side columns and the screen on a phone | L-1, L-2, S-1, S-2, S-3, S-5, S-6 |
| 3 | [type.md](type.md) | The fonts, the type roles, the page title and H1 | T-1 to T-3 |
| 4 | [colour.md](colour.md) | The palettes of the 3 modes, the seal, the agent state colours, the contrast of each pair and how the mode changes | C-1 to C-11, S-4 |
| 5 | [component-rules.md](component-rules.md) | The rules of all components: padding, borders, corners, states, motion and the scrollbar | L-3, L-4, L-5, K-2, M-3, M-4, M-5 |
| 5 | [components.md](components.md) | The rules of one component: button, badge, field, error, card, table row, dialog, link, quote and callout | K-1, K-3 to K-8, K-11, K-13 |
| 6 | [icons.md](icons.md) | The icon set, its sizes and names | M-1, M-2 |
| 7 | [images.md](images.md) | Pictures and their captions | K-10 |
| 8 | [charts.md](charts.md) | The charts | K-9 |
| 9 | [agent-parts.md](agent-parts.md) | The agent components, the agent states, AI text and the agent aura | A-1 to A-6 |
| 10 | [forms.md](forms.md) | Where each rule of a form is | |
| 11 | [reading-progress.md](reading-progress.md) | The ProgressBar, and where each rule of the reading progress is | K-12 |

## Where the reasons are

- [../references/taste.md](../references/taste.md) records each verdict of the owner, with its date and its reason.
- [../references/](../references/README.md) holds the sources, the options that the owner rejected and the licences.
- [../adr/0016-ink-and-light-direction.md](../adr/0016-ink-and-light-direction.md) records the decision for the direction.

## Rules for this folder

- Each rule has one home. A rule is in one section only. Other files link to it.
- Each rule section has an ID in its heading, for example "Spacing (L-1)". The letter does not name the file, because a rule keeps its ID when it moves. The table above gives the file of each ID. A check, a review and a fix cite the ID. Do not reuse or renumber an ID.
- Only the owner adds or changes a rule. [AGENTS.md](AGENTS.md) gives the steps.
- A file states the rule, not its history. The verdict and the date go to [../references/taste.md](../references/taste.md).
