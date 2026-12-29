---
description: "The spec of the Part: the upper level of a long page, with a kicker, a title and a lead."
tags: [spec]
timestamp: 2026-12-21T18:47:56Z
---

# Part

Bottom line: a Part is the upper of the 2 levels of a long page. It holds a Kicker, a title and an optional Lead, then the Sections of the part.

## Purpose

- The Part splits a long page into units that a reader can name, jump to and count.
- A DocLayout holds each Part in its default slot ([DocLayout](DocLayout.md)). A Part holds each Section of the part ([Section](Section.md)).
- The Part renders a `section` element with an `id` from the prop `id`. A PartNav and a Toc use the `id` as a link target ([PartNav](PartNav.md), [Toc](Toc.md)).
- The `section` also carries the prop `number` in the data attribute `data-part`. The behaviour `scrollspy` finds each Part by `main .ui-part[data-part]`, so the class `ui-part` and `data-part` stay on the `section`. It leaves out a Part inside another Part, such as an example in a guide. It marks the PartNav link with the same number. The reader sees the number if the page sets `showNumber`, or if the author writes it in `kicker`.
- The head of the Part has, in order, the Kicker with the text of `kicker`, the title, and the Lead with the text of `lead` when `lead` has a value.
- The Kicker renders as [Kicker](Kicker.md) gives, and the Lead renders as [Lead](Lead.md) gives.
- The title of a Part in a DocLayout is an `h2` of the role H2. The title of a Part alone is an `h1` of the role H1 (Q-1, T-2, T-3).
- The page then has one `h1`, and its headings go down with no gap (WCAG 1.3.1). Q-8 asks how the level reaches the Part.
- An empty string in `kicker` counts as no value, and no Kicker renders. An empty string in `lead` counts as no value, and no Lead renders.
- The Part holds no fixed text. It writes no "Part 1" of its own.
- With `showNumber`, the title starts with the number, a full stop and 1 space, such as "1. Start" (Q-10). The number has the muted colour and the type role of the title. It is a part of the heading, so a screen reader reads it too.
- A page with `showNumber` gives `kicker` an empty string, so the number does not show 2 times. The Lead is an option, as always. Each Section can show its own number, such as "1.1" ([Section](Section.md) Q-5).
- A [PartEnd](PartEnd.md) as the last element of the Part has 55 px (`space.7`) above it. The Part gives this space (PartEnd Q-1).
- A Part that follows another Part has a divider above it: a line in `color.line`, with space above and under it (L-4, L-1).
- A paragraph, a list, a quote and a definition list in the Part takes the full width of its content. A page can limit it to 672 px (L-2, Q-9).
- The limit is for body text only. Q-6 asks if a heading takes it.
- In print, the import source starts each Part on a new page. See Q-4.
- The Part writes no `style` attribute and no inline event handler.
- Keyboard: the Part is not a control. The Tab key passes over it. A control inside it keeps its own keyboard use.
- A link to the `id`, such as a link of the PartNav, moves the scroll and the focus to the Part. The `section` has `tabindex="-1"`, as the [Section](Section.md). So a screen reader reads from there, and the next Tab goes on from there.
- Screen reader: it reads the title as a heading, and the Part as a region only if Q-5 gives it a name.

## Anatomy

| Part | Definition |
|---|---|
| head | The `header` element with the Kicker, the title and the Lead |
| Kicker | The short label above the title |
| title | The heading of the Part, from the prop `title`: an `h2` in a DocLayout, an `h1` alone (Q-1) |
| number | A `span` with `data-part="number"` in the title, before its text. Only with `showNumber` (Q-10) |
| Lead | The opening sentence of the Part, in the muted colour. Only when `lead` has a value |
| divider | The line above a Part that follows another Part |
| slot | The place for the Sections of the Part |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `id` | `string`, required | None | The `id` of the `section`. It is the target of a link |
| `number` | `string`, required | None | The number of the Part. It goes to a data attribute. It shows in the title only with `showNumber` (Q-10) |
| `kicker` | `string`, required | None | The text of the Kicker. With an empty string, no Kicker renders |
| `title` | `string`, required | None | The text of the title |
| `lead` | `string` | No value | The text of the Lead. With no value or an empty string, no Lead renders |
| `showNumber` | `boolean` | `false` | The title starts with `number` and a full stop (Q-10) |
| `level` | `1` or `2` | `1` | The level of the title. The page sets `2` in a DocLayout. Owner answer to Q-8: option A |

- The prop names are the names of the core contract.
- `number` holds a string, because the author can write a value such as "2a".
- Core refuses a `level` other than 1 or 2, an `id` that is empty or holds white space or `#`, an empty `number` and an empty `title` (`partProblems`).

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The Part is not a control, so it has no `hover` or `disabled` state | No change (L-4, M-3) |
| focus-visible | A link of the keyboard goes to the Part | The focus ring is around the title until the focus moves on (L-4) |
| mobile screen | The screen is 390 px wide | S-5 gives the top bar and rows of 55 px, and no rule for a Part. The size of the title is Q-3. The space between Parts is Q-2 |
| dark mode and light mode | The mode of the page changes | The text and the divider take the colour of each mode (C-1, C-2, L-4, S-4) |

- The Part has no `current` state. The page sets `current` on the link of the Part in a PartNav. See the state `current` of the PartNav link ([PartNav](PartNav.md)).

## Tokens

The style reads only `--ui-*` variables. The Kicker and the Lead have their own tokens in their specs. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `type.h1.*` | `--ui-type-h1-*` | 68 px, line height 78 px, weight 500 | T-2: H1, T-3 | The title of a Part alone (Q-1) |
| `type.h2.*` | `--ui-type-h2-*` | 42 px, line height 48 px, weight 500 | T-2: H2, T-3 | The title of a Part in a DocLayout (Q-1) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2: text | The title and the text |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted | The number in the title (Q-10) |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4: line | The divider above a Part. Decoration only |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The width of the divider |
| `space.3` | `--ui-space-3` | 8 px | L-1: a label above its heading | The gap from the Kicker to the title. Kicker Q-2 says if the Kicker or the Part sets it |
| `space.5` | `--ui-space-5` | 21 px | L-1: a heading above its text | The gap from the title to the Lead. Lead Q-1 says if the Lead or the Part sets it |
| `space.6` | `--ui-space-6` | 34 px | L-1 | The gap from the head to the first Section, and from a [PartMenu](PartMenu.md) to the first Section. Q-7 option B |
| `space.7` or `space.8` | `--ui-space-7` or `--ui-space-8` | 55 px or 89 px | L-1: between groups, between sections | The space above the divider: see Q-2 |
| `space.6` or `space.7` | `--ui-space-6` or `--ui-space-7` | 34 px or 55 px | No rule: Q-2 | The space under the divider. It depends on Q-2 |
| `width.text` | `--ui-width-text` | 100%. A page can set `var(--ui-width-measure)`, 672 px (Q-9) | L-2, T-2 | The largest width of a paragraph, a list, a quote and a definition list |
| `width.measure` | `--ui-width-measure` | 672 px or less | L-2 | The largest width of the Lead, from its own spec (Q-6) |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The title and the text |
| `focus.width`, `focus.offset`, `color.focus` | `--ui-focus-width`, `--ui-focus-offset`, `--ui-color-focus` | 2 px, 2 px, the focus colour | L-4 | The ring around the title after a link goes to the Part |

- The Part has no fill and a divider only (L-4). Its corners are square (L-5: the page and the dividers).
- The Part never uses `color.seal` (C-3). It has no motion token and no transition.

### Values of the answers

The owner took the recommended option of each question on 2026-12-22. This table gives the value that each answer sets.

| Question | Value |
|---|---|
| Q-2 | Options A and D: 89 px (`space.8`) above the divider and 55 px (`space.7`) under it. The divider is the top border of the Part |
| Q-3 | Option B: in a Frame, the `h1` title takes the H2 size, 42 px, on the top bar step of the Frame (Frame Q-2: a Frame narrower than 880 px). A Part outside a Frame keeps the H1 size |
| Q-4 | Option B: no forced page break. The title does not end a printed page |
| Q-5 | Option A: no region name |
| Q-6 | Option B: a heading takes the width of the slot. The Lead takes the measure, as body text |
| Q-7 | Option B: 34 px (`space.6`) from the head to the first Section |
| Q-8 | Option A: the prop `level` |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `section` with an `id`, a native `header`, and a heading for the title. No ARIA role. The title is an `h2` in a DocLayout and an `h1` alone, so the page has one `h1` (Q-1, T-3). The heading order has no gap: a Section has the next level (WCAG 1.3.1). Q-8 asks how the level reaches the Part. A line of text takes the width of its content (L-2). The page reflows at 320 CSS px |
| DS-2 | `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, on `color.surface` 16.29:1 light and 15.12:1 dark. The Lead: `color.muted` on `color.page` 6.09:1 light and 5.54:1 dark, on `color.surface` 5.62:1 light and 5.10:1 dark (C-5). The divider: `color.line` on `color.page` and on `color.surface` is decoration only (L-4, C-5) |
| DS-3 | The style reads only the variables of the section "Tokens" and those of the Kicker and the Lead. It holds no raw colour, size or font value |
| DS-4 | The spec uses the terms Part, Section, DocLayout, PartNav, Toc, Kicker, Lead, slot, screen, `current` and fixture. It writes "title" for the heading of a Part. "Proposed terms" lists head and divider |
| DS-5 | Not a control. After a link of the keyboard goes to the Part, its title shows the focus ring |
| DS-6 | Not a control. The Part has no target size |
| DS-7 | The Part has no transition and no animation (M-3, M-5). A jump to the `id` of a Part scrolls smoothly: M-3 gives `scroll-behavior: smooth` for a scroll to a target. When the system asks for less motion, the scroll is an instant jump (M-5). The Part sets no scroll style of its own |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `id: "start"`, `number: "1"`, `kicker: "Part 1"`, `title: "Start"`, `lead: "What the part shows."`, 2 Sections in the slot | The head and 2 Sections |
| `noLead` | `id: "use"`, `number: "2"`, `kicker: "Part 2"`, `title: "Use it"`, no `lead`, 2 Sections in the slot | No Lead. The title is followed by the first Section |
| `long` | `id: "long-start"`, `number: "12"`, `kicker: "Part 12 of the reference"`, `title: "A part with a long title that must wrap onto more than one line"`, `lead: "One long sentence that tells the reader what the part shows and why each section is important."`, 2 Sections in the slot | A title and a Lead that wrap |
| `inDocLayout` | `id: "set-up"`, `number: "3"`, `kicker: "Part 3"`, `title: "Set up"`, `lead: "What the part sets up."`, `level: 2`, 2 Sections of level 3 in the slot | The `h2` title of the role H2, as in a DocLayout |
| `showNumber` | As `default`, with `kicker: ""`, no `lead`, `showNumber: true`, and 2 Sections with the numbers "1.1" and "1.2" | The titles "1. Start", "1.1" and "1.2". No Kicker and no Lead (Q-10) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `pair` | 2 Parts: `default`, then `noLead` | The divider and the space between the 2 Parts |
| `narrow` | As `pair`, in a frame of 390 px | The mobile screen (S-5) |
| `fullWidth` | As `default`, with a paragraph of 400 characters, in a frame of 1280 px | The text is as wide as the slot (Q-9) |
| `shortLines` | As `fullWidth`, in an element that sets `--ui-width-text: var(--ui-width-measure)` | The text is 672 px wide or less (Q-9) |

- The tests check `fullWidth` and `shortLines` in each library.
- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- The fixtures `default`, `noLead`, `long` and `showNumber` show a Part alone, so the title is an `h1` (Q-1). The fixture `inDocLayout` shows the `h2` title of a Part in a DocLayout.
- The fixture names `default`, `noLead`, `long`, `inDocLayout` and `showNumber` are the names of the core contract. The cases `pair`, `narrow`, `fullWidth` and `shortLines` are new.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. The import source sets the title of a Part as an `h1`. A DocLayout also has an `h1`. Each answer needs a prop or a context that passes the heading level to the Part and the Section | Owner answer, 2026-12-22: option A. The page has one `h1`. In a DocLayout, the title is an `h2` of the role H2 (`type.h2.*`, 42 px). A Part alone keeps an `h1` of the role H1 (`type.h1.*`, 68 px, T-3). The Section follows with the next level (T-2, WCAG 1.3.1). Q-8 asks how the level reaches the Part |
| Q-2 | Closed. L-1 gives 89 px "between sections" and 55 px "between groups". The import source gives a Part 55 px above its divider and 34 px under it, and a Section 34 px above the next Section. A Part would then sit closer to the next Part than a Section does. No rule gives the space under the divider | Owner answer, 2026-12-22: options A and D. 89 px (`space.8`) above the divider and 55 px (`space.7`) under it |
| Q-3 | Closed. A title of 68 px or 42 px is large for a phone. S-5 gives 42 px to the title of an app screen only | Owner answer, 2026-12-22: option B. In a Frame, the title takes 42 px (H2) on the top bar step (S-5) |
| Q-4 | Closed. The import source starts each Part on a new page in print. C-8 gives the print colours only. No rule gives a page break | Owner answer, 2026-12-22: option B. No forced break |
| Q-5 | Closed. The `section` is a region for a screen reader only if it has a name | Owner answer, 2026-12-22: option A. No name: the title names the section by the heading |
| Q-6 | Closed. L-2 and T-2 give the measure of 672 px to body text only. No rule says if a heading of level 1 to 4 takes it. Does a heading take the measure? | Owner answer, 2026-12-22: option B. A heading takes the width of the slot |
| Q-7 | Closed. No rule gives the gap from the head of a Part to its first Section. L-1 "a heading sits 21 px above its text" does not cover a head and a Section | Owner answer, 2026-12-22: option B. 34 px (`space.6`) |
| Q-8 | Closed. Q-1 gives the heading level by place: an `h2` in a DocLayout, an `h1` alone. How does the level reach the Part and the Section? This also gives the level of a Section in a DocLayout with no Part, so that no level is skipped (T-3) | Owner answer, 2026-12-22: option A. The prop `level` on the Part and the Section |
| Q-9 | Closed. A page with wide tables had text of 672 px next to tables of the full width. No rule let a page change the measure | Owner answer, 2026-12-28: "full width". It is the default. A page that wants short lines sets `--ui-width-text: var(--ui-width-measure)` on the element around its content (L-2). This replaces the answer of 2026-12-27, where 672 px was the default |
| Q-10 | Closed. The PartNav shows a number for each part, and the title of the part did not show it | Owner answer, 2026-12-28: "main header must have numbers as well", and "no need to add small explanation to under the header". The prop `showNumber` turns it on. It is off by default, so no other page changes |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| head | anatomy | The top part of a Part: the Kicker, the title and the Lead, in a `header` element |
| divider | anatomy | The line above a Part that follows another Part |
