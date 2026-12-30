---
description: "The coverage of a live docs site by the kit: the component for each part of the page, its state, its spec and what the spec still needs."
tags: [spec, live-docs, components]
timestamp: 2026-12-28T02:05:47Z
---

# Component coverage of a live docs site

Bottom line: the kit covers all 29 parts from the version after 1.0.0. [The spec](spec.md#page-anatomy) lists the parts. Version 1.0.0 covers 26, and 3 components changed for the others. Storybook shows each part together with the others in `Examples/Live docs`.

This table is a record of 2026-12-29, on version 1.0.0 of the packages and the 3 changes after it. The record of 2026-12-28 had 4 parts that exist, 21 that needed a change and 4 that were missing. Read the spec of a component before you build.

## Parts

| ID | Part | Component | State | Spec |
|---|---|---|---|---|
| P-1 | Skip link | Frame, prop `skipLabel` | Exists | [Frame](../../specs/Frame.md) |
| P-2 | Site label | Link and text in the left slot of the Frame | Exists | [Frame](../../specs/Frame.md) |
| P-3 | Search button | SearchDialog | Exists | [SearchDialog](../../specs/SearchDialog.md) |
| P-4 | Part list | PartNav, with `time` | Exists | [PartNav](../../specs/PartNav.md) |
| P-5 | Reading progress | ProgressBar, variant `dotted`, with `detailStart` | Exists | [ProgressBar](../../specs/ProgressBar.md) |
| P-6 | Outside links and mode button | Link, ModeSwitch, Frame | Needs a change | [ModeSwitch](../../specs/ModeSwitch.md), [Frame](../../specs/Frame.md) |
| P-7 | Column controls | Frame, prop `sideControls` | Exists | [Frame](../../specs/Frame.md) |
| P-8 | Landing area | PageTitle | Exists | [PageTitle](../../specs/PageTitle.md) |
| P-9 | Start cards | Card, Link | Exists | [Card](../../specs/Card.md) |
| P-10 | Part head | Part | Exists | [Part](../../specs/Part.md) |
| P-11 | Part menu | PartMenu | Exists | [PartMenu](../../specs/PartMenu.md) |
| P-12 | Section head | Section | Exists | [Section](../../specs/Section.md) |
| P-13 | Result tiles | StatTiles, Badge | Exists | [StatTiles](../../specs/StatTiles.md) |
| P-14 | Text and Callout | Markdown, Callout, List, Link | Exists | [Markdown](../../specs/Markdown.md) |
| P-15 | Code block | CopyButton | Exists | [CopyButton](../../specs/CopyButton.md) |
| P-16 | Inline command | InlineCommand | Exists | [InlineCommand](../../specs/InlineCommand.md) |
| P-17 | Table | Table | Exists | [Table](../../specs/Table.md) |
| P-18 | Filtered table | FilterBar with a Table | Exists | [FilterBar](../../specs/FilterBar.md) |
| P-19 | Row detail | Table, a note under a row | Exists | [Table](../../specs/Table.md) |
| P-20 | Diagram | Figure | Exists | [Figure](../../specs/Figure.md) |
| P-21 | Diagram key | Table, Link | Exists | [Table](../../specs/Table.md) |
| P-22 | Chart | BarChart | Exists | [BarChart](../../specs/BarChart.md) |
| P-23 | API reference | Table, CopyButton, Badge | Exists | [Table](../../specs/Table.md) |
| P-24 | Question list | FilterBar with a list, Section, Link | Exists | [FilterBar](../../specs/FilterBar.md) |
| P-25 | Part end | PartEnd, with only `source` | Exists | [PartEnd](../../specs/PartEnd.md) |
| P-26 | Page foot | PageFoot | Exists | [PageFoot](../../specs/PageFoot.md) |
| P-27 | Section list | Toc | Exists | [Toc](../../specs/Toc.md) |
| P-28 | Search window | SearchDialog | Exists | [SearchDialog](../../specs/SearchDialog.md) |
| P-29 | Document page | Frame, AppNav with groups, Breadcrumbs, Markdown | Exists | [AppNav](../../specs/AppNav.md) |

| State | Parts |
|---|---|
| Exists | 28 |
| Needs a change | 1 |
| Missing | 0 |
| Total | 29 |

A part gets the state of its weakest component.

## Changes after version 1.0.0

| # | Component | Part | What changed |
|---|---|---|---|
| 1 | PartNav | P-4 | `parts[].time` shows a reading time after each link |
| 2 | ProgressBar | P-5 | `detailStart` gives the text while no part is in view, such as "Start" (LD-7) |
| 3 | AppNav | P-29 | `items[].group` puts the documents under names, such as "Guides" and "Decisions" |

4 limits stay open:

- The icon package has no search icon, so the search button shows only its word.
- A CopyButton in a table cell breaks a command into single letters at 390 px. The example uses an InlineCommand there.
- The Frame has no place for the foot of the left column (P-5, P-6). The example keeps the foot at the bottom with a style of its own.
- The example `Examples/Live docs` still shows the answers from before 2026-12-30: its part end has links to the part before and after, and its parts have other names than the thread.

## Examples in Storybook

Each example is in the Astro, the Svelte and the React library, with the same story IDs.

| Example | Parts |
|---|---|
| `Examples/Live docs` | P-1 to P-29, on 1 site with a start page and 2 documents |
| `Compositions/Content/Examples/Steps with commands` | P-14, P-15, P-16 |
| `Compositions/Content/Examples/Diagram with a key` | P-20, P-21 |
| `Compositions/Content/Examples/Questions` | P-24 |
| `Compositions/Data/Examples/Command reference` | P-16, P-17, P-18 |
| `Compositions/Data/Examples/API reference` | P-15, P-17, P-23 |
| `Compositions/Data/Examples/Budget chart` | P-22 |

## What needs no component

| Part | What it is | Where it goes |
|---|---|---|
| Landing area | A composition of a PageTitle and Cards | [The pattern of a document page](../patterns/document-page.md) |
| Row groups | A column with the group, and a FilterBar | [The pattern of a filtered table](../patterns/filter-a-table.md) |
| Highlighter | A tool of the app at the build. The kit gives the colours only | The skill |
| Search index, data files, link check | Work of the build | The skill |

## Where the rules of the kit and the first site differ

| Rule | The kit says | The first site does | Who decides |
|---|---|---|---|
| S-2 of [the layout](../design/layout.md) | A document has no mesh | A mesh of 1,150 px behind the landing area | Decided on 2026-12-28: a landing area can have it |
| S-3 of [the layout](../design/layout.md) | Glass on the top bar of a phone only | A glass top bar on a phone | Decided on 2026-12-29: match the kit. The glass stays |
| L-2 of [the layout](../design/layout.md) | Text takes the full column, and a page of long text can set 672 px | The full column, up to 180 characters | Decided on 2026-12-29: match the kit. The full column is the default |
| T-2 of [the type](../design/type.md) | Small text and code have 13 px | 14 px is the smallest size | Decided on 2026-12-29: match the kit. 13 px stays |
