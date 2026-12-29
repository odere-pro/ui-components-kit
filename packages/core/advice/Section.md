---
description: "1 topic inside a Part of a document, with a title that a link can go to. It is the lower level, and a Part is the level above it."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Section

## Use it when

- A Part has 2 or more topics that the reader looks for by name, such as "Send it back" in "Returns".
- A Toc lists the topics. The `id` is the same in the 2 components.

## Use something else when

- The unit is a major topic of the page: use a Part.
- The block is 1 item in a list of items: use a Card.
- The block is a note or a warning: use a Callout.
- The new topic has no name: use a Divider.
- The text is a Markdown file: use a Markdown. It draws each Section.
- The title is of an app screen: use a PageTitle.
- The user sees only 1 of the topics at a time: use Tabs.

## Slots

- `default`: the text of the Section. It can hold a Table, a Figure, a Callout or a CopyButton.
- `titleContent`: a title with code or a Link, in place of the text of `title`. Give the same words in `title`.

## Accessibility

- The title is a heading 1 level under the title of the Part. In a DocLayout, set `level` to 3.
- A link to the `id` moves the focus to the Section, so a screen reader reads from there.
- `linkLabel` is the name of the sign # for a screen reader. Put the title in it: "Link to Install".
- With no `level`, the title is an `h2`. That is correct in a Part whose title is the `h1`.

## Mistakes

- A Section in a `div` in the Part. The Toc does not mark it, because it reads only the direct children of the Part.
- 2 Sections with the same `id` in 2 Parts, such as "install". Put the name of the part first: "start-install".
- A number in `title`, such as "1.1 Install". Give "1.1" in `number`, so that it has the muted colour. The page counts, not the Section.
- An `id` with a space or a `#`, or a `level` other than 2 or 3. The build stops.
