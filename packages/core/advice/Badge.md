---
description: "A short word with a colour mark that tells the result of a row or an item: pass, fail, review, draft."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Badge

## Use it when

- A row, a list item or a heading has a result that the user sees at a glance.
- The result is one word or two, such as "Pass" or "Review".

## Use something else when

- The word tells what an agent does now: use an AgentState.
- The mark tells that an agent wrote a text: use a ProvenanceBadge.
- The results are in a DataTable: use its prop `badges`. The DataTable draws each Badge.
- The label sits above a heading: use a Kicker.
- The text is a key of the keyboard: use a Kbd.
- The state is that of a part of the app, and it shows on each page: use a StatusBar.

## Accessibility

- A screen reader reads the label only. The colour mark has no text.
- The Badge is not a control and takes no focus.
- A screen reader does not tell a change of the Badge. Give the change in a status text of the page.

## Mistakes

- A label that does not name the result, such as "3" with the tone `fail`. The colour alone tells the user nothing.
- A Badge as a button or a filter. The user cannot press it. Use a Button or a FilterBar.
- A tone for a word that is not a result. Leave `tone` out: the Badge is then `neutral`, with no mark.
