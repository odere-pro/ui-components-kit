---
description: "The words of another text or another person, with a line at their start. A Callout holds a note of the writer."
tags: [advice, component]
timestamp: 2026-12-23T21:05:00Z
---

# Quote

## Use it when

- The page repeats the words of another text or another person.
- A page shows what a person said, such as the review of a buyer.

## Use something else when

- The text is a note, a tip or a warning: use a Callout.
- The words are a message of a chat: use a ChatBubble.
- The text opens the page: use a Lead.
- The text is a Markdown file: use a Markdown. It draws each quote with a Quote.

## Slots

- `default`: more blocks after `text`, such as paragraphs, a List or a second Quote. Leave `text` out when the slot holds all the words.

## Accessibility

- The Quote is a native `blockquote`. A screen reader says where it starts and ends.
- Say in the text before the Quote whose words they are. The Quote does not show it.

## Mistakes

- A Quote for a sentence of your own that is important. Use a Callout.
- Quotation marks around the text. The line already shows that it is a quote.
- A Quote with no `text` and an empty slot. It shows an empty line.
