---
description: "The open items of the CSS package: the values that the styles wait for from the owner or the tokens package."
tags: [css, todo]
timestamp: 2026-12-22T02:00:00Z
---

# TODO: css

**Bottom line:** 3 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| `components/inline-diff.css` follows option B of InlineDiff Q-1 (the edge of a hunk) and option A of Q-4 (the word of the decision) | The owner has not answered Q-1 and Q-4. Change the style if the answer is another option | Owner |
| Print colours in `styles/theme/print.css` | Print is a third mode of the tokens. Its values wait on the owner. Today print uses the colours of the mode on screen | Owner, then tokens stream |
| The largest width of the Lead: 672 px, `width.measure` (L-2) | `width.measure` is not a token yet (SQ-6 of `specs/README.md`). Then `lead.css` reads it | Owner, then tokens stream |
