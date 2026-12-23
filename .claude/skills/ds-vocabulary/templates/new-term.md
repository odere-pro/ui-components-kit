---
description: "The template of a new row of the vocabulary."
tags: [skills, ds-vocabulary, template]
timestamp: 2026-12-21T12:54:24Z
---

# Template: a new term

Add 1 row to `docs/standard/vocabulary.csv`. Replace each field in angle brackets.

````csv
<term>,<group>,<definition: 1 or 2 sentences>,<word not to use>; <word not to use (for a meaning)>
````

1. Take the group from `docs/standard/vocabulary-groups.csv`.
2. Write a component or a layout term as 1 PascalCase word.
3. Put a qualifier in brackets after a word that is wrong only for one meaning.
4. Run `make docs vocab-keep`, then `make docs vocab`.
