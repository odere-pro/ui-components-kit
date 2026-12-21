---
name: ds-vocabulary
description: Use the approved terms of the design library in a spec, a prop, a token path, a guide or a Figma name. Use when you write or review any text that names a component, a layout, a state, a variant or a token role. It points to the vocabulary file and copies none of it.
---

# ds-vocabulary

Bottom line: read `docs/standard/vocabulary.csv` before you name anything, and use only its terms.

## Steps

1. Open `docs/standard/vocabulary.csv`. It is the one source of the terms. `docs/standard/vocabulary.md` tells how to use it. This skill copies neither.
2. Find the term for your meaning. Use it with the same spelling in a spec, a prop, a token path and a guide.
3. Never use a word of the `do_not_use` column for the same meaning.
4. If no term fits, add a row first. Follow "Use it" in `docs/standard/vocabulary.md`.
5. Run `make vocab-check` and fix each finding in your own lines.
6. When you also use the `ste` skill, follow "Work with the STE skill" in `docs/standard/vocabulary.md`.

## Limits

- The vocabulary holds no look choice. Do not add a colour value, a font name or a scale value to it.
- Rule DS-4 of `docs/standard/design-standard.md` is the rule behind this skill.
