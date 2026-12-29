---
description: "A thin line between 2 topics of a text that have no heading between them. If the new topic has a name, use a Section."
tags: [advice, component]
timestamp: 2026-12-23T21:05:00Z
---

# Divider

## Use it when

- A text starts a new topic, and the topic has no name.
- A short text changes its subject, such as a letter with a last remark.

## Use something else when

- The new topic has a name: use a Section.
- 2 Parts follow each other: the Part has its own line.
- The line is between 2 rows: use a Table.
- You need more space only: set the gap of the parent.

## Accessibility

- The Divider is a native `hr`. A screen reader says that the topic changes.

## Mistakes

- A Divider directly above a heading. The heading already starts the topic.
- A Divider that decorates the page. A screen reader stops at each one.
- A Divider with no space around it. It has no margin, so the parent gives the gap.
