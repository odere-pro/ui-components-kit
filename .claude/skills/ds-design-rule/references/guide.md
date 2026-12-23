# The design system guide

Bottom line: the guide is the group Guide in Storybook. It shows `docs/design/` on the real components. After each rule change, change the page that shows the rule, so that the guide and the files agree.

## Facts

| Fact | Value |
|---|---|
| Where | `packages/astro/src/guide/pages/`, 1 folder for each page. [Its guide](../../../../packages/astro/src/guide/AGENTS.md) tells where each part of a page goes |
| Tools | `packages/astro/src/guide/kit/`. [The guide of the kit](../../../../packages/astro/src/guide/kit/AGENTS.md) tells which tool shows a colour, a size or a ratio |
| Order | The 11 sections of `docs/design/README.md` ([record 0023](../../../../docs/adr/0023-guide-in-storybook-order.md)) |
| Source of truth | The files of `docs/design/`. If the guide and a file disagree, change the guide |
| Not this guide | The first design system guide, a private artifact of the owner. It stays as it is. Do not update it |

## Steps

1. Find the page of the rule: the folder in `pages/` has the number of the section in `docs/design/README.md`.
2. If only a token value changed, do not edit the page. The kit reads each value from the tokens.
3. Change the text or the live example of the rule. Show a value with a tool of the kit. Do not type it.
4. If the page uses a new word for a developer, add it to `kit/words.ts`.
5. Run the stories of the page and the test `src/guide/kit/typed-values.test.ts`.
6. Look at the page in ink and in classic, in light mode and in dark mode, at 1440, 1024 and 390 px. Nothing must be cut or overlap.
7. Give the owner the name of the page and of the section, and the stories whose image changes.

## Rules

- Use the words of the rule. Do not add a value that the files do not have.
- Do not show the history of a rule: no board names, no dates.
