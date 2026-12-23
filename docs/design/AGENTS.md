---
description: "How an agent reads and changes the design system in docs/design: one home for each rule, an owner verdict before each change, and the guide kept in step."
tags: [design, agents, guide]
timestamp: 2026-12-21T12:21:30Z
---

# docs/design

**Bottom line:** this folder is the one source of each design rule. Read the section that your task touches before you write a spec, a token, a component or a page. Change a rule only after a verdict of the owner.

## Why

- A rule in 2 places drifts. So each rule has one home, and other files link to it.
- The owner chose the look on review boards. An agent does not choose a colour, a font, an icon set or a scale.
- The guide in Storybook shows these files on live components. It is a picture of the files, not a second source.

## How

### Read

| Task | Read first |
|---|---|
| A token: colour, space, type, radius, motion | The section of the token: [colour.md](colour.md), [layout.md](layout.md) for space, [type.md](type.md), or [component-rules.md](component-rules.md) for radius and motion |
| A component spec or a component | [component-rules.md](component-rules.md) for its padding, radius, states and motion, then [components.md](components.md) |
| A form, or a part of one | [forms.md](forms.md) |
| An icon, a picture or a chart | [icons.md](icons.md), [images.md](images.md) or [charts.md](charts.md) |
| A progress bar or the navigation of a long page | [reading-progress.md](reading-progress.md) |
| An agent component | [agent-parts.md](agent-parts.md), then [components.md](components.md) |
| A page or a screen | [layout.md](layout.md), then [type.md](type.md) for the page title |
| A review of a change | [principles/](principles/README.md), then the section of the change |
| A component that drifts, or one from another design system | The skill `ds-design-drift`. It runs `make design changed` and reads the rule book of the skill |

### Change a rule

The skill `ds-design-rule` runs these steps.

1. Get a verdict of the owner: like, dislike or want. A board or the guide shows the options.
2. Add the verdict, the date and the words of the owner to [../references/taste.md](../references/taste.md).
3. Change the rule in its one home in this folder. Keep its ID. Do not copy it to a second file.
4. If a colour changes, compute each pair in code with the formula of the Web Content Accessibility Guidelines (WCAG) 2.2. Update the contrast table of [colour.md](colour.md).
5. If a third-party asset enters, add its row to [../references/licences.md](../references/licences.md).
6. Run `make design refs`. It writes the rule book of `ds-design-drift` again from this folder.
7. Run `make design all` and list the components that now drift. Fix them in a separate change.
8. Update the page of the guide in Storybook that shows the rule.
9. Run `make check`.

### Write

- Each file has front matter, a bottom line and rules in tables or short bullets.
- Each rule section has an ID in its heading. Never renumber or reuse an ID. A rule that moves to another file keeps its ID.
- [forms.md](forms.md) and [reading-progress.md](reading-progress.md) point to the home of a rule. Do not copy a value into them.
- `scripts/design-rules.mjs` reads the tables and sentences that [../../.claude/skills/ds-design-rule/references/homes.md](../../.claude/skills/ds-design-rule/references/homes.md) lists. If you change their form, run `make check`. The check names the ID that it cannot read.
- State the rule, not its history. The history goes to [../references/](../references/README.md).
- Use Simplified Technical English and the terms of `docs/standard/vocabulary.csv`.
- Keep the section order of [README.md](README.md). It is the order of the guide.
- Do not link a file under `tmp/`.
