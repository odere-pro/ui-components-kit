---
description: "A bar that shows how much of 1 task with a known end is done. It can also show how much of a long page the reader has read."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ProgressBar

## Use it when

- A task has a known number of steps. Give the count in `text`, such as "3 of 9".
- The reader sees how far they are in a long page. Set `template`, and the bar follows the scroll.

## Use something else when

- An agent works and the steps have names: use a ProgressLog or an AgentState.
- You do not know how long the work takes: write the state in words. The bar has no look for that.
- A value has a target that it can pass: use a BulletChart.
- Several named things each use a part of a limit: use a BarList.
- The links are the levels above the page: use Breadcrumbs.
- The links go to the parts of a page: use a PartNav.
- The user sets the value: use a Slider.
- The row tells how the parts of the app are: use a StatusBar.

## Accessibility

- `label` is visible, and it is the name of the bar.
- A screen reader reads `text` as the value, so write words that make sense alone: "3 of 9 stores".
- A change of the value is not announced. Tell the end of the task in a Toast or in a status text.

## Mistakes

- A `template` for a task. The bar then shows the scroll of the page and does not use `value` and `text`.
- A task that changes in the browser with no script of the page. The bar keeps the value of the build.
- A script that changes only `value` of the `progress` element. Change `aria-valuetext` and the visible text too.
- A page with a landing area and no `detailStart`. The bar then says "Part 1" before the reader is there.
- A `detailStart` with no `detailTemplate`. The build stops.
- A `detailTemplate` with no `detail`, or a `max` of 0. The build stops.
