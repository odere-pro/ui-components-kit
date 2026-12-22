---
description: "The open items of the CSS package: the work that the styles still wait for."
tags: [css, todo]
timestamp: 2026-12-22T02:00:00Z
---

# TODO: css

**Bottom line:** 2 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| One copy of the working band: `agent-state.css` and `progress-log.css` each write it | The stories of the AgentState and the ProgressLog each check their own name of the `@keyframes` rule. One shared rule needs one name, so the 2 stories must change with it. Until then, `src/shared.test.ts` fails when the 2 copies differ | css stream, with the owner of the Astro stories |
| The track of the ProgressBar on the screen in Chromium | Chromium paints `color.chart-context` 2 times: on the `progress` element and on its inner bar. So the filled part has 2.52:1 on the track in light mode and 1.97:1 in dark mode, and the spec needs 3:1 (DS-2). Print has 1 layer. A correction changes the look on the screen | Owner |
