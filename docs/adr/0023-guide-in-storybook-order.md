---
description: "Decision record: the guide in Storybook follows the order of the owner and the toolbar, takes its values from the tokens, and the library has 2 levels of parts."
tags: [adr, docs, storybook]
timestamp: 2026-12-23T10:30:00Z
---

# ADR 0023: Order the guide and the rules from the layout to the specific parts

Bottom line: the guide in Storybook and `docs/design/` have the same 11 sections, in the order that the owner gave. The guide follows the toolbar and takes each value from the tokens. The library has 2 levels of parts: component and composition. This record is Accepted.

## Status

Accepted on 2026-12-23. The owner approved it on that day. This record replaces the order of the sections and the role of the first design system guide in [record 0017](0017-design-docs-follow-the-guide.md). The other decisions of record 0017 stay.

## Context

The owner looked at each story on 2026-12-23 and said: "The guides are organised wrong". The old order put the type before the layout. The layout page also held the padding, the borders and the corners of the components, and the page of the icons held the motion.

The pages of the guide were a copy of the first design system guide. They showed 1 theme in light mode, and a person typed the codes, the names and the ratios. So the page of the colours showed codes of one theme with the names and the ratios of the other theme.

The owner also said: "I do not see where is atomic component and where is composition". No rule told the 2 apart.

## Options

| Question | Chosen | Not chosen |
|---|---|---|
| Which theme and mode does the guide show? | The theme and the mode of the toolbar | The classic theme in light mode only |
| What happens to the pixel comparison with the first guide? | It goes away. The new pages have another order and other content, so the count has no meaning | Keep the old pages in a hidden group |
| How does a reader know the level of a part? | 2 levels that a test reads from the imports | A person sorts the parts |

## Decision

- The guide in Storybook has 11 sections: principles, layout with the screens, type, colour, component rules, icons, images, charts, agent parts, forms and reading progress.
- `docs/design/` has the same sections in the same order. A rule can move to another file, and it keeps its ID and its values. The letter of an ID no longer names the file. [The README of the folder](../design/README.md) lists the file of each ID.
- The guide follows the toolbar: ink or classic, and light or dark.
- Each colour, name, size and ratio on a guide page comes from the tokens. Code computes each ratio. No person types a value.
- `make test guide`, the pixel comparison with the first design guide, goes away with its lists and the old pages. The baseline image of each story stays.
- The library has 2 levels of parts. A component renders no other visible part of the library. A composition renders 1 or more. [The design standard](../standard/design-standard.md#components-and-compositions) has the full rule, and a test checks the group of each part.
- The first design system guide, a private artifact of the owner, stays as it is. It is no longer the picture of the rules.

## Consequences

- Since 2026-12-29 the guide has a page 12, "Choose by need". It shows the advice of the components, not a design rule, so `docs/design/` has no section for it.
- A change of a rule touches 3 places: the rule, the verdict and the page of the guide in Storybook.
- A test or a script that reads a rule by the path of its file changes when the rule moves. A script that finds a rule by its ID does not change.
- A component that gets its first visible part becomes a composition, and its stories move to the other group. The address of a story stays the same.
- A form and the reading progress have a section, and some of their looks have no rule yet. [forms.md](../design/forms.md) and [reading-progress.md](../design/reading-progress.md) list them as questions for the owner.

Back to the [index of the records](README.md).
