---
description: "The open items of the Astro package: the parts that wait for an owner answer or for another component."
tags: [astro, todo]
timestamp: 2026-12-22T09:30:00Z
---

# TODO: astro

**Bottom line:** 2 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| The screenshot of a story has the size of `body`. A menu or a dialog that is absolute or fixed can be cut | No component of today has one | The task that adds the first menu, dialog or toast |
| A Button label with 1 word of more than about 36 letters is wider than a page of 320 px. The FilterBar chips and the ModeSwitch have the same limit | The label is a text with no element, and a flex box does not break such a word. `overflow-wrap: anywhere` on the Button breaks each label to 1 letter in a row that does not wrap. The repair is a `span` around the label, which changes the HTML of the Button in each library | The owner |
