---
description: 'The open items of the example screens.'
tags: [svelte, storybook, todo]
timestamp: 2026-12-23T23:25:00Z
---

# TODO: screens

**Bottom line:** 7 open items. Remove an item when it is done.

| Item                                                                                         | Why it is open                                                                             | Who decides                      |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------- |
| Replace the Kicker over the BulletChart with a visible title of the chart                    | The BulletChart shows its title only to a screen reader, and the LineChart shows it to all | The owner                        |
| Let a row of the ProgressLog with a long state wrap at 320 px | "Waiting for input" leaves no width for the command. The step of the question in Agent tasks has no command for this reason | The owner |
| Say that no part is in view | The scroll behaviour writes "Part 1 of 6" while only the landing area of Live docs shows | The owner |
| Give the AppNav groups | Live docs has 2 documents in a flat list. A site with 40 documents needs a name over each group | The owner |
| Give a part of the PartNav a reading time | It has no field for the time, so Live docs shows none | The owner |
| Add a search icon | The icon package has none, so the button of Live docs shows only the word Search | The owner |
| Mark the section again when the user presses a link to the address that the page already has | The browser sends no `hashchange` for the same address. After a scroll of 7 px, a press on the "#" link of a short section marks the section after it. The change is in the scrollspy of `core` | The owner |
