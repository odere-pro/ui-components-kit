---
description: "The coverage of a live docs site by the kit: the component for each part of the page, its state, its spec and what the spec still needs."
tags: [spec, live-docs, components]
timestamp: 2026-12-28T02:05:47Z
---

# Component coverage of a live docs site

Bottom line: the kit covers 4 of the 29 parts today. [The spec](spec.md#page-anatomy) lists the parts. 21 parts need a change of 17 components, and 4 parts need 4 new components. Another branch has a spec draft for each new component and for 15 of the 17 changes.

This table is a record of 2026-12-28, on the commit `67800432`. "Draft" means that the text is on the branch `component-improvements` and is not merged. A draft can change, so read the spec before you build.

## Parts

| ID | Part | Component | State | Spec |
|---|---|---|---|---|
| P-1 | Skip link | Frame, prop `skipLabel` | Exists | [Frame](../../specs/Frame.md) |
| P-2 | Site label | Link and text in the left slot of the Frame | Needs a change | [Frame](../../specs/Frame.md) |
| P-3 | Search button | SearchDialog | Needs a change | [SearchDialog](../../specs/SearchDialog.md) |
| P-4 | Part list | PartNav | Needs a change | [PartNav](../../specs/PartNav.md) |
| P-5 | Reading progress | ProgressBar, variant `dotted` | Needs a change | [ProgressBar](../../specs/ProgressBar.md) |
| P-6 | Outside links and mode button | Link, ModeSwitch | Needs a change | [ModeSwitch](../../specs/ModeSwitch.md) |
| P-7 | Column controls | Frame, prop `sideControls` | Needs a change | [Frame](../../specs/Frame.md) |
| P-8 | Landing area | PageTitle | Needs a change | [PageTitle](../../specs/PageTitle.md) |
| P-9 | Start cards | Card, Link | Exists | [Card](../../specs/Card.md) |
| P-10 | Part head | Part | Needs a change | [Part](../../specs/Part.md) |
| P-11 | Part menu | `PartMenu` | Missing | Draft |
| P-12 | Section head | Section | Needs a change | [Section](../../specs/Section.md) |
| P-13 | Result tiles | StatTiles, Badge | Needs a change | [StatTiles](../../specs/StatTiles.md) |
| P-14 | Text and Callout | Markdown, Callout, List, Link | Needs a change | [Markdown](../../specs/Markdown.md) |
| P-15 | Code block | CopyButton | Needs a change | [CopyButton](../../specs/CopyButton.md) |
| P-16 | Inline command | `InlineCommand` | Missing | Draft |
| P-17 | Table | Table | Needs a change | [Table](../../specs/Table.md) |
| P-18 | Filtered table | FilterBar with a Table | Needs a change | [FilterBar](../../specs/FilterBar.md) |
| P-19 | Row detail | Table, a note under a row | Needs a change | [Table](../../specs/Table.md) |
| P-20 | Diagram | Figure | Needs a change | [Figure](../../specs/Figure.md) |
| P-21 | Diagram key | Table, Link | Exists | [Table](../../specs/Table.md) |
| P-22 | Chart | BarChart | Needs a change | [BarChart](../../specs/BarChart.md) |
| P-23 | API reference | Table, CopyButton, Badge | Exists | [Table](../../specs/Table.md) |
| P-24 | Question list | FilterBar with a list, Section, Link | Needs a change | [FilterBar](../../specs/FilterBar.md) |
| P-25 | Part end | `PartEnd` | Missing | Draft |
| P-26 | Page foot | `PageFoot` | Missing | Draft |
| P-27 | Section list | Toc | Needs a change | [Toc](../../specs/Toc.md) |
| P-28 | Search window | SearchDialog | Needs a change | [SearchDialog](../../specs/SearchDialog.md) |
| P-29 | Document page | DocLayout, AppNav, Markdown | Needs a change | [DocLayout](../../specs/DocLayout.md), [AppNav](../../specs/AppNav.md) |

| State | Parts |
|---|---|
| Exists | 4 |
| Needs a change | 21 |
| Missing | 4 |
| Total | 29 |

A part gets the state of its weakest component. P-9, P-21 and P-23 have all components, but no example joins them for live docs.

## Missing components

| Component | Part | Has a draft | What the spec must answer |
|---|---|---|---|
| `PartMenu` | P-11 | Yes | If it uses the `Disclosure` of the branch `missing-parts`. If the Frame hides the right slot, so the outline is not on the page 2 times |
| `InlineCommand` | P-16 | Yes | The look of a command in a sentence, to confirm by the owner |
| `PartEnd` | P-25 | Yes | The space above it |
| `PageFoot` | P-26 | Yes | If the version prints |

## Changed components

| # | Component | What live docs need | Where the need is |
|---|---|---|---|
| 1 | Frame | Start widths of 277 and 307 px, no focus ring after a drag, and a toggle that a bar does not cover | Draft |
| 2 | SearchDialog | A window that opens while the left slot is closed: `omitButton` and `data-ui-search-open`. An option for the key `/` | Draft |
| 3 | PartNav | Labels on 1 line with "…" | Draft |
| 4 | Toc | The number of each section, and labels on 1 line | Draft |
| 5 | Part | The number in the title: `showNumber` | Draft |
| 6 | Section | The number in the title and the `#` link: `number`, `linkLabel` | Draft |
| 7 | Markdown | The `#` links, the language of a code block and short names on 1 line | Draft |
| 8 | CopyButton | The button in the block, the name of the language, an icon alone in a cell, and code colours | Draft |
| 9 | Table | Head cells on 1 line, short cells on 1 line, and the note of a row | Draft |
| 10 | FilterBar | A list of questions: `list`. A link to a hidden row turns on the first chip | `list` is built on the branch `claude/parts-no-look-f11325`. The link is a draft |
| 11 | StatTiles | A verdict for each tile: `verdict` | Draft |
| 12 | Figure | The large window and a readable width: `openLabel`, `wide` | Draft |
| 13 | BarChart | An option for a number on each bar, and a number on the target | The draft shows the numbers always. It must change to an option |
| 14 | ModeSwitch | 1 label and a pressed state | Draft |
| 15 | PageTitle | A mesh behind the landing area | Draft. The owner said yes on 2026-12-28 |
| 16 | ProgressBar | A text for the time when no part is current | No draft |
| 17 | AppNav | Groups in the list of the documents, such as "Guides" and "Decisions" | No draft |

- For row 16, the behaviour `scrollspy` marks no link while no part is in view. But it writes the number of the first part in the text of the ProgressBar, so "Part 1 of 6" shows on the landing area.
- For row 17, each item has a `label`, an `href` and an `icon`. A list of 40 documents needs names between its items.
- The Table and the Markdown also need a rule for names. The Markdown gives each table with no heading above it the same text from `texts.table`. LD-18 of the spec then fails.

## What needs no component

| Part | What it is | Where it goes |
|---|---|---|
| Landing area | A composition of a PageTitle and Cards | The pattern of a document page has a draft |
| API reference | A composition of 2 Tables and 1 CopyButton | A story and the pattern `live-docs` |
| Question list | A composition of a FilterBar and Sections | A story and the pattern `live-docs` |
| Diagram key | A Table with Links | The story of the Figure |
| Row groups | A column with the group, and a FilterBar | The pattern of a filtered table has a draft |
| Highlighter | A tool of the app at the build. The kit gives the colours only | The skill |
| Search index, data files, link check | Work of the build | The skill |

## Where the rules of the kit and the first site differ

| Rule | The kit says | The first site does | Who decides |
|---|---|---|---|
| S-2 of [the layout](../design/layout.md) | A document has no mesh | A mesh of 1,150 px behind the landing area | Decided on 2026-12-28: a landing area can have it |
| S-3 of [the layout](../design/layout.md) | No glass | A glass top bar on a phone | Decided on 2026-12-28: no glass. The rule stays |
| L-2 of [the layout](../design/layout.md) | A line of text has 672 px or less | The full column, about 180 characters | Decided on 2026-12-28: 672 px for text. The rule stays |
| T-2 of [the type](../design/type.md) | Small text and code have 13 px | 14 px is the smallest size | Decided on 2026-12-28: 14 px for code and small text in a document. The rule must change |
