---
description: "Example of a story plan for two small components, with the gaps against the stories that exist."
tags: [example, storybook-kit]
timestamp: 2026-12-23T12:00:00Z
---

# Example: a story plan for `Button` and `Notice`

The plan is for the project in `tests/fixtures/react-states`. The values without a proof come from [states.md](states.md). A test compares both pages.

## Plan

The title of both components comes from the file path. The order of the rows is the order in the sidebar.

| Component | Story | State | Content | Check | Reason |
|---|---|---|---|---|---|
| Button | `Default` | Neutral, medium size | "Save the invoice" | The label is on 1 line. Assertion: a button has this name | The usual state, and the first story of the docs page |
| Button | `Danger` | `tone="danger"` | "Delete the invoice" | The colour is different from `Default`. Visual check | A user must see that the action removes data |
| Button | `Small` | `size="small"` | "Save the invoice" | The button is lower than `Default`. Visual check | Tables use this size |
| Button | `Large` | `size="large"` | "Save the invoice" | The button is higher than `Default`. Visual check | No story shows this size alone |
| Button | `Loading` | `loading=true` | "Save the invoice" | The text is "Saving". Assertion: the button is busy | A user waits here, and no story shows it |
| Button | `LongText` | A label that is longer than the column | "Save the invoice and send it to each person of the finance team" (proposal) | The full label is visible in a column of 320 px. Visual check | A translation can have this length |
| Notice | `Info` | `level="info"` | "The invoice is saved." | Assertion: the text has the role `status` | The usual state |
| Notice | `Error` | `level="error"` | "The invoice is not saved. Try again." (proposal) | Assertion: the text has the role `alert` | A screen reader must speak it at once |

Modes and widths: each story uses the project default. The visual check also takes `Danger` and `Error` in the dark theme, if the project gets one.

Screens and flows: none. The two components do not affect each other in this project.

## Docs pages

| Component | First sentence | When to use a different component |
|---|---|---|
| Button | Starts an action on this page | Use a link to go to a different page |
| Notice | Tells the result of an action | Use the text of the field for a fault in 1 field |

## Gaps

| Gap | Evidence | Action |
|---|---|---|
| `AllSizes` shows 2 sizes in 1 story | `AllSizes` has a `render` with 2 buttons | Replace it with `Large`. `Default` shows the medium size |
| `size="large"` has no story of its own | `states`: not proven | Add `Large` |
| `loading=true` has no story | `states`: not proven, and `AllSizes` does not set it | Add `Loading` |
| `SmallDanger` shows 2 states | It sets the tone and the size | Replace it with `Small` |
| `level="info"` and `level="error"` have no story | `states`: none | Add a story file for `Notice` |

`Default` and `Danger` stay as they are.

## Open questions

- Which texts does the product use? The rows with "proposal" are not from the product.
- `Button` can still get a click while `loading` is true. Is this correct?
