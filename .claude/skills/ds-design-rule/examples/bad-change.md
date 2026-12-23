# Bad change: a new radius without a verdict

Bottom line: this change breaks 5 rules of the skill. Each fault and its fix is in the table.

## The request

A developer writes: "Our cards look too round. Make the card radius 10 px everywhere."

## What went wrong

| Fault | Rule of the skill | What the skill must do |
|---|---|---|
| The agent changed L-5 to 10 px with no verdict of the owner | Step 2: stop without a verdict | Show options from the rules, such as 8 px and 13 px, and ask the owner |
| 10 px is not a Fibonacci step | P-4: the golden ratio | Offer only values of the scale. A new step is a question for the owner |
| The agent wrote "Card radius: 10 px" in `components.md` and in `component-rules.md` | One home for each rule | Change L-5 only. K-6 links to it |
| The agent changed the ID of the corner section to L-6 | Never renumber an ID | Keep L-5 |
| The agent did not run `make design refs` | Step 9 | The test of the rule book fails in `make check`, and the drift skill reads an old rule |
| The agent edited the card style in `packages/` in the same change | Step 9: do not fix components here | List the drift. The skill `ds-design-drift` fixes it in its own change |

## The right answer

"A radius change needs a verdict of the owner. The corner steps are 5, 8, 13 and 21 px (L-5). For a card, 8 px is the step below 13 px. Can I show the owner 8 px and 13 px on the guide?"
