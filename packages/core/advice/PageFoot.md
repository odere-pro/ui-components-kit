---
description: "The last row of a document page. It has the name of the site, the version and the date of the text, and a link to the top. A StatusBar tells how an app is now."
tags: [advice, component]
timestamp: 2026-12-29T00:40:00Z
---

# PageFoot

## Use it when

- A build makes the page from files, and the text can be old, such as a guide. Give the commit and the date.
- The page is longer than 2 windows. Give the link to the top.

## Use something else when

- The row shows what runs in an app: use a StatusBar.
- The links go to the part before and the part after: use a PartEnd.

## Needs

- A place as the last element of the default slot of a Frame or a DocLayout. The Frame puts 89 px above it.
- The version and the date from the build. In a Markdown file, the front matter can hold them, and `tree.frontMatter` gives the text to the page.
- For `topHref`, the `id` of an element at the start of the page that can take the focus. The `main` of a Frame can: use "#main".

## Accessibility

- In a `main`, the row is not a landmark, so it needs no name.
- `topHref` moves the focus only to an element with `tabindex="-1"` or to a control. With no such element, only the scroll moves.
- The label of the version is a link in a sentence. Write the sentence so that it tells what the link opens, such as "Built from commit {version} of {date}".

## Mistakes

- A version that the build does not know, such as "dev" or "unknown". Leave `version` out, and the row shows only the other parts.
- The full hash of a commit as the label. Give 7 to 12 characters.
- The day on which the reader opens the page as the date. Give the day of the build or of the commit.
- A text such as "3 days ago". It is false in a page that nobody builds again.
- 2 PageFoots on 1 page.
