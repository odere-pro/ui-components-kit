---
description: "1 of the major units of a long document, with a small label, a title and an opening sentence. It is the upper level, and a Section is the level in it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Part

## Use it when

- A document has 2 or more topics that the reader names and jumps to, such as "Install" and "Use".
- A list at the side, such as a PartNav, goes to each large topic. The Part is the heading and the text at the end of the link. The `id` and the `number` are the same in the 2 components.

## Use something else when

- The topic is a smaller unit in a Part: use a Section.
- The page is a screen of an app: use a PageTitle.
- The text comes from a Markdown file: use a Markdown with the prop `part`.
- A text changes its topic with no heading: use a Divider.
- The unit is the full document: use a DocLayout. The Part goes in it.

## Slots

- `default`: the text of the Part, or 1 Section for each topic. Put each Section directly in the Part.

## Accessibility

- A link to the `id` moves the focus to the Part, so a screen reader reads from there.
- In a DocLayout, set `level` to 2, and set `level` to 3 on each Section. The DocLayout writes the `h1`.
- With no `level`, the title is an `h1`. Use that only when the page has 1 Part and no other title.

## Mistakes

- An `id` with a space or a `#`. The build stops.
- A `number` that you expect to see. It is data for the PartNav and the Toc. Set `showNumber`, and the title starts with it: "1. Start".
- `showNumber` and "Part 1" in `kicker`. The number then shows 2 times. Give `kicker` an empty string.
- A Part outside the `main` element. The PartNav and the Toc then never mark it. A DocLayout and a Frame write the `main`.
