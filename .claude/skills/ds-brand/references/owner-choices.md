---
description: "Where the look choices of the owner live."
tags: [skills, ds-brand, reference]
timestamp: 2026-12-21T12:54:24Z
---

# Where the choices of the owner live

Bottom line: a look value comes from a file that records a choice of the owner. If no file answers, ask the owner.

| File | What it holds | If the file is not there |
|---|---|---|
| `docs/design/` | The rules of the chosen direction, one home for each rule. `docs/design/AGENTS.md` tells which file to read | Stop each look choice. Prepare options |
| `docs/references/taste.md` | What the owner likes and rejects, with the date and the words of each verdict | Ask the owner. Do not guess a taste |
| `docs/references/direction.md` | The record of how the owner chose the direction | Read `docs/design/` for the rules |
| The theme in `packages/tokens` | The values of the chosen direction | Use no value. A missing token is an open question |

The research agent `ds-researcher` collects options with sources. It does not pick one.
