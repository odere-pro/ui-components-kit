---
description: "The pattern for a live docs site: 1 long page with a landing area, numbered parts, a search and the facts of a project, with do and do not."
tags: [design, patterns]
timestamp: 2026-12-29T23:40:00Z
---

# Pattern: live docs

Bottom line: build the documentation site of a project with a [Frame](../../specs/Frame.md), a landing area and numbered [Parts](../../specs/Part.md). The build reads each fact from the project, so the site and the code say the same.

## When to use it

- A project needs 1 site that shows how to use it, how it works and what its results are.
- The readers have different roles, and each one starts at a different part.
- The facts change with the code: commands, endpoints, test cases, results.
- Do not use it for 1 text with no landing area and no search. Use the pattern [document page](document-page.md).

## Parts

| Part | Job |
|---|---|
| [Frame](../../specs/Frame.md) | The 3 columns, the skip link and the buttons that close a side column |
| [SearchDialog](../../specs/SearchDialog.md) | Finds each section, command, question and case of the site |
| [PartNav](../../specs/PartNav.md) | The numbered list of the parts, with the reading time of each part |
| [ProgressBar](../../specs/ProgressBar.md) | How much of the page the reader has read, and the part in view |
| [PageTitle](../../specs/PageTitle.md) | The title of the landing area, with 1 sentence that tells what the project is |
| [CardGrid](../../specs/CardGrid.md) | 1 [Card](../../specs/Card.md) for each role, with a [Link](../../specs/Link.md) to its first part |
| [Part](../../specs/Part.md) | 1 numbered topic |
| [PartMenu](../../specs/PartMenu.md) | The sections of the part, on a screen with no right column |
| [Section](../../specs/Section.md) | 1 numbered section, with a link to itself |
| [InlineCommand](../../specs/InlineCommand.md) | A short command in a sentence. A press copies it |
| [CopyButton](../../specs/CopyButton.md) | A block of code, with its language and a button that copies it |
| [Table](../../specs/Table.md) | Commands, endpoints and cases. A row can open a note |
| [FilterBar](../../specs/FilterBar.md) | Shows the rows or the questions of 1 kind |
| [Figure](../../specs/Figure.md) | A diagram that opens large |
| [BarChart](../../specs/BarChart.md) | Measured values against a target |
| [PartEnd](../../specs/PartEnd.md) | The link to the source of the part |
| [Toc](../../specs/Toc.md) | The sections of the part in view, in the right column |
| [PageFoot](../../specs/PageFoot.md) | The commit and the date of the build |
| [AppNav](../../specs/AppNav.md) | On a page with 1 document: the list of all documents, in groups |

## How it works

1. The build reads the facts from the project and writes them to data files. The page writes no fact by hand.
2. The build stops when a fact has no source, or when a link has no target.
3. The page gives each part a number, an `id`, a title and a reading time. The build computes the time from the count of words.
4. The PartNav, the PartMenu, the Toc and the search get the same list, so they always agree.
5. On the landing area no part is current, and `detailStart` of the ProgressBar gives its text, such as "Start".
6. The scripts `mode.prePaint` and `sideColumns.prePaint` in the `head` set the saved mode and the saved columns before the page shows.
7. A page with 1 document has the same Frame and the same search. An AppNav with `group` on each item takes the place of the PartNav.

The page `packages/astro/examples/patterns/live-docs.astro` is this pattern, and `make pkg fixture` tests it.

## Examples

| Example | What it shows |
|---|---|
| `Examples/Live docs` in Storybook | A full site: a landing area, 6 parts, a search and 2 documents |
| `Compositions/Content/Examples/Steps with commands` in Storybook | Steps, commands to copy and a warning |
| `Compositions/Content/Examples/Diagram with a key` in Storybook | A diagram, and a table that links each box to its section |
| `Compositions/Content/Examples/Questions` in Storybook | Questions for each kind of reader |
| `Compositions/Data/Examples/Command reference` in Storybook | A filtered table of commands |
| `Compositions/Data/Examples/API reference` in Storybook | Endpoints, 1 call with its answer, and the status codes |
| `Compositions/Data/Examples/Budget chart` in Storybook | Bars against a target, with a table of the same numbers |

## Do

- Read each number, command and endpoint from the project at the build.
- Give each part and each section an `id` that never changes. Other sites link to it.
- Put all parts on 1 page, with no link to the part before or after (owner answer, 2026-12-30).
- Keep the order of the parts: landing area, idea, how it works, architecture, documentation, then an optional FAQ (owner answer, 2026-12-30).
- Keep the ProgressBar, the outside links and the ModeSwitch at the bottom of the left column. The Frame has no place for them, so the page needs a style for it.
- Put the command of a row in its first cell, as an InlineCommand. A press on the rest of the row opens its note.
- Give each command the form that works when the reader pastes it.
- Say it in words when the project has no such thing, such as "This project has no API".
- Put the SearchDialog in the main column with `omitButton`, and a Button with `data-ui-search-open` in the left and the main column. Then the search also works with the left column closed.
- Test the page at 320 CSS px, with the keyboard, and in the dark mode and the light mode.

## Don't

- Don't write a number in the text that a file of the project also has.
- Don't show a part as current while the landing area is in view.
- Don't put a part of the site behind a script. With no script, the reader still reads all the text.
- Don't load a font, a script or a search index from another host.
- Don't put a button in the seal colour on the tall mesh of the landing area (S-2).
- Don't put the names of persons or private data in the examples.
