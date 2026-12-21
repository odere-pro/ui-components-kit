---
name: ds-brand
description: Keep the brand and look work of the design library tied to the owner choices. Use when a task touches the look of a theme, a component or a page: colour, type, icons or scale. It makes no look choice and sends each look question to the owner.
---

# ds-brand

Bottom line: this skill makes no look choice. The owner picks the design direction, and you follow the recorded pick.

## Steps

1. Read `docs/references/taste.md` if the file exists. It holds the taste profile of the owner.
2. Read `docs/references/direction.md` if the file exists. It holds the chosen direction.
3. If the direction is not chosen, stop and ask the owner. Prepare the options with sources. Do not pick one.
4. Take each look value from a token of the theme. A component style reads only `--ui-*` variables.
5. Check the result against `docs/standard/design-standard.md`.

## Limits

- Write no colour value, font name, icon set or scale in a spec, a guide or a skill.
- No look value becomes the default theme without the owner.
- Use only the terms of `docs/standard/vocabulary.csv`.
