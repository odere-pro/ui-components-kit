---
description: "The agent parts of the library: the agent components, the 4 agent states in words, AI text, the agent aura, the look of each part and the swatch of a colour value."
tags: [design, agentic-ui, components]
timestamp: 2026-12-21T12:21:30Z
---

# Agent parts

Bottom line: an agent always has a label and one of 4 states in words. Its work log stays apart from the conversation, and the user reviews each change once. The agent aura shows around a control only while an agent works on it.

## Components (A-1)

`docs/standard/vocabulary.csv` lists the 10 names in the group `component`. A-4 has one more part, the `AgentAura`. The specification stream gives each component its spec.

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
| `TaskCard` | Shows the task, its `AgentState`, its age, the name of its agent as an option, its branch and the size of its diff, with a quiet button to open the `ReviewPanel` |
| `ProvenanceBadge` | Marks each text that an agent wrote: the sparkle icon, "Written by" and the agent name |

## Agent states (A-2)

- The 4 states are working, waiting for input, error and done. The vocabulary of the library defines the 4 words.
- The state is always a word. A wash and a small square in the colour of the state are a second cue. [colour.md](colour.md) gives the colours. In print, the square is ink and there is no wash (C-8).
- A spinner alone is not a state. While an agent works, a light band moves once across the words of each new step: see the motion of [component-rules.md](component-rules.md).
- An error shows its icon and the word "Error". A row with an error has no wash.

## AI text (A-3)

- Text that an agent wrote is muted ink, under a `ProvenanceBadge`.
- A `ProvenanceBadge` has a 1 px edge in the line colour, no fill and corners of 5 px. It is 23 px high, with 7 px from its edge to the content. The icon sits 5 px from the text, and all its text is muted.
- Only the words of the user have a ground: the card ground, at the end side of the chat. So the user can see at a glance which words are the user's own.
- A message of the user takes 80% of the chat column or less. L-3 of [component-rules.md](component-rules.md) gives its padding and its corners.
- 2 messages of the same writer are 8 px apart. When the writer changes, the space is 21 px.

## Agent aura (A-4)

The aura shows around the control that an agent works on. A control starts an action or takes a value: a button, a field, a list to choose from, a checkbox. The aura never goes around a part that shows data, such as a card, a table, a chart or a text. It starts when the agent starts and stops when the agent stops. The component `AgentAura` puts it around the control. The composer has it with no other part.

| Part | Rule |
|---|---|
| Place | Around the control. It has no space to a control with an edge (a fill, or a border on 4 sides), and 8 px to a control with no edge, such as a checkbox. In a field, the aura goes around the input only, not around the label and the help text. The help text is then 8 px under the input, not 5 px |
| No script | The aura keeps 8 px to each control but a button and a field, because only the script can read the edge |
| Colours | The seal at the start side and the working colour of the agent states (C-4 of [colour.md](colour.md)) at the end side |
| Edge | A line of 2 px outside the control, at its full strength. It follows the corners of the control: its corner is the corner of the control and the space between them. A seal button has a gap of 2 px to the line. In the composer, the line takes the place of the edge of the composer |
| Pulse | A soft light in the 2 colours, outside the control only, with a blur of 21 px. It sits 8 px to the side of its colour and 2 px lower. The seal has 52% of its strength and the working colour has 78% |
| Motion | The light goes from 72% to 100% and back 2 times. The motion stops after 5 s. The edge does not move |
| Steady look | The edge and the light at 72% stay while the agent works |
| Start and stop | It fades in and out in 450 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Words | The words of the state are next to the control or in it, such as the help text of a field. A screen reader gets them from the `AgentAura` |
| Composer | The line "agent-2 is writing a reply" sits above the composer. It is muted, and the light band of the working text has the text colour. The line keeps its space when no agent works, so the composer does not move |
| Focus | The focus ring always shows. It is outside the aura, 3 px from its line. So the user can tell the focus from the aura |
| Reduced motion | The aura starts at once with its steady look. The light, the fade and the light band do not move |

The line has 3:1 or more at its weakest point (C-6 of [colour.md](colour.md)), but the aura never carries the state alone. The words carry it. The aura does not show in print (C-8 of [colour.md](colour.md)) or in forced colours.

## The look of each part (A-5)

- The seal is for the one most important button, such as Apply in `ChangePreview` or "Accept all" in `InlineDiff`. It is not a state colour.
- A page shows one `InlineDiff` at a time, so the page keeps one seal button (C-3 of [colour.md](colour.md)).
- A second button, such as Reject in `InlineDiff`, is a quiet button of [components.md](components.md).
- Each button of the composer is a quiet button with an icon alone, also Send. Stop shows next to Send while an agent works, when the page can stop the agent. It never takes the place of Send.
- The composer has the height and the corners of a large control (L-3 of [component-rules.md](component-rules.md)) and no fill, as a field. From its edge to the text there are 13 px, and 8 px to a button. Its parts are 8 px apart.
- The composer can have more buttons of the page, such as a microphone. They are after the text, before Stop and Send, 8 px apart. A button with an agent aura shows its full light. Open: the owner confirms the place (Q-9 of `specs/Composer.md`).
- At its text limit, the composer has 1 line under it that says so, 8 px from its edge, in the Small role and the muted colour. Open: the owner confirms the look (Q-10 of `specs/Composer.md`).
- The composer grows to 5 lines, then its text scrolls. Its buttons stay at the lower edge.
- `AgentLabel` uses the bot icon at 16 px, next to text of 16 px.
- `AgentLine` is one line in the Label role and the muted colour, at the top of a card of an agent. It has the bot icon at 16 px, the word for the role, the word of the state and the time, with a middle dot between 2 parts. It has no wash and no mark, so the seal button of the card stays the one strong mark. The error icon takes the place of the bot icon in an error.
- The `AgentLine` of a `ChangePreview` says that the agent waits for input until the user decides. Then it says done.
- `ProgressLog` has no fill and no border around it, so it stays quiet next to the conversation. Each row has a 1 px line in the line colour under it.
- A row of `ProgressLog` has the icon of its state, its title, its command and its time. In a row that is working or done, the word of the state is for a screen reader only. A row that waits for input or has an error shows its word next to the icon (A-2). The time sits at the end side. A long title ends with "…", and the open row shows the full title.
- `WorkSummary` is one muted line, and the whole line is the control. While its log is open, the line has the ink fill of K-1 in [components.md](components.md). It starts with a chevron and the time. A middle dot divides the counts.
- A diff shows a removed line on the error wash and an added line on the done wash. A removed line has a line through its code. Each keeps its sign with no line through it, so the colour is not the only cue. A line with no change is muted.
- In `InlineDiff`, the file name is muted. The quiet buttons of a part sit in the line of its file name, above the diff. They are 5 px (`space.2`) apart. Under a 1 px line, the count of the reviewed parts sits at the start side and "Accept all" at the end side.
- Accept, Reject, "Accept all", Apply and the button of the `TaskCard` have a 16 px icon before the label.
- A `TaskCard` shows its state and its age in the first row, then its title, then its facts: the name of the agent, the branch and the size of its diff. Each fact has an icon and a line of its own.
- The name of the agent is optional. It has the bot icon at 16 px and the form of the other facts, in Geist. A long name wraps. With no name, the line is not there.
- `WorkSummary`, `ProgressLog`, `InlineDiff` and `TaskCard` use Fragment Mono for file names, branches, commands and code. All other text uses Geist.
- `ChangePreview`, `ReviewPanel` and `TaskCard` are cards: a padding of 21 px, a radius of 13 px, a fill and no border.

## The swatch of a colour value (A-6)

A line of a diff that holds a colour value shows the colour next to the value. So the user compares 2 colours, not only 2 codes. This holds for a removed, an added and a same line.

| Part | Rule |
|---|---|
| Shape | A square of 13 px (`space.4`) with square corners (L-5 of [component-rules.md](component-rules.md)) |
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
