---
description: "The index of the component specs, the token paths that the specs cite, and the questions to the owner that more than one spec shares."
tags: [spec, readme]
timestamp: 2026-12-21T14:00:00Z
---

# Specs

Bottom line: this folder holds one spec for each component, layout and agent part. The Astro, Svelte and React libraries build from these specs. A spec takes each value from a rule of [docs/design/](../docs/design/README.md) and cites its ID. A value that no rule gives is a question to the owner.

## How a spec is made

- The file is `specs/<Name>.md`. `<Name>` is the PascalCase term of [the vocabulary](../docs/standard/vocabulary.md).
- The spec has each section of [the template](_template.md), in its order. After the section "Fixtures" it has the section "Questions to the owner". It can end with the section "Proposed terms".
- The props come from the import source, with the names of the vocabulary. When the contracts of `packages/core/src/contracts/` merge, the contract wins and the spec changes to match it.
- The token paths come from the table [Token paths](#token-paths). When the token package merges, its semantic names win and the specs change to match them.
- The behaviour of a component, its keyboard use and its screen reader text are bullets in the section "Purpose" and in the row DS-1.
- A fixture keeps the name that it has in the import source, for example `default` and `long`. Then a story has the same id in each library. The example text of a fixture is neutral.
- A component holds no fixed text of its own. Each visible or spoken text comes from a prop or a slot.

## Index

| Spec | Kind | Batch |
|---|---|---|
| [Badge](Badge.md) | component | 1 |
| [Button](Button.md) | component | 1 |
| [CopyButton](CopyButton.md) | component | 1 |
| [Kicker](Kicker.md) | component | 1 |
| [Lead](Lead.md) | component | 1 |
| [Link](Link.md) | component | 1 |
| [ModeSwitch](ModeSwitch.md) | component | 1 |
| [VisuallyHidden](VisuallyHidden.md) | component | 1 |

## Token paths

The specs cite these paths. Each path is a proposal of the specs until the token package gives the semantic names. The rule gives the value. A path in the vocabulary keeps its vocabulary name.

### Colour

| Token path | Rule | Role |
|---|---|---|
| `color.bg` | C-1, C-2: page | The page ground |
| `color.surface` | C-1: surface, C-2: card | The ground of a card or a panel |
| `color.side` | C-2: side | The ground of the side column in dark mode |
| `color.text` | C-1, C-2: text | Text and headings |
| `color.muted` | C-1, C-2: muted | Secondary text, labels, the lead |
| `color.line` | L-4: line | Dividers, table rows, the edge of a code block. Decoration only |
| `color.control` | L-4: control | The edge of a field, a check box or an outline button, and icons. Not for text |
| `color.strong` | L-4: strong | The edge of the selected item |
| `color.focus` | L-4: focus | The focus ring |
| `color.accent` | C-3: the seal | The fill of the seal button and the one mark. Not for text |
| `color.on-accent` | C-1, C-2: on seal | Text on a seal button |
| `color.fill.quiet` | K-1: the quiet fill | Ink at 7% of its ground |
| `color.fill.quiet-hover` | K-2: quiet button, hover | Ink at 11% |
| `color.fill.quiet-pressed` | K-2: quiet button, pressed | Ink at 15% |
| `color.state.working`, `color.state.waiting`, `color.state.error`, `color.state.done` | C-4 | The colour of an agent state: the square mark |
| `color.wash.working`, `color.wash.waiting`, `color.wash.error`, `color.wash.done` | C-4 | The wash of an agent state |
| `color.pass`, `color.fail`, `color.warn`, `color.neutral` | No rule: [SQ-1](#questions-to-the-owner) | The tone colour of a Badge |
| `color.link` | No rule: [SQ-2](#questions-to-the-owner) | The colour of a Link |
| `color.series.1` to `color.series.6` | No rule: [SQ-3](#questions-to-the-owner) | The series colours of a chart |

### Size, edge and corner

| Token path | Rule | Value |
|---|---|---|
| `space.1` to `space.9` | L-1 | 3, 5, 8, 13, 21, 34, 55, 89 and 144 px |
| `size.control.small` | L-3, K-3 | The height of a small control: 21 px |
| `size.control.medium` | L-3, K-1 | The height of a control: 34 px |
| `size.control.large` | L-3, K-1 | The height of a large control: 55 px |
| `size.row.comfortable` | K-7 | A table row: 55 px |
| `size.row.compact` | K-7 | A compact table row: 34 px |
| `size.icon.inline` | M-1 | An icon in a control: 16 px |
| `size.icon.alone` | M-1 | An icon alone: 20 px |
| `width.measure` | L-2, T-2 | A line of body text: 672 px or less |
| `border.width` | L-4 | 1 px, inside the size |
| `focus.width`, `focus.offset` | L-4, K-2 | 2 px and 2 px |
| `radius.small` | L-5 | 5 px: badge |
| `radius.control` | L-5 | 8 px: button, field, code block |
| `radius.card` | L-5 | 13 px: large control, card, picture |
| `radius.dialog` | L-5 | 21 px: dialog, sheet |

### Type and motion

| Token path | Rule | Value |
|---|---|---|
| `font.sans` | T-1 | All text |
| `font.mono` | T-1 | Code only: file names, commands, diffs |
| `type.display`, `type.h1`, `type.h2`, `type.h3`, `type.h4`, `type.figure`, `type.lead`, `type.body`, `type.small`, `type.label`, `type.button`, `type.code` | T-2 | One type role: size, line height, weight and letter spacing |
| `motion.hover` | M-3 | 150 ms, the fade of a fill |
| `motion.enter` | M-3 | 200 ms, new content rises 10 px |
| `motion.menu` | M-3 | 450 ms, a menu or a popover opens |
| `motion.working` | M-3 | 2 s, one pass of the light band of the working text |

## Questions to the owner

These questions touch more than one spec. A spec cites the ID.

| ID | Question | Options from the rules | Specs |
|---|---|---|---|
| SQ-1 | No rule gives the colours of the 4 tones `pass`, `fail`, `warn` and `neutral` | A: use the agent state colours of C-4: `pass` as done, `fail` as error, `warn` as waiting for input, and `neutral` as muted ink. B: text in ink, and only the square mark of K-3 in the C-4 colour | Badge |
| SQ-2 | No rule gives the look of a Link. C-3 says that the library has no seal text | A: text colour with an underline in the control colour of L-4. B: text colour with an underline in the seal, because an underline is a mark | Link, Toc, PartNav |
| SQ-3 | K-9 gives grey ink at 22% for context and the seal for the one value. No rule gives the 6 series colours of the vocabulary | A: the charts use only grey ink and the seal, and the series colours leave the vocabulary. B: a review board for 6 series colours | BarChart, BulletChart, Legend |
| SQ-4 | K-1 has 2 kinds of button: seal and quiet. The vocabulary has the variants `plain` and `chip` | A: `plain` is the quiet button of K-1, and a new variant gives the seal button. B: a separate prop for the seal, with `plain` and `chip` kept as they are | Button, CopyButton, FilterBar |
| SQ-5 | K-2 gives the look of a press, not of a Button in the state `pressed` (turned on). No rule gives the turned-on look of a chip | A: the strong edge of L-4, "the selected item". B: an ink fill, as the checked box of K-4 | Button, FilterBar |
