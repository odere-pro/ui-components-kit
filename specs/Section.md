---
description: "The spec of the Section: the lower level of a long page, with a title and the text of one topic."
tags: [spec]
timestamp: 2026-12-23T16:00:00Z
---

# Section

Bottom line: a Section is the lower of the 2 levels of a long page. It sits inside a Part and holds a title and the text of one topic.

## Purpose

- The Section splits a Part into topics that a reader can name and jump to.
- A Part holds each Section ([Part](Part.md)). A Toc lists the Sections of one Part ([Toc](Toc.md)).
- The Section renders a `section` element with an `id` from the prop `id` and the data attribute `data-section`. A Toc uses the `id` as a link target. The behaviour `scrollspy` finds each Section by `data-section` as a direct child of its Part, and marks the Section in view.
- The `section` holds, in order, the title with the text of `title`, then the slot.
- The title has the level under the title of the Part (Q-1, T-3). In a DocLayout, the title is an `h3` of the role H3. Under a Part alone, it is an `h2` of the role H2.
- [Part](Part.md) Q-8 asks how the level reaches the Section.
- The Section holds no fixed text.
- With `number`, the title starts with that text and 1 space, such as "1.1 Install" (Q-5). The number has the muted colour and the type role of the title. The page gives the number, and the Section does not count.
- With `linkLabel`, a Link with the sign `#` follows the title. It goes to the `id` of the Section, so a reader can copy the address (Q-6). `linkLabel` is its name for a screen reader, such as "Link to Install".
- The sign shows while the pointer is on the title and while the Link has the keyboard focus. On a device with no hover, it always shows. It takes its place at each time, so the title does not move. In print, it does not show.
- A Section that follows another Section has 89 px of space above it, on each screen (Q-2, L-1). It has no divider and no fill (L-4).
- A paragraph, a list, a quote and a definition list in the Section takes the full width of its content. A page can limit it to 672 px (L-2, Q-4).
- The limit is for body text only. Part Q-6 asks if a heading takes it ([Part](Part.md)).
- The Section writes no `style` attribute and no inline event handler.
- Keyboard: the Section is not a control. The Tab key passes over it. A control inside it keeps its own keyboard use.
- A link to the `id` moves the scroll and the focus to the Section. The `section` has `tabindex="-1"`, as the `main` of the [Frame](Frame.md). So a screen reader reads from there, and the next Tab goes on from there.
- Screen reader: it reads the title as a heading. The Section is a region only if Q-3 gives it a name.

## Anatomy

| Part | Definition |
|---|---|
| title | The heading of the Section, from the prop `title` |
| number | A `span` with `data-part="number"` in the title, before its text. Only with `number` (Q-5) |
| heading link | A [Link](Link.md) with the sign `#` and no underline, 5 px after the title, in the heading. Only with `linkLabel` (Q-6) |
| slot | The place for the text of the Section |
| `titleContent` | A named slot that takes the place of the text of `title`, for a title with code or a Link. `title` holds the same words. The [Markdown](Markdown.md) component uses it |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `id` | `string`, required | None | The `id` of the `section`. It is the target of a link |
| `title` | `string`, required | None | The text of the title |
| `level` | `2` or `3` | `2` | The level of the title. The page sets `3` in a DocLayout, under a Part title of level 2. Owner answer to [Part](Part.md) Q-8: option A |
| `number` | `string` | No value | The number before the title, such as "1.1" (Q-5) |
| `linkLabel` | `string` | No Link | The name of the Link to the Section after its title (Q-6) |

- The prop names are the names of the core contract.
- Core refuses a `level` other than 2 or 3, an `id` that is empty or holds white space or `#`, and an empty `title` (`sectionProblems`).
- The Section has no `variant` and no `tone`. It has one look.

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The Section is not a control, so it has no `hover` or `disabled` state | No change (L-4, M-3) |
| focus-visible | A link of the keyboard goes to the Section | The focus ring is around the title until the focus moves on (L-4) |
| mobile screen | The screen is 390 px wide | S-5 gives the top bar and rows of 55 px, and no rule for a Section. The space between Sections stays 89 px (Q-2, L-1). [Part](Part.md) Q-3 asks the size of a title on the mobile screen |
| dark mode and light mode | The mode of the page changes | The title and the text take the colour of each mode (C-1, C-2, S-4) |

- The Section has no `current` state. See the state `current` of the Toc link ([Toc](Toc.md)).

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `type.h2.*` | `--ui-type-h2-*` | 42 px, line height 48 px, weight 500, letter spacing -0.02em | T-2: H2, T-3 | The title under a Part alone (Q-1) |
| `type.h3.*` | `--ui-type-h3-*` | 26 px, line height 30 px, weight 500, letter spacing -0.015em | T-2: H3, T-3 | The title in a DocLayout (Q-1) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2: text | The title and the text |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted | The number (Q-5) and the sign of the heading link (Q-6) |
| `color.code.option` | `--ui-color-code-option` | C-11 gives each mode | C-11, T-1 | Code in the title, in italics and in the font of the title |
| `space.2` | `--ui-space-2` | 5 px | L-1 | From the title to the heading link (Q-6) |
| `space.5` | `--ui-space-5` | 21 px | L-1: a heading above its text | The gap from the title to the first text |
| `space.8` | `--ui-space-8` | 89 px | L-1: between sections | The space above a Section that follows another, on each screen (Q-2) |
| `width.text` | `--ui-width-text` | 100%. A page can set `var(--ui-width-measure)`, 672 px (Q-4) | L-2, T-2 | The largest width of a paragraph, a list, a quote and a definition list |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The title and the text |
| `focus.width`, `focus.offset`, `color.focus` | `--ui-focus-width`, `--ui-focus-offset`, `--ui-color-focus` | 2 px, 2 px, the focus colour | L-4 | The ring around the title after a link goes to the Section |

- The Section has no fill, no border and square corners (L-4, L-5).
- The Section never uses `color.seal` (C-3). It has no motion token and no transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `section` with an `id` and a native heading for the title. No ARIA role. The heading level is the level under the title of the Part: an `h3` in a DocLayout and an `h2` under a Part alone (Q-1, T-3). The order has no gap (WCAG 1.3.1). Part Q-8 asks how the level reaches the Section. A line of text takes the width of its content (L-2). The page reflows at 320 CSS px |
| DS-2 | `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, on `color.surface` 16.29:1 light and 15.12:1 dark (C-5). The Section adds no other text colour |
| DS-3 | The style reads only the variables of the section "Tokens". It holds no raw colour, size or font value |
| DS-4 | The spec uses the terms Section, Part, Toc, DocLayout, `scrollspy`, `current`, slot, screen, title and fixture. It uses no word of the do-not-use list |
| DS-5 | Not a control. After a link of the keyboard goes to the Section, its title shows the focus ring |
| DS-6 | Not a control. The Section has no target size |
| DS-7 | The Section has no transition and no animation (M-3, M-5). A jump to the `id` of a Section scrolls smoothly: M-3 gives `scroll-behavior: smooth` for a scroll to a target. When the system asks for less motion, the scroll is an instant jump (M-5). The Section sets no scroll style of its own |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `id: "install"`, `title: "Install"`, 2 paragraphs in the slot | One Section |
| `long` | `id: "long-install"`, `title: "Install the tools, the data and the checks before the first build"`, 2 paragraphs in the slot | A title that wraps |
| `inDocLayout` | `id: "run"`, `title: "Run"`, `level: 3`, 2 paragraphs in the slot | The `h3` title of the role H3, as in a DocLayout |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `pair` | 2 Sections, each as `default`, with `id` "install" and "run" | The space of 89 px between 2 Sections (Q-2) |
| `narrow` | As `pair`, in a frame of 390 px | The mobile screen (S-5). The space between the 2 Sections stays 89 px |
| `fullWidth` | As `default`, with a paragraph of 400 characters, in a frame of 1280 px | The text is as wide as the slot (Q-4) |
| `shortLines` | As `fullWidth`, in an element that sets `--ui-width-text: var(--ui-width-measure)` | The text is 672 px wide or less (Q-4) |
| `numbered` | As `default`, with `number: "1.1"` and `linkLabel: "Link to Install"` | The title "1.1 Install". The sign `#` shows on hover and with the keyboard focus (Q-5, Q-6) |

- The tests check `fullWidth` and `shortLines` in each library.
- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- The fixture names `default`, `long` and `inDocLayout` are the names of the core contract. The cases `pair`, `narrow`, `fullWidth` and `shortLines` are new.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. The import source sets the title of a Section as an `h2`. A Part in a DocLayout can use `h2` for its own title (Part Q-1) | Owner answer, 2026-12-22: option A. The title is an `h2` of the role H2 (`type.h2.*`, 42 px) when the Part title is an `h1`. It is an `h3` of the role H3 (`type.h3.*`, 26 px) when the Part title is an `h2`, as in a DocLayout (T-2, T-3, WCAG 1.3.1). [Part](Part.md) Q-8 asks how the level reaches the Section |
| Q-2 | Closed. L-1 gives 89 px "between sections". The import source gives 34 px. See Part Q-2. A phone has no rule (S-5). Options B, C and D give less than 89 px, so they break L-1 and are a rule change | Owner answer, 2026-12-22: option A. 89 px (`space.8`) above a Section that follows another, on each screen (L-1) |
| Q-3 | Closed. The `section` is a region for a screen reader only if it has a name | Owner answer, 2026-12-22: option A. No name: the title names the section by the heading |
| Q-4 | Closed. A page with wide tables had text of 672 px next to tables of the full width. No rule let a page change the measure | Owner answer, 2026-12-28: "full width". It is the default. A page that wants short lines sets `--ui-width-text: var(--ui-width-measure)` on the element around its content (L-2). This replaces the answer of 2026-12-27, where 672 px was the default |
| Q-5 | Closed. A reader could not match a title with its item in the Toc | Owner answer, 2026-12-28: "main header must have numbers as well". The Section takes the number as a text, because a page can count in its own way |
| Q-6 | Closed. A reader could not link to a section | Owner answer, 2026-12-28: "Accept all". A Link with the sign `#` after the title, with the prop `linkLabel`. It has no underline, and K-11 has the exception |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| heading link | anatomy | The Link with the sign `#` after a title. It goes to the place of the title. Do not use: permalink, anchor link |
