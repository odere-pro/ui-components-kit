---
description: "The pattern for a document page: a DocLayout with navigation and outline, with do and do not."
tags: [design, patterns]
timestamp: 2026-12-21T21:00:00Z
---

# Pattern: document page

Bottom line: build a document, a guide or a settings page with a [DocLayout](../../specs/DocLayout.md). The layout gives the reader the title and the outline in the same place on each page.

## When to use it

- The page is one document with a title and a text.
- The reader needs the navigation on the left. An outline on the right is an option.
- A long document uses a [Part](../../specs/Part.md) for each major topic and a [Section](../../specs/Section.md) inside it. A short page puts its text in the default slot.

## Parts

| Part | Job |
|---|---|
| [DocLayout](../../specs/DocLayout.md) | The frame of the page: a Kicker, the `h1` title and the text in the default slot |
| [Frame](../../specs/Frame.md) | The columns and the names of the landmarks. The DocLayout renders it |
| [Kicker](../../specs/Kicker.md) | The short label above the title. It shows only when `kicker` has a value |
| [PartNav](../../specs/PartNav.md) | The links to the parts, in the left slot |
| [Toc](../../specs/Toc.md) | The links to the sections of one part, in the right slot |
| [PartMenu](../../specs/PartMenu.md) | The same links as the Toc, at the start of a part, on a screen with no right column |
| [PartEnd](../../specs/PartEnd.md) | The links to the part before and the part after, as the last element of a part |
| [PageFoot](../../specs/PageFoot.md) | The version and the date of the text, as the last element of the default slot |

## How it works

1. The page gives the DocLayout a `title`, an optional `kicker` and `leftLabel`. A page with an outline also gives `rightLabel`.
2. The left slot holds the PartNav. The right slot holds the Toc. With no Toc, leave the right slot out: then the text takes its place.
3. The default slot holds the text, or one Part for each topic.
4. The Frame names each landmark with its label, so a screen reader finds them.

The page `fixtures/astro-app/src/pages/pattern/document.astro` is this pattern, and `make pkg fixture` tests it.

## A long page of parts

- Each [Part](../../specs/Part.md) can show its number with `showNumber`, the same number as in the PartNav.
- A [PartMenu](../../specs/PartMenu.md) at the start of a Part lists its sections on a screen with no right column.
- A [PartEnd](../../specs/PartEnd.md) at the end of a Part goes to the part before and the part after.
- A [PageFoot](../../specs/PageFoot.md) ends the page with the version and the date of the text.

## A landing area

A landing area is the first area of a document site, before part 1. It tells the reader what the site is and where to start. It is a composition, because each part of it has a spec: a [PageTitle](../../specs/PageTitle.md) with its lead, and 2 to 4 [Cards](../../specs/Card.md) with 1 [Link](../../specs/Link.md) each.

- Make 1 Card for each role of the reader, such as "I use it", "I build it" and "I review it". The Card says what the role finds, and its Link goes to the first part for that role.
- While the landing area is in view, no part is `current` in the PartNav.
- A document site has 1 landing area or none. Only the start page has it.
- Use a [Frame](../../specs/Frame.md) for this page, not a DocLayout. The PageTitle writes the `h1`, and a DocLayout would write a second one.
- Put the PageTitle in the slot `header` of the Frame. Set `tallMesh` to let the mesh go on behind the Cards.
- Give each Part and each Card `level={2}`.
- On the tall mesh, put each Link and each muted text in a Card. Put no seal button there (S-2). The [PageTitle](../../specs/PageTitle.md) has the limits.

## Examples

| Example | What it shows |
|---|---|
| The story `Landing` of the [PageTitle](../../specs/PageTitle.md) in Storybook | A landing area on a tall mesh, with 1 Card for each role |
| `Examples/Live docs` in Storybook | A documentation site: a landing area, 6 numbered parts with a menu and an end, a search, a page foot and 2 Markdown documents |
| `Compositions/Navigation/Examples/Reading progress` in Storybook | A document of 9 parts. The side column and the outline follow the reader |
| `Compositions/Forms/Examples/Settings form` in Storybook | A settings page with checks, a summary of the faults and a save |

## Do

- Let the DocLayout write the `h1` from `title` (T-3).
- Give each side slot that you fill a name with `leftLabel` and `rightLabel`.
- For a page that is only long text, set `--ui-width-text` to `var(--ui-width-measure)` on the content. A line then has 672 px or less (L-2). With tables or diagrams, leave the full width.
- Put the text of a document in the DocLayout, not in a page of its own design.
- For a Markdown file, put a [Markdown](../../specs/Markdown.md) component in the default slot, with `omitTitle`.
- Test the page at 320 CSS px. It must reflow with no horizontal scroll.
- Test each fixture in the dark mode and the light mode.

## Don't

- Don't add a Display title or a mesh to a document page (S-2, T-3). Only the landing area of a site has them.
- Don't forget the heading level. In a DocLayout, a Part has `level={2}` and a Section in it has `level={3}`.
- Don't use the seal for text, such as a link or a heading. The library has no seal text (C-3).
- Don't write a `style` attribute on the page. The style reads only `--ui-*` variables.
- Don't repeat the text of the Kicker in the title.
- Don't use a DocLayout for a screen of an app (S-1). It is for documents.
