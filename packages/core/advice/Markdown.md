---
description: "The full text of a Markdown file, drawn with the parts of the library: tables, code, callouts, tasks and footnotes."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Markdown

## Use it when

- The page shows a Markdown file, such as a guide, a runbook or a report.
- The text comes from a model or from a person that you do not know. The component writes no HTML of the text.

## Use something else when

- You write the page yourself: use a Part and a Section in a DocLayout.
- The text is 1 note or 1 warning: use a Callout.
- The text is 1 block of code: use a CopyButton around it.

## Needs

- Each text of `texts`. The component has no text of its own.
- For a title or a Toc: read the text with `parseMarkdown` of `@odere-pro/markdown`. Give the result to `tree` in place of `text`.
- For a Toc: the same `part` on the 2 components, and the headings of level 2 of the tree as its `items`.

## Accessibility

- The heading levels come from the text. In a DocLayout, set `omitTitle`, so the page has 1 `h1`.
- A table takes its name from the heading above it. `texts.table` is the name when there is no heading.
- The component cannot correct the text. Give each picture an alternative text, and leave out no heading level.

## Mistakes

- `text` and `tree` together, or none of the 2. The build stops.
- `resolve`, `figureHosts` or `idPrefix` together with `tree`. The build stops. Give them to `parseMarkdown`.
- 2 texts on 1 page with no `idPrefix`. The ids can be the same, so a link goes to the wrong text.
- A picture of another site with no `figureHosts`. It shows as a link, not as a picture.
