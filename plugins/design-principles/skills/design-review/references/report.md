---
description: "The rules of a design review: what each input shows, the 3 levels of a finding and the shape of the report."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# The rules of a design review

Bottom line: rank by the effect on the user, and say what the input did not show.

## What each input shows

| Input | You can check | You cannot check |
|---|---|---|
| A picture or a mock-up | Grouping, order, words, density, the number of main actions | Keyboard, focus, screen reader, motion, other states, other widths, exact colours |
| Code with no browser | Native elements, labels, focus styles, colour pairs, states that exist, durations | The true layout, wrapping, what loads late, what covers what |
| A page in a browser | Most of the 2 rows above, and the keyboard path | Other data, other roles, a real screen reader |

Write each part that you cannot check in the report. Do not turn it into a finding.

## The levels

| Level | Use it when | Example |
|---|---|---|
| Blocker | A group of users cannot do the main job, or a user loses work, money or data | The only delete button has no Undo and no question |
| Major | The user can do the job, but stops, guesses or makes an error. Also each fail of WCAG level A or AA that is not a Blocker | The body text has a contrast below 4.5:1 |
| Minor | The user is slower, or the screen is less clear | A label starts with a word that carries no meaning |

- If 2 findings have one level, put the one on the main job first.
- A finding with no effect on a user is not a finding.
- Do not add findings to reach a number. If the screen is good, a report of 1 finding is correct.

## The shape of the report

```markdown
# Review: <screen>

- **Input:** <picture, page or code, with the path>
- **User and job:** <who does what> (assumed)
- **Result:** <n> Blocker, <n> Major, <n> Minor

## Findings

### 1. Blocker: <the fault in one line>

- **Place:** <the file with the line or the element, or where on the picture>
- **Effect:** <who meets it, and what happens to them>
- **Principle:** <ID>, <the principle in a few words> ([source](<address from the reference>))
- **Fix:** <the smallest change that removes the effect>

## Keep

- <what works and must stay>

## Not checked

- <the part, and why the input does not show it>

## Questions

- <a conflict with a project rule, or a decision that the user must make>
```

Give one main principle for each finding. Take its source from the reference, not from memory.
