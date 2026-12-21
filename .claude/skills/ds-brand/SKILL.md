---
name: ds-brand
description: "Keep the brand and look work of the design library tied to the choices of the owner. Use when a task touches the look of a theme, a component or a page: colour, type, icons or scale. It makes no look choice and sends each look question to the owner."
---

# ds-brand

Bottom line: this skill makes no look choice. The owner picks the design direction, and you follow the recorded pick.

## Steps

1. Read `docs/design/AGENTS.md` and the sections of `docs/design/` that the task touches. They hold the rules of the chosen direction.
2. Read `docs/references/taste.md` for the reasons behind a rule.
3. If the rules do not answer the question, stop. Ask the owner in the shape of [templates/owner-question.md](templates/owner-question.md). Do not pick an option.
4. Take each look value from a token of the theme. A component style reads only `--ui-*` variables.
5. Check the result against `docs/standard/design-standard.md`.
6. If the owner gives a new verdict, use the skill `ds-design-rule`.

## Limits

- Write no colour value, font name, icon set or scale in a spec, a guide or a skill.
- No look value becomes the default theme without the owner.
- Use only the terms of `docs/standard/vocabulary.csv`.

## References and examples

- [references/owner-choices.md](references/owner-choices.md): where the choices of the owner live.
- [templates/owner-question.md](templates/owner-question.md): the shape of a look question to the owner.
- [examples/good-owner-question.md](examples/good-owner-question.md): a question with sourced options and no pick.
- [examples/bad-owner-question.md](examples/bad-owner-question.md): an agent that picks a look and writes it.
