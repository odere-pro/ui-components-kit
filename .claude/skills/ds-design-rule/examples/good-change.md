# Good change: the hover fill of the quiet button

Bottom line: the owner gave a verdict, and the rule changed in its one home with its ID. The check, the rule book and the guide followed.

## The request

The owner looks at the guide and writes: "The quiet hover is too weak. Of the 3 options, I like 13%."

## What the skill did

1. It found the home with `references/homes.md`: a button state is K-2 in `docs/design/component-rules.md`.
2. The owner had given a verdict on 3 options, so the skill went on.
3. It added an entry to `docs/references/taste.md` with the 3 options, the verdicts and the exact words.
4. It changed one cell of the K-2 table: "Ink at 11%" became "Ink at 13%". The ID stayed K-2.
5. `git grep "11%"` found the old value in the spec of the button in `specs/` too. The skill replaced it with a link to K-2.
6. It computed the text contrast on the new fill in code. Light: 13.36:1 on `#D7D6D2`. Dark: 11.42:1 on `#343434`. It added both rows to C-5.
7. It ran `make design refs`, then `make design all`. The check found no drift, because the fill uses `color-mix()` with a variable.
8. It looked at the button states on the page `Guide/05 Component rules` in the 4 looks, and gave the owner the name of the page.
9. `make check` exited 0. The summary followed `templates/rule-change.md`.

## Why it is good

- One verdict, one home, one ID.
- No second copy of the value is left.
- The contrast comes from code.
- The guide and the files agree.
