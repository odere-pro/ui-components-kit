---
description: "The pattern for an agent task view: TaskCard list and one ReviewPanel, with do and do not."
tags: [design, patterns]
timestamp: 2026-12-21T21:00:00Z
---

# Pattern: agent task view

Bottom line: show each task of an agent as a [TaskCard](../../specs/TaskCard.md) in a list. The user opens one [ReviewPanel](../../specs/ReviewPanel.md) for a task and reviews each change once.

## When to use it

- A person supervises one or more agents and decides on their work.
- Each task has a state, an age, a branch and a diff.
- The user must accept each change once, and no dialog asks again.

## Parts

| Part | Job |
|---|---|
| [TaskCard](../../specs/TaskCard.md) | One task: state, age, title, branch, diff size and a quiet button to open the review (K-1, A-5) |
| [AgentState](../../specs/AgentState.md) | The state in words with a mark (A-2, C-4): `working`, `waiting for input`, `error` or `done` |
| [ReviewPanel](../../specs/ReviewPanel.md) | The one review of a task. A commit closes it |
| [InlineDiff](../../specs/InlineDiff.md) | One changed file, in the slot `changes` of the ReviewPanel |
| [ProgressLog](../../specs/ProgressLog.md) | The closed log of the steps of an agent |
| [WorkSummary](../../specs/WorkSummary.md) | One closed line of the counts of the work. The whole line opens the ProgressLog |

## How it works

1. The page lists one TaskCard for each task. The page formats the age and the diff size.
2. The TaskCard passes its state to an AgentState.
3. The user presses the quiet button. The TaskCard sends the event `review`. The page opens the ReviewPanel.
4. The ReviewPanel shows one InlineDiff for each changed file. The user accepts each change once.
5. A commit sets `closed`. The ReviewPanel shows its closed text and a screen reader hears it once.

The page `fixtures/astro-app/src/pages/pattern/agent-tasks.astro` is this pattern, and `make pkg fixture` tests it.

## Do

- Show the state in words. A mark or a wash alone is never the only sign (A-2, C-4, DS-1).
- Use the 4 agent states of the vocabulary and no other.
- Make one ReviewPanel for each task.
- Let the page, not the ReviewPanel, change files. The ReviewPanel sends no event of its own.
- Give a heading to each TaskCard and each ReviewPanel. Pick the level from the page outline.
- Show the state `error` with its icon and the word, with no wash on the card (A-2, K-5).

## Don't

- Don't ask the user again after an accepted change. The ReviewPanel opens no `dialog`.
- Don't make the whole TaskCard a control. Only its quiet button (K-1) takes the focus.
- Don't add a seal button of the page to the view. A view has one seal button, for its most important action (A-5, C-3, K-1). Each InlineDiff has its own seal button until ReviewPanel Q-1 and InlineDiff Q-5 are answered.
- Don't write fixed text in a part. Each text comes from a prop or a slot.
- Don't use another name for a state, such as the words in the `do_not_use` column of the vocabulary.
- Don't put a wash on a card until the owner answers Q-1 of the TaskCard spec.

## Open choices

The specs list the questions for the owner. This pattern waits on them and makes no choice.

- Where the wash of a state sits on a TaskCard: Q-1 in the TaskCard spec.
- The type roles and the colour of the facts of a TaskCard: Q-2 and Q-4 in the same spec.
- The number of seal buttons in a ReviewPanel with more than one InlineDiff: Q-1 in the ReviewPanel spec and Q-5 in the InlineDiff spec.
- The open Q rows in the AgentState, ReviewPanel and InlineDiff specs.
