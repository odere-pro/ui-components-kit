---
description: "A closed list of the sections of 1 part, at the start of the part. It shows only on a screen that has no column for the Toc."
tags: [advice, component]
timestamp: 2026-12-29T00:30:00Z
---

# PartMenu

## Use it when

- A long page has Parts, and its Toc is in the right slot of a Frame. Put 1 PartMenu at the start of each Part with 3 Sections or more, such as a long guide.
- A reader on a phone wants to jump to a section of the part that they read.

## Use something else when

- The screen has a column for the outline: use a Toc.
- The list has the parts of the page, not the sections of 1 part: use a PartNav.
- The list has actions: use a Menu.
- The block holds more than a list of the sections of a part: use a Disclosure.

## Needs

- A Section with the same `id` for each entry. The inner `items` name the headings in a Section.
- `rightWideOnly` on the Frame or the DocLayout, when the Toc is in its slot `right`. If not, a small screen has the outline 2 times.
- The `items` of the Toc of the same Part. The 2 lists have the same form, so make them 1 time.

## Accessibility

- `label` is the text of the control, such as "On this page". `navLabel` is the name of the navigation, with the name of the part, such as "On this page: Start". Then 2 PartMenus have different names.
- The part is a native `details` with links in it, so it works with no script.
- From 1266 px, the PartMenu does not show, and a screen reader does not read it. The Toc has the list there.

## Mistakes

- The same `navLabel` on 2 PartMenus. A screen reader user cannot tell which part each one lists.
- An `id` that no section has. The link goes nowhere, and no error shows.
- A third level of `items`, an empty list, or 2 entries with the same `id`. The build stops.
- A PartMenu on a wide page with no Toc. From 1266 px, the page then has no outline.
- The number in the `label`, such as "1.1 Install". Put it in `number`, as in the Toc.
