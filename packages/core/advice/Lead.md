---
description: "One larger sentence under a heading that tells the reader the point of the page or the part."
tags: [advice, component]
timestamp: 2026-12-23T12:30:00Z
---

# Lead

## Use it when

- You build a heading block of your own, and one sentence tells what the part gives the reader.

## Use something else when

- The heading is a PageTitle or the title of a Part: use the prop `lead` of that component.
- The text is a label above the heading: use a Kicker.
- The text is a note or a warning: use a Callout.

## Accessibility

- The Lead is a paragraph, not a heading. A screen reader reads it after the heading.

## Mistakes

- A Lead with 3 sentences or more. Write one sentence, and put the rest in the text.
- A Lead for each paragraph. Use it one time under one heading.
- `onMesh` on a normal page. It is for the coloured ground of a PageTitle, and the PageTitle sets it itself.
