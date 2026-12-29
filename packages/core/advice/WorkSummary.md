---
description: "1 line with the totals of the work of an agent: run time, files read, files changed and commands. A press on it opens the ProgressLog."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# WorkSummary

## Use it when

- An agent finished a reply or a task, and the user wants the totals first, such as "48 s, 6 files read".
- The page has a ProgressLog that stays closed until the user asks for it.

## Use something else when

- The totals are the main content of the page: use StatTiles.
- The page shows what the agent does now: use an AgentState.
- There is no log to open: write the totals as text. The whole line is a button.
- The user wants each step with its state: use a ProgressLog.

## Needs

- A ProgressLog under it, with no `open`.
- A listener for `summaryToggle` that sets `aria-expanded` of the line and shows or hides the log.

## Accessibility

- The line is a button. Its name is the visible text and then `label`, such as "Steps".
- `aria-expanded` tells if the log is open, and it turns the icon. The line never sets it itself.
- The open line has the ink fill, so the user sees which line belongs to the open log.

## Mistakes

- No listener for `summaryToggle`. The button does nothing.
- A listener that shows the log and does not set `aria-expanded`. The next click sends the same `open` again.
- A text without `{count}`. The build stops.
- The text "{count} files read" for 1 file. Give a different text for 1.
