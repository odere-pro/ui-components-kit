---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
---

The agent parts have the look of the design guide.

- ProgressLog: a row shows the icon of its state, the title, the command and the time, with a line under it. A row with an error or that waits for input also shows the word of its state. A step takes `command` and `duration`. A long title ends with "…" until the row is open.
- WorkSummary: the whole line is the control, with the run time first. The root is now a `button`, and `label` is optional hidden text.
- TaskCard: the state and the age come first, then the title, the branch and the size of the diff. It takes `filesChanged` and `texts.filesChanged`.
- ProvenanceBadge has a 1 px edge, and all its text is muted. AgentState has a padding of 7 px.
