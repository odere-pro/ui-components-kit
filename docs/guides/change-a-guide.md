---
description: "How to add or change a guide in docs/ so that the index, the links and the checks stay green."
tags: [guide, docs]
timestamp: 2026-12-21T01:00:00Z
---

# Change a guide

Bottom line: edit the guide, keep its front matter, update its row in [the index](../README.md), and run `make check`.

## Steps

1. Write in Simplified Technical English. Keep each sentence at 25 words or less.
2. Start the file with a front matter block: a description, tags and a timestamp.
3. Put the answer in the first sentence, after the title.
4. Use only the terms of [the vocabulary](../standard/vocabulary.md).
5. Add or update one row for the guide in `docs/README.md`. Write a link and the state "written". Replace a row. Do not add a second one.
6. Update the row of the rule in [the register](../standards.md) if the guide changes a rule or its check.
7. Run `make docs-check`, `make standards-check` and `make check`.

## Limits

- A guide never names the import source. Write "the import source".
- A guide gives no colour, font, icon set or scale choice. The owner decides the look.
- When you edit a file, keep its `timestamp` unless the stamp command changes it.
