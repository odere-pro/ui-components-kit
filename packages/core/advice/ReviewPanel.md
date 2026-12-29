---
description: "The review of 1 task of an agent before a commit: its changed files, the changes of the file in view, and a commit button. It holds an InlineDiff."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# ReviewPanel

## Use it when

- A task of an agent changed 1 or more files, such as a page and its test, and the user reviews them before a commit.
- A TaskCard opens a review. Make 1 ReviewPanel for each task.

## Use something else when

- The change is 1 decision before the work: use a ChangePreview.
- The change is in 1 file, and there is no commit: use an InlineDiff alone.
- The page lists the tasks: use a TaskCard for each.

## Needs

- An InlineDiff for each file in the slot `changes`, with only 1 in view.
- A listener for `showFile` that shows the InlineDiff of `event.detail.file`.
- A listener for `commit` that does the commit. The panel then closes itself.
- For a commit that takes time: `event.preventDefault()`, then `reviewFlow.closeReviewPanel(element)` of `@odere-pro/ui-components-kit-core`.

## Slots

- `changes`: the InlineDiff of the file in view. It does not show in a closed review.

## Accessibility

- When the page opens the panel, move the focus to its `h3`. The panel does not do this.
- After the commit, the focus moves to the heading, and a screen reader reads `closedLabel`.
- The title is always an `h3`. Put it under an `h2` of the page.

## Mistakes

- No listener for `showFile`. The file button changes, but the old changes stay in view.
- The part `id` alone as the key of a decision. 2 files can have the same `id`, so save the file too.
- A file 2 times in `files`, or a `currentFile` that is not in the list. The build stops.
- A Dialog before the commit. The user has accepted each change, so do not ask again.
