---
description: "The index of the reference library: the research record behind the design system, with the taste profile of the owner, the sources, the rejected options and the licences."
tags: [references, readme, research]
timestamp: 2026-12-20T21:10:00Z
---

# References

Bottom line: this folder is the research record behind the design system. It holds the verdicts of the owner, the sources and the options that the owner rejected. The rules are in [../design/](../design/README.md), not here.

## Files

| File | What it holds | State |
|---|---|---|
| [taste.md](taste.md) | The taste profile: each verdict of the owner, with the date and the reason | open: each new verdict goes here |
| [licences.md](licences.md) | The licence of each font, icon set and data set from a third party | open |
| [direction.md](direction.md) | How the owner chose the direction on board R-7 and on the design overview | closed |
| [products.md](products.md) | The product references of board R-2: data display, density and the dark inverse | closed |
| [type.md](type.md) | The font sources and the rejected fonts of board R-3 | closed |
| [colour.md](colour.md) | The colour sources and the rejected colours of boards R-4 and R-7 | closed |
| [icons.md](icons.md) | The choice of the icon set on board R-5, the names in 2 other sets and the rejected sets | closed |
| [agentic-ui.md](agentic-ui.md) | The agent UI practices with their sources | closed |
| [trends.md](trends.md) | The web trends to follow and to avoid, and the rejected motion options of board R-6 | closed |
| [site-fixes.md](site-fixes.md) | The general fixes that a site made, in 2 rounds, with the spec, the files and the tests of each | open: until each fix is built |

## Rules

- Only the owner gives a verdict: like, dislike or want.
- A record file lists the liked references, and lists the rejected ones under "Avoid".
- Each entry has a link and a summary in our own words. Do not repeat the text of a source.
- A screen picture of a third-party web page stays in `tmp/`. Git ignores `tmp/`.
- Before a font, an icon set or a data set enters the library, add its row to [licences.md](licences.md).
- [AGENTS.md](AGENTS.md) gives the steps for a new board.
