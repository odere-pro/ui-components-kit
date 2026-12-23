---
description: "The open items of the CSS package: the work that the styles still wait for."
tags: [css, todo]
timestamp: 2026-12-22T02:00:00Z
---

# TODO: css

**Bottom line:** 1 open item. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| One copy of the working band: `agent-state.css` and `progress-log.css` each write it | The stories of the AgentState and the ProgressLog each check their own name of the `@keyframes` rule. One shared rule needs one name, so the 2 stories must change with it. The 2 bands have other colours: the working title is muted with an ink band, and the AgentState is ink with a muted band. Until then, `src/shared.test.ts` fails when the motion of the 2 copies differs | css stream, with the owner of the Astro stories |
