---
description: "The template of a screen plan for the skill design-screen, and how to fill each part."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# The template of a screen plan

Bottom line: copy the template, keep each heading and each state row, and fill each cell. A builder can then write the screen with no more questions.

## The template

```markdown
# Plan: <name of the screen>

- **User:** <who, and what they know>
- **Job:** <one sentence with a result>
- **Moment of use:** <device, place, time pressure, how frequent>
- **Main action:** <the label of the one button>
- **Done means:** <what the user sees, and what changed>

## Content in order

| # | Item | Why the user needs it |
|---|---|---|

## Layout

<text sketch for a wide window>

<text sketch for 320 px>

## States

| State | What the user sees | What the user can do |
|---|---|---|
| Normal | | |
| Empty | | |
| Loading | | |
| Error | | |
| Long text | | |
| Many items | | |
| No permission | | |
| After the action | | |

## Words

| Place | Text |
|---|---|

## Keyboard path

1. <first Tab stop>

## Principles

- <ID>: <the choice that it decided>

## Open points

- Assumed: <what you decided with no source>
- To decide: <the question, and who answers it>
```

## How to fill the states

| State | Ask | Principles |
|---|---|---|
| Normal | What is the usual number of items, with real data? | HIE-04 |
| Empty | Is it empty at the first use, after a filter, or because all work is done? Each one needs its own text | CON-02, USE-02 |
| Loading | How long is the wait? Under 1 s, show nothing. Above that, keep the layout | MOT-02, MOT-03 |
| Error | Which part failed? Keep the rest of the screen and the input of the user | CON-06, USE-01 |
| Long text | What does a name of 60 characters do? What does a language with longer words do? | ACC-11, TYP-01 |
| Many items | From which number does the user need a search, a filter or pages? | USE-05 |
| No permission | Does the user know that the thing exists, why it is closed, and who can open it? | USE-01, CON-06 |
| After the action | Where does focus go, what does a screen reader say, and is there Undo? | ACC-08, USE-02 |

## Two more checks

- **One main action:** if 2 buttons have the same weight, the plan has 2 jobs. Split it, or make one of them secondary.
- **The phone:** the order of the content table is the order of the single column. If the sketch for 320 px has another order, correct the table first.
