---
description: "The agent parts of the library: the agent components, the 4 agent states in words, AI text, the agent aura and the look of each part."
tags: [design, agentic-ui, components]
timestamp: 2026-12-21T12:21:30Z
---

# Agent parts

Bottom line: an agent always has a label and one of 4 states in words. Its work log stays apart from the conversation, and the user reviews each change once. The agent aura shows only while an agent works.

## Components (A-1)

`docs/standard/vocabulary.csv` lists the 9 names in the group `component`. The specification stream gives each component its spec.

| Component | What it does |
|---|---|
| `AgentLabel` | Shows the name of the agent, the word "Agent" and the bot icon. Each message, log and change of the agent has it |
| `AgentState` | Shows one of the 4 states in words. It sets the state to working when the task arrives, before the agent starts the work |
| `ChangePreview` | Shows the planned change as a diff, with Apply and Discard. Nothing changes before Apply |
| `ProgressLog` | A closed log under the message, apart from the conversation. Each step is one row of 34 px, plus a line of 1 px. A row opens to show its `ToolCallCard` |
| `WorkSummary` | One closed line of counts: files read, files changed, commands and the run time. The line opens the `ProgressLog` |
| `InlineDiff` | Shows the removed and the added lines in their place. Quiet Accept and Reject buttons for each part, and one seal button to accept all. A quiet Undo puts an accepted or a rejected part back, with no dialog first |
| `ReviewPanel` | One review for each task. After the user accepts a change, no dialog asks again. A commit closes the open review |
| `TaskCard` | Shows the task, its `AgentState`, its age, its branch and the size of its diff, with a quiet button to open the `ReviewPanel` |
| `ProvenanceBadge` | Marks each text that an agent wrote: the sparkle icon, "Written by" and the agent name |

## Agent states (A-2)

- The 4 states are working, waiting for input, error and done. The vocabulary of the library defines the 4 words.
- The state is always a word. A wash and a small square in the colour of the state are a second cue. [colour.md](colour.md) gives the colours. In print, the square is ink and there is no wash (C-8).
- A spinner alone is not a state. While an agent works, a light band moves once across the words of each new step: see the motion of [icons-and-motion.md](icons-and-motion.md).
- An error shows its icon and the word "Error". A row with an error has no wash.

## AI text (A-3)

- Text that an agent wrote is muted ink, under a `ProvenanceBadge`.
- A `ProvenanceBadge` has a 1 px edge in the line colour, no fill and corners of 5 px. It is 23 px high, with 7 px from its edge to the content. The icon sits 5 px from the text, and all its text is muted.
- Only the words of the user have a ground: the card ground, at the end side of the chat. So the user can see at a glance which words are the user's own.
- A message of the user takes 80% of the chat column or less. L-3 of [layout.md](layout.md) gives its padding and its corners.
- 2 messages of the same writer are 8 px apart. When the writer changes, the space is 21 px.

## Agent aura (A-4)

The aura shows around the composer only, while an agent works. It stops when the agent stops.

| Part | Rule |
|---|---|
| Colours | The seal and the working blue `#5A82B3` |
| Edge | A 1 px line around the composer. The 2 colours make one turn in 8 s, linear. The motion stops after 5 s. The line turns as one layer, so the motion stays smooth |
| Pulse | A blurred band of the 2 colours under the composer. Its opacity goes from 14% to 30% and back in 3 s, ease in and out. It does not turn. It pulses for 5 s, then it stays still at 14% while the agent works |
| Start and stop | It fades in and out in 450 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Text | The line "agent-2 is writing a reply" sits above the composer, with the light band of the working text |
| Reduced motion | The edge stands still. The pulse stands still at 14%. The fade and the light band stop |

The aura is decoration. The words of the state carry the state. The aura does not show in print (C-8 of [colour.md](colour.md)).

## The look of each part (A-5)

- The seal is for the one most important button, such as Apply in `ChangePreview` or "Accept all" in `InlineDiff`. It is not a state colour.
- A page shows one `InlineDiff` at a time, so the page keeps one seal button (C-3 of [colour.md](colour.md)).
- A second button, such as Reject in `InlineDiff`, is a quiet button of [components.md](components.md).
- `AgentLabel` uses the bot icon at 16 px, next to text of 16 px.
- `ProgressLog` has no fill and no border around it, so it stays quiet next to the conversation. Each row has a 1 px line in the line colour under it.
- A row of `ProgressLog` has the icon of its state, its title, its command and its time. In a row that is working or done, the word of the state is for a screen reader only. A row that waits for input or has an error shows its word next to the icon (A-2). The time sits at the end side. A long title ends with "…", and the open row shows the full title.
- `WorkSummary` is one muted line, and the whole line is the control. It starts with a chevron and the time. A middle dot divides the counts.
- A diff shows a removed line on the error wash and an added line on the done wash. A removed line has a line through its code. Each keeps its sign with no line through it, so the colour is not the only cue. A line with no change is muted.
- In `InlineDiff`, the file name is muted. The quiet buttons of a part sit in the line of its file name, above the diff. Under a 1 px line, the count of the reviewed parts sits at the start side and "Accept all" at the end side.
- Accept, Reject, "Accept all", Apply and the button of the `TaskCard` have a 16 px icon before the label.
- A `TaskCard` shows its state and its age in the first row, then its title, then the branch and the size of its diff. The branch and the size each have an icon and a line of their own.
- `WorkSummary`, `ProgressLog`, `InlineDiff` and `TaskCard` use Fragment Mono for file names, branches, commands and code. All other text uses Geist.
- `ChangePreview`, `ReviewPanel` and `TaskCard` are cards: a padding of 21 px, a radius of 13 px, a fill and no border.
