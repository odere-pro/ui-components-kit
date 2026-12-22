---
description: "The agent parts of the library: the agent components, the 4 agent states in words, AI text, the agent aura, the look of each part and the swatch of a colour value."
tags: [design, agentic-ui, components]
timestamp: 2026-12-21T12:21:30Z
---

# Agent parts

Bottom line: an agent always has a label and one of 4 states in words. Its work log stays apart from the conversation, and the user reviews each change once. The agent aura shows only while an agent works.

## Components (A-1)

`docs/standard/vocabulary.csv` lists the 10 names in the group `component`. The specification stream gives each component its spec.

| Component | What it does |
|---|---|
| `AgentLabel` | Shows the name of the agent, the word "Agent" and the bot icon. Each message, log and change of the agent has it |
| `AgentLine` | Shows the word for the role, the state and the time in one quiet line at the top of a card, such as a `ChangePreview` (A-5) |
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
| Edge | A 1 px line on the edge of the composer, at 85% of its strength. The 2 colours make one turn in 8 s, linear. The motion stops after 5 s. The line turns as one layer, so the motion stays smooth |
| Pulse | A band of the 2 colours under the composer, 13 px in at its sides and 4 px lower, with a blur of 21 px. It shows only outside the composer. Its opacity goes from 14% to 30% and back in 3 s, ease in and out. It does not turn. It pulses for 5 s, then it stays still at 14% while the agent works |
| Start and stop | It fades in and out in 450 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Text | The line "agent-2 is writing a reply" sits above the composer. It is muted, and the light band of the working text has the text colour. The line keeps its space when no agent works, so the composer does not move |
| Focus | The focus ring is outside the aura and always shows |
| Reduced motion | The edge stands still. The pulse stands still at 14%. The fade and the light band stop |

The aura is decoration. The words of the state carry the state. The aura does not show in print (C-8 of [colour.md](colour.md)).

## The look of each part (A-5)

- The seal is for the one most important button, such as Apply in `ChangePreview` or "Accept all" in `InlineDiff`. It is not a state colour.
- A page shows one `InlineDiff` at a time, so the page keeps one seal button (C-3 of [colour.md](colour.md)).
- A second button, such as Reject in `InlineDiff`, is a quiet button of [components.md](components.md).
- Each button of the composer is a quiet button with an icon alone, also Send. Stop shows next to Send while an agent works, when the page can stop the agent. It never takes the place of Send.
- The composer has the height and the corners of a large control (L-3 of [layout.md](layout.md)) and no fill, as a field. From its edge to the text there are 13 px, and 8 px to a button. Its parts are 8 px apart.
- The composer grows to 5 lines, then its text scrolls. Its buttons stay at the lower edge.
- `AgentLabel` uses the bot icon at 16 px, next to text of 16 px.
- `AgentLine` is one line in the Label role and the muted colour, at the top of a card of an agent. It has the bot icon at 16 px, the word for the role, the word of the state and the time, with a middle dot between 2 parts. It has no wash and no mark, so the seal button of the card stays the one strong mark. The error icon takes the place of the bot icon in an error.
- The `AgentLine` of a `ChangePreview` says that the agent waits for input until the user decides. Then it says done.
- `ProgressLog` has no fill and no border around it, so it stays quiet next to the conversation. Each row has a 1 px line in the line colour under it.
- A row of `ProgressLog` has the icon of its state, its title, its command and its time. In a row that is working or done, the word of the state is for a screen reader only. A row that waits for input or has an error shows its word next to the icon (A-2). The time sits at the end side. A long title ends with "…", and the open row shows the full title.
- `WorkSummary` is one muted line, and the whole line is the control. It starts with a chevron and the time. A middle dot divides the counts.
- A diff shows a removed line on the error wash and an added line on the done wash. A removed line has a line through its code. Each keeps its sign with no line through it, so the colour is not the only cue. A line with no change is muted.
- In `InlineDiff`, the file name is muted. The quiet buttons of a part sit in the line of its file name, above the diff. They are 5 px (`space.2`) apart. Under a 1 px line, the count of the reviewed parts sits at the start side and "Accept all" at the end side.
- Accept, Reject, "Accept all", Apply and the button of the `TaskCard` have a 16 px icon before the label.
- A `TaskCard` shows its state and its age in the first row, then its title, then the branch and the size of its diff. The branch and the size each have an icon and a line of their own.
- `WorkSummary`, `ProgressLog`, `InlineDiff` and `TaskCard` use Fragment Mono for file names, branches, commands and code. All other text uses Geist.
- `ChangePreview`, `ReviewPanel` and `TaskCard` are cards: a padding of 21 px, a radius of 13 px, a fill and no border.

## The swatch of a colour value (A-6)

A line of a diff that holds a colour value shows the colour next to the value. So the user compares 2 colours, not only 2 codes. This holds for a removed, an added and a same line.

| Part | Rule |
|---|---|
| Shape | A square of 13 px (`space.4`) with square corners (L-5 of [layout.md](layout.md)) |
| Place | Before the value, 5 px (`space.2`) from it. A line break never comes between the 2 |
| Edge | 1 px in `color.muted`, inside the size. The swatch has a fill and an edge, an exception to L-4. So white on white and black on black stay visible: 3.67:1 or more on each ground of a line |
| Alpha | A colour with alpha lies over a check pattern of `color.page` and `color.track` |
| Line height | The swatch does not change it |
| Forced colours and print | The swatch keeps its colour. In forced colours, its edge has the text colour of the system |

- Open: the place and the shape of the swatch, Q-8 in [ChangePreview](../../specs/ChangePreview.md#questions-to-the-owner). Until the owner answers, it is a square before the value.
- The code stays as text. The swatch is a second cue: a screen reader does not read it, and copied text does not change.
- The values are hex with 3, 4, 6 or 8 digits, `rgb()`, `hsl()` and `oklch()`, also with alpha.
- No swatch is better than a wrong one. [ChangePreview](../../specs/ChangePreview.md#colour-values) tells which text is a colour value.
- The text of a line comes from an agent, so it is not trusted. The page draws only a value that the parser read and wrote again.
