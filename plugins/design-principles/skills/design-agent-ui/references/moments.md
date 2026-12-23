---
description: "The action table of an agent, the rules for its controls, the 6 moments of a run and the shape of the design."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# The moments of a run and the action table

Bottom line: the way back decides the control. An action that the user can take back runs with Undo. An action with no way back waits for approval.

## The action table

| Action | What it changes | Cost | Who sees it | Way back | Control |
|---|---|---|---|---|---|

Fill one row for each tool of the agent. If you do not know the way back, write "none known" and choose approval.

## The rules for a control

Read the rows from the top. The first row that fits gives the control.

| The action | Control | Principle |
|---|---|---|
| Costs money, reaches a person outside, deletes for good, or has no known way back | Wait for approval, and show the real change | AGT-05 |
| Changes something that the product can restore in full | Run, then show the result with Undo | AGT-06 |
| Changes many items that the product can restore | Run, then show the count, the list and one Undo for all | AGT-06 |
| Only reads | Run at once, and show it in the trace | AGT-02 |

- **Habit:** if one run asks more than 3 times, people approve without reading. Join the approvals of one kind in one list. Put the unusual items first, and let the user take one item out.
- **Undo must be true:** write how the product restores the old state. If an email waits 10 s on the server, Undo is true for 10 s only.
- **A change after the approval:** if the agent changes the amount, the text or the receiver, it asks again.

## The 6 moments

| Moment | The user sees | The user can | Principles |
|---|---|---|---|
| Start | What the agent can and cannot do, and prompts that work | Write a request, pick a prompt | AGT-01, CON-02 |
| Plan | The steps before the run, with the ones that wait for approval | Change, remove or start | AGT-05 |
| Work | The current step, the done steps, the count, and the tool calls as folded rows | Stop, leave and come back, open a row | AGT-02, AGT-04, MOT-02 |
| Approval | The real change, the cost and who gets it | Approve, edit, refuse. The run waits | AGT-05, CON-04 |
| Result | What changed, the sources and the label of the agent | Edit, retry, undo, open a source | AGT-07, AGT-08, AGT-09 |
| Failure | The cause, the last good step, and what is already done | Retry from that step, do it by hand | AGT-10, CON-06 |

Also design the moment when the user was away. On return, the first line says what is done and what waits for the user.

## The keyboard and the screen reader

- The stream has `aria-busy="true"`. One status text comes at the end, not one for each word (AGT-03).
- Focus stays in the message field during the stream. New text does not move focus or the scroll position of a user who reads above.
- An approval that arrives is announced. It does not take the focus from a user who types.
- Stop has a key, and the button shows it (USE-06).

## The shape of the design

```markdown
# Agent interface: <name of the agent>

- **User and job:** <who gives which work to the agent>
- **A mistake costs:** <what happens when the agent is wrong>
- **Length of a run:** <time and number of steps>

## Actions

<the action table>

## Moments

### Start

### Plan

### Work

### Approval

### Result

### Failure

## Keyboard and screen reader

## Principles

- <ID>: <the choice that it decided>

## Open points

- Assumed: <what you decided with no source>
- To decide: <the question, and who answers it>
```

Under each moment, write what the user sees, the real words and the controls.
