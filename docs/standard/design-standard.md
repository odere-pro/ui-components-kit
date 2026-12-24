---
description: "The design standard: 7 DS-n rules with their checks and states, and no look choice."
tags: [design]
timestamp: 2026-12-21T00:47:54Z
---

# Design standard

Bottom line: this standard gives 7 design rules, DS-1 to DS-7. The register [standards.md](../standards.md) gives the reason, the check and the state of each rule. This file makes no look choice: the owner picks the colour, font, icon set and scale.

## How to use this standard

- A spec, a component and a review cite a rule by its ID, such as DS-1.
- Use the terms of [vocabulary.csv](vocabulary.csv). Add a term there before you use it. [vocabulary.md](vocabulary.md) explains the file.

## Never-cut rules

| ID | Rule |
|---|---|
| DS-1 | Each component passes an accessibility check |
| DS-2 | Each token pair meets the contrast target in each mode: 4.5:1 for text, and 3:1 for large text, marks, the parts of a control and the focus ring |
| DS-3 | A component style uses only `--ui-*` variables |
| DS-4 | Use only the approved terms of the vocabulary in the names, values and token paths that a change adds |

## Accessibility rules

| ID | Rule |
|---|---|
| DS-5 | Each control that a user can reach shows the focus ring when it has the keyboard focus (state `focus-visible`) |
| DS-6 | Each control has a target size that meets the target size rule of WCAG 2.2 level AA |
| DS-7 | Reduced motion stops each transition |

## Rules in detail

### DS-1: accessibility check

- A native element comes first. A component adds ARIA (Accessible Rich Internet Applications) attributes only when no native element has the same function.
- Colour is never the only sign of a state.
- The check reads the spec and the 3 libraries of the component.

### DS-2: token contrast

- The test reads each token pair of a theme in the dark mode and in the light mode.
- The rule gives the ratios only. It gives no colour value.

### DS-3: `--ui-*` variables only

- The build writes the `--ui-*` variables from the token paths.
- A raw colour, size or font value in a component style breaks the rule.
- One exception, from the owner on 2026-12-22: the clip box of `visually-hidden.css` writes 1 px and -1 px. It is a technique, not a design value. The drift check allows these 2 values in that file only.

### DS-4: vocabulary

- [vocabulary.md](vocabulary.md) tells how the check works. The register has a second, manual row for the prose cases that a tool cannot judge.

### DS-5: focus visible

- The focus ring uses a token of the theme. This standard does not set its look.

### DS-6: target size

- A spec states the target size of each control. The size comes from a token, not from this standard.

## Components and compositions

Each part of the library is a component, a composition or a layout. The Storybook sidebar has 1 group for each. The group `Examples` holds whole screens that are made of them.

| Level | Rule | Example |
|---|---|---|
| Component | It renders no other visible part of the library | Badge, Button, Field |
| Composition | It renders 1 or more other visible parts of the library | Dialog renders the Button |
| Layout | It is a term of the group `layout` in [vocabulary.csv](vocabulary.csv) | Frame, Section |

- The subgroups of the sidebar sort the parts by use. A part that opens on top of the page is in `Overlays` of its group: the Tooltip is a component, and the Dialog, the Menu, the Popover and the Toast are compositions.
- VisuallyHidden does not count, because a user cannot see it.
- The content that a page puts in a slot does not count. Only the parts that the component renders count.
- An example that joins parts, such as a form, is a composition, also when the library does not ship it.
- A test reads the imports of each part and fails when its stories are in the wrong group.

## Owner decisions

The owner decides the look. No rule here sets a colour, a font, an icon set or a scale. A spec for a new component uses [the spec template](../../specs/_template.md).
