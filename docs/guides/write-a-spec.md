---
description: "How to write a component spec from the template, with the design rules DS-1 to DS-7."
tags: [guide, spec]
timestamp: 2026-12-21T01:00:00Z
---

# Write a spec

Bottom line: copy [the spec template](../../specs/_template.md) to a new file in `specs/`, fill each section, and run `make docs vocab`. A spec gives no colour, font or scale value.

## Steps

1. Copy `specs/_template.md` to `specs/<ComponentName>.md`. The name is a term of [the vocabulary](../standard/vocabulary.md).
2. Write the bottom line: the purpose of the component in one sentence.
3. Fill the sections: purpose, anatomy, props, states, tokens, design rules, fixtures and questions to the owner.
4. List the token paths. The component style reads only `--ui-*` variables.
5. In the design rules table, state how the component meets each rule of [the design standard](../standard/design-standard.md).
6. If the component has a contract in `packages/core`, copy the fixture values from it. `make spec all` compares only the names.
7. Run `make docs vocab`. Fix each term that it flags with the term that the finding gives.
8. Run `make check`.

## Design rules

The template has one row for each rule. Fill all 7 rows.

| ID | What the spec states |
|---|---|
| DS-1 | The accessibility check and the native element used |
| DS-2 | The token pairs that need the contrast test |
| DS-3 | That the style uses only `--ui-*` variables |
| DS-4 | That the spec uses only approved terms |
| DS-5 | The focus ring of each control |
| DS-6 | The target size of each control |
| DS-7 | The transitions that reduced motion stops |

## Limits

- The owner decides the look. Do not put a colour, font, icon set or scale in a spec.
- Add a missing term to the vocabulary before you use it.
