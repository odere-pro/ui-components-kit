---
description: "The open items of the tokens package: contrast checks that wait for a rule row or an owner answer."
tags: [tokens, todo]
timestamp: 2026-12-22T09:00:00Z
---

# TODO: tokens

**Bottom line:** 2 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| Put the series pairs in `pairsFor` of `src/contrast.ts`, so each mode and each theme checks them | `src/print.test.ts` needs a print row in C-5 for each pair, and C-5 has no print series rows yet. Today `src/series.test.ts` checks the series rows of light and dark mode | Tokens stream |
| Add the classic series to C-5 | C-9 gives the classic series, but C-5 lists only the default theme. Each classic series has 4.36:1 or more on the page, the surface and the side | Owner, then tokens stream |
