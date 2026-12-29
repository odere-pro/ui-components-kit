---
description: "The spec of the DocLayout: the frame of one document page, with a kicker, an H1 title and the text."
tags: [spec]
timestamp: 2026-12-21T18:47:55Z
---

# DocLayout

Bottom line: a DocLayout is the frame of one document page: a Frame with a kicker, an H1 title and the text of the document in its main slot.

## Purpose

- The DocLayout gives each document, guide and settings page the same layout, so the reader finds the title and the outline in the same place.
- A page of a long document puts each Part in the default slot of the DocLayout. A short page puts its text there ([Part](Part.md)).
- The DocLayout renders a [Frame](Frame.md). It passes the props `leftLabel` and `rightLabel` to it, and it passes the slots `top`, `left` and `right` to it. The slots `top` and `right` are optional.
- Each library has the same 4 slots. Astro: the named slots `top`, `left` and `right`, and the default slot.
- React: the props `top`, `left`, `right` and `children`. Svelte: the snippets `top`, `left`, `right` and `children`.
- The root of the DocLayout is the root of the Frame, so it takes the other attributes ([Attributes of the root](README.md#attributes-of-the-root)).
- The left `aside` of the Frame renders. Only a slot `top` with an empty left slot takes it away ([Frame](Frame.md) Q-21). The right `aside` renders only when the right slot has content ([Frame](Frame.md) Q-13).
- The default slot sits in an `article` element. The `article` holds, in order, the Kicker when `kicker` has a value, then the title, then the slot.
- The title is an `h1` of the role H1 (T-2, T-3). A document page has no Display title and no mesh (S-2, T-3).
- The page has one `h1`. In a DocLayout, the title of a Part is an `h2` of the role H2, and the title of a Section is an `h3` of the role H3 (Q-1, T-2, T-3).
- [Part](Part.md) Q-8 asks how the level of the heading reaches the Part and the Section.
- A paragraph, a list, a quote and a definition list in the `article` takes the full width of its content. A page can limit it to 672 px (L-2, Q-6).
- The title has no such limit. The limit is for body text only. Part Q-6 asks if a heading takes it ([Part](Part.md)).
- The title and each heading wrap a long word with `overflow-wrap: anywhere`. Then the page reflows at 320 CSS px with no horizontal scroll (WCAG 1.4.10).
- The DocLayout holds no fixed text. The title, the kicker and the 2 labels come from props.
- The DocLayout writes no `style` attribute and no inline event handler.
- Keyboard: the DocLayout is not a control. The Tab key follows the order of the Frame.
- Screen reader: it reads the landmarks of the Frame, then the heading of level 1 in the `article`.

## Anatomy

| Part | Definition |
|---|---|
| Frame | The columns, with the names of the landmarks |
| top bar | The named slot `top`, passed to the slot `top` of the Frame. Optional ([Frame](Frame.md) Q-21) |
| left slot | The named slot `left`, passed to the left slot of the Frame |
| article | The `article` element in the main slot of the Frame |
| Kicker | The short label above the title. Only when `kicker` has a value |
| title | The `h1` with the text of `title` |
| slot | The default slot: the text of the document |
| right slot | The named slot `right`, passed to the right slot of the Frame. Optional |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `title` | `string`, required | None | The text of the `h1` |
| `kicker` | `string` | No value | The text of the Kicker above the title. With no value, no Kicker renders |
| `leftLabel` | `string`, required | None | The name of the left slot. The DocLayout passes it to the Frame |
| `rightLabel` | `string` | No value | The name of the right slot. The DocLayout passes it to the Frame. A right slot with content needs it |
| `skipLabel` | `string` | No value | The text of the skip link. The DocLayout passes it to the Frame. Owner answer to Frame Q-4: option A |
| `sideControls` | `boolean` | `false` | The user can resize and collapse each side slot. The DocLayout passes it to the Frame ([Frame](Frame.md), "Side controls") |
| `rightWideOnly` | `boolean` | `false` | The right slot shows only on a wide screen. The DocLayout passes it to the Frame (Q-7) |

- The prop names are the names of the core contract.
- Core refuses an empty `title` and an empty `leftLabel` (`docLayoutProblems`).
- The import source has no prop for the skip link of Q-4 in the [Frame](Frame.md). If the owner chooses option A there, the DocLayout passes `skipLabel` to the Frame.

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The DocLayout is not a control, so it has no `hover`, `focus-visible` or `disabled` state | No change (L-4, M-3) |
| mobile screen | The screen is 390 px wide | S-5: the navigation is a top bar of 55 px. The title takes the size of Q-2. A text takes the width of the main slot (L-2) |
| dark mode and light mode | The mode of the page changes | The title and the text take the colour of each mode (C-1, C-2, S-4) |

## Tokens

The style reads only `--ui-*` variables. The tokens of the columns are in [Frame](Frame.md). The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `width.text` | `--ui-width-text` | 100%. A page can set `var(--ui-width-measure)`, 672 px (Q-6) | L-2, T-2 | The largest width of a paragraph, a list, a quote and a definition list |
| `type.h1.*` | `--ui-type-h1-*` | 68 px, line height 78 px, weight 500, letter spacing -0.02em | T-2: H1, T-3 | The title |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2: text | The title and the text |
| `space.3` | `--ui-space-3` | 8 px | L-1: a label above its heading | The gap from the Kicker to the title. Kicker Q-2 says if the Kicker or the DocLayout sets it |
| `space.5` | `--ui-space-5` | 21 px | L-1: a heading above its text | The gap from the title to the first text. When the first text is a Lead, Lead Q-1 says which element sets it |
| `space.6` | `--ui-space-6` | 34 px | S-1 | The space above the title. The Frame sets it (Q-3) |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The title and the text |
| `type.h2.*` | `--ui-type-h2-*` | 42 px, line height 48 px | T-2: H2, S-5 | The size of the title on the top bar step of the Frame. Q-2 option B |

- The title uses greyscale smoothing (T-2).
- The DocLayout never uses `color.seal` (C-3). It has no motion token and no transition.

### Values of the answers

The owner took the recommended option of each question on 2026-12-22. This table gives the value that each answer sets.

| Question | Value |
|---|---|
| Q-2 | Option B: the title takes the H2 size, 42 px, on the top bar step of the Frame (Frame Q-2: a Frame narrower than 880 px) |
| Q-3 | Option B: the padding of the main slot of the Frame, 34 px. The DocLayout adds no space above the title. On the top bar step the main slot has 21 px (Frame Q-11) |
| Part Q-8 | Option A: the page sets `level` 2 on each Part and `level` 3 on each Section in the slot |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `article` and `h1` elements. The page has one `h1`. A Part title is an `h2` and a Section title is an `h3` (Q-1), so the headings go down from the `h1` with no gap (T-3, WCAG 1.3.1). Part Q-8 asks how the level reaches them. The landmarks come from the [Frame](Frame.md). No ARIA role. A line of text takes the width of its content (L-2). The title and each heading wrap a long word (`overflow-wrap: anywhere`), so the page reflows at 320 CSS px (WCAG 1.4.10) |
| DS-2 | `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, on `color.surface` 16.29:1 light and 15.12:1 dark (C-5). The title is large text, so it passes 3:1 as well. The DocLayout adds no other text colour |
| DS-3 | The style reads only the variables of the section "Tokens" and those of the Frame. It holds no raw colour, size or font value. The size on the top bar step reads `type.h2.*` (Q-2 option B) |
| DS-4 | The spec uses the terms DocLayout, Frame, Part, Section, Kicker, Lead, slot, screen, `leftLabel`, `rightLabel`, `sideControls`, `rightWideOnly`, `kicker`, `title` and fixture |
| DS-5 | Not a control. The DocLayout has no focus ring |
| DS-6 | Not a control. The DocLayout has no target size |
| DS-7 | The DocLayout has no transition and no animation (M-3, M-5) |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `title: "A guide"`, `kicker: "Guides"`, `leftLabel: "Guides"`, `rightLabel: "On this page"`, 3 paragraphs in the slot, a short list in each side slot | The Kicker, the title and the 3 slots |
| `noKicker` | `title: "A guide"`, `leftLabel: "Guides"`, `rightLabel: "On this page"`, no `kicker`, slots as `default` | No Kicker. The title is the first part of the `article` |
| `long` | `title: "A guide with a long title that must wrap onto more than one line"`, `kicker: "The reference guides of the library"`, `leftLabel: "All the guides of the site"`, `rightLabel: "All the sections on this page"`, slots as `default` | A title and a Kicker that wrap |
| `leftOnly` | `title: "A guide"`, `kicker: "Guides"`, `leftLabel: "Guides"`, the left slot and the text as `default`, no right slot | A document with no outline. The text takes the rest of the width |
| `skipLink` | As `default`, with `skipLabel: "Skip to the content"` | The skip link of the Frame |
| `sideControls` | As `default`, with `sideControls: true` | The edge and the toggle of each side slot |
| `rightWideOnly` | As `default`, with `rightWideOnly: true` | In a frame of 1265 px, the right slot does not show. At 1266 px, it shows (Q-7) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `narrow` | As `default`, in a frame of 390 px | The mobile screen: the top bar of 55 px and the title of Q-2 (S-5) |
| `word` | As `default`, with `title: "Internationalisationconfigurationreference"`, in a frame of 320 px | The title wraps inside the long word. The page has no horizontal scroll (WCAG 1.4.10) |
| `withParts` | As `default`, with the Part fixture `inDocLayout` and 2 Sections of level 3 in the slot | The headings go down from the `h1` with no gap: `h1`, `h2`, `h3`, `h3` |
| `fullWidth` | As `withParts`, with a paragraph of 400 characters, in a frame of 1280 px | The text is as wide as the main slot (Q-6) |
| `shortLines` | As `fullWidth`, in an element that sets `--ui-width-text: var(--ui-width-measure)` | The text is 672 px wide or less (Q-6) |

- The tests check `fullWidth` and `shortLines` in each library.
- Show each fixture in the dark mode and the light mode.
- The fixture names `default`, `noKicker`, `long`, `leftOnly`, `skipLink`, `sideControls` and `rightWideOnly` are the names of the core contract. The cases `narrow`, `word`, `withParts`, `fullWidth` and `shortLines` are new.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. The title is an `h1`. A Part also has a title that the import source sets as an `h1`. One page then has more than one `h1` | Owner answer, 2026-12-22: option A. The page has one `h1`. In a DocLayout, a Part title is an `h2` of the role H2 (`type.h2.*`), and a Section title is an `h3` of the role H3 (`type.h3.*`) (T-2, T-3, WCAG 1.3.1). A Part alone keeps its `h1` (T-3). [Part](Part.md) Q-8 asks how the level reaches the Part and the Section |
| Q-2 | Closed. S-5 gives 42 px for the page title of an app screen. A document title of 68 px does not fit a phone well. No size lies between 42 and 68 (T-2) | Owner answer, 2026-12-22: option B. The title takes 42 px (H2) on the top bar step of the Frame (S-5) |
| Q-3 | Closed. No rule gives the space above an H1. L-1 gives 144 px "above the page title", but T-3 and S-1 give the page title to an app screen. L-1 gives 55 px for the page margin. The import source gives a margin of 55 px | Owner answer, 2026-12-22: option B. The padding of the main slot of the Frame. S-1 now gives 34 px |
| Q-4 | Closed. On the top bar step the title takes 42 px (Q-2), the size of a Part title of level 2. The 2 levels then differ by the tag alone | Owner answer, 2026-12-22: option A. Keep the 2 sizes. The other options were: B, the Part title takes H3 (26 px) on that step. C, the title keeps H1 on that step |
| Q-5 | Closed. No rule gives the gap from the title to the Kicker of the first Part. L-1 gives 21 px for a heading above its text | Owner answer, 2026-12-22: option A. 21 px (`space.5`). The other options were: B, 55 px (`space.7`). C, 89 px (`space.8`) |
| Q-6 | Closed. A page with wide tables had text of 672 px next to tables of the full width. No rule let a page change the measure | Owner answer, 2026-12-28: "full width". It is the default. A page that wants short lines sets `--ui-width-text: var(--ui-width-measure)` on the element around its content (L-2). This replaces the answer of 2026-12-27, where 672 px was the default |
| Q-7 | Closed. A DocLayout with a PartMenu in each Part had the outline 2 times on a small screen | Owner answer, 2026-12-28: "Accept all". The DocLayout passes `rightWideOnly` to the [Frame](Frame.md) (Q-28 of that spec) |
