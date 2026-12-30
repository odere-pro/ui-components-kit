---
description: "The full text of a Markdown file, drawn with the parts of this library: headings, lists, tables, code, notes and pictures. It writes no HTML of the text."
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
- You write 1 list, 1 quote or 1 picture in the page: use a List, a Quote or a Figure.
- The page is a topic that you write yourself: use a Section.
- The user writes the text: use a TextArea.
- The user accepts or rejects changed lines: use an InlineDiff.
- The text is the output of a tool of an agent: use a ToolCallCard in a ProgressLog.

## Needs

- Each text of `texts`. The component has no text of its own.
- For a title or a Toc: read the text with `parseMarkdown` of `@odere-pro/ui-components-kit-markdown`. Give the result to `tree` in place of `text`.
- For a Toc: the same `part` on the 2 components, and `tree.sections` as its `items`.
- For a link on each heading of level 2 and 3: `texts.headingLink` with `{heading}` in it, such as "Link to {heading}". Without it, no heading has the link.
- For colours in a code block: a highlighter of the app. It reads the class `language-<name>` of the `code` element and writes the `span` elements that the CopyButton describes.
- For the look of a `diff` block: the words `added` and `removed` in `texts`. Without them, the block shows as code.

## Slots

- `slotContent`: a live part of the page between 2 blocks of the text, such as a StatTiles or a Button. Write `<!-- slot: orders -->` on its own line in the text, and give the part for the name `orders`. In Astro, use a named slot with that name. In Svelte and React, `slotContent` gets the name.

## Accessibility

- The heading levels come from the text. In a DocLayout, set `omitTitle`, so the page has 1 `h1`. To show the title of the text under the `h1` of the page, set `level` to 2. Do the same for an answer in a chat, and give the chat an `h2`.
- A table takes its name from the heading above it. `texts.table` is the name when there is no heading.
- The component cannot correct the text. Give each picture an alternative text, and leave out no heading level.

## Mistakes

- `text` and `tree` together. The build stops.
- `resolve`, `figureHosts` or `idPrefix` together with `tree`. The build stops. Give them to `parseMarkdown`.
- 2 trees on 1 page with no `idPrefix` in `parseMarkdown`. The ids can be the same, so a link goes to the wrong text. 2 texts in `text` do not need it.
- A link of the page to a place in the second text with no `idPrefix`. The component picks the prefix, and it can change.
- `texts.headingLink` with no `{heading}`. The build stops, because each link then has the same name.
- A slot for a part that deletes or sends without a question, in a text that you do not know. The text can put it at any place. Give only parts that are safe there.
- A picture of another site with no `figureHosts`. It shows as a link, not as a picture.
