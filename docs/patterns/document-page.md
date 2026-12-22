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

## How it works

1. The page gives the DocLayout a `title`, an optional `kicker` and `leftLabel`. A page with an outline also gives `rightLabel`.
2. The left slot holds the PartNav. The right slot holds the Toc. With no Toc, leave the right slot out: then the text takes its place.
3. The default slot holds the text, or one Part for each topic.
4. The Frame names each landmark with its label, so a screen reader finds them.

The page `fixtures/astro-app/src/pages/pattern/document.astro` is this pattern, and `make pkg fixture` tests it.

## Do

- Let the DocLayout write the `h1` from `title` (T-3).
- Give each side slot that you fill a name with `leftLabel` and `rightLabel`.
- Keep a paragraph, a list and a quote to the width of `width.measure`, 672 px or less (L-2, T-2).
- Put the text of a document in the DocLayout, not in a page of its own design.
- For a Markdown file, put a [Markdown](../../specs/Markdown.md) component in the default slot, with `omitTitle`.
- Test the page at 320 CSS px. It must reflow with no horizontal scroll.
- Test each fixture in the dark mode and the light mode.

## Don't

- Don't add a Display title or a mesh to a document page (S-2, T-3).
- Don't set the heading level of a Part or a Section by hand. The closed rows DocLayout Q-1, Part Q-1 and Section Q-1 give it, and Part Q-8 asks how the level reaches them.
- Don't use the seal for text, such as a link or a heading. The library has no seal text (C-3).
- Don't write a `style` attribute on the page. The style reads only `--ui-*` variables.
- Don't repeat the text of the Kicker in the title.
- Don't use a DocLayout for a screen of an app (S-1). It is for documents.

## Open choices

The specs list the questions for the owner. This pattern waits on them and makes no choice.

- How the heading level reaches a Part and a Section: Q-8 in the Part spec.
- The size of the title on a phone and the space above it: Q-2 and Q-3 in the same spec.
- The look of a link: SQ-2 in [the spec index](../../specs/README.md#questions-to-the-owner).
