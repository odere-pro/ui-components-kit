---
description: 'The open items of the example screens.'
tags: [astro, storybook, todo]
timestamp: 2026-12-23T23:25:00Z
---

# TODO: screens

**Bottom line:** 9 open items. Remove an item when it is done.

| Item                                                                                         | Why it is open                                                                             | Who decides                      |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------- |
| Replace the Kicker over the BulletChart with a visible title of the chart                    | The BulletChart shows its title only to a screen reader, and the LineChart shows it to all | The owner                        |
| Let `submitOf` ignore an Enter that a part used, and let `setMessage` work on each form part | New delivery and the note of an order have their own code for it                           | The task that adds the behaviour |
| Choose the look of a field that an agent filled                                              | `docs/design/forms.md` has no rule. New delivery uses the help text                        | The owner                        |
| Give the Checkbox a hidden label and a look for "some chosen"                                | The table of the orders hides the label with its own style                                 | The owner                        |
| Give the Table a total row                                                                   | The total of an order looks like an item                                                   | The owner                        |
| Give the FilterBar a list of cards                                                           | It filters only the rows of a table. Agent tasks uses buttons and `filters.bindFilters`    | The owner                        |
| Give the TaskCard and the AgentState a call that sets the state                              | Agent tasks replaces the state and its label by script                                     | The owner                        |
| Show the agent on a TaskCard                                                                 | The card has no place for the name. Only the open task shows it                            | The owner                        |
| Let a row of the ProgressLog with a long state wrap at 320 px | "Waiting for input" leaves no width for the command. The step of the question in Agent tasks has no command for this reason | The owner |
