---
description: "The spec of the Frame: the 3 columns of a page, the left slot, the main slot and the right slot."
tags: [spec]
timestamp: 2026-12-21T18:47:53Z
---

# Frame

Bottom line: a Frame sets the 3 columns of a page: the left slot, the main slot and the right slot. It loads the global theme.

## Purpose

- The Frame gives each page the same ground: a navigation in the left slot, the content in the main slot, and an outline in the right slot.
- A page uses it as the outer layout. A DocLayout is a Frame with a document in its main slot ([DocLayout](DocLayout.md)).
- The Frame renders a native `aside` for the left slot, a native `main` for the main slot and a native `aside` for the right slot, in that order.
- Each `aside` has the name from a prop: `leftLabel` and `rightLabel`. The Frame holds no fixed text.
- The Frame loads the global theme: the tokens, the type and the colours of the 2 modes. A page needs no other import for them.
- Each library loads the theme in the same way. The Frame has one side-effect CSS import of the theme of the `css` package. It imports the theme once.
- The left slot and the right slot stay in view while the main slot scrolls. Each has its own scroll when its content is taller than the screen.
- The `aside` of each side slot can scroll on its own, so it has `tabindex="0"`. Then a keyboard user can scroll it (WCAG 2.1.1). It keeps its name from its label prop.
- The Frame sets a scroll padding at the top. It is the height of the top bar: 55 px on the mobile screen (S-5, L-3).
- Then a control with the focus or the target of a link to an `id` is not under the top bar (WCAG 2.4.11).
- Each scroll area of the Frame has the thin scrollbar of M-4. The section "Tokens" gives its values.
- A slot with no content renders no content. The column keeps its width, so the main slot does not move.
- In print, the import source hides the 2 slots. See Q-7.
- The Frame writes no `style` attribute and no inline event handler.
- Keyboard: the Frame is not a control. The Tab key goes through the left slot, the main slot and the right slot, in this order.
- Each side slot is a stop of the Tab key, before the controls in it. A control in a slot keeps its own keyboard use.
- Screen reader: it reads the 2 landmarks "complementary" with their names, and the landmark "main". Q-4 asks for a link that skips the left slot.
- The import source also binds a panel of the theme to the Frame. This spec leaves it out, because it is not a layout part.

## Anatomy

| Part | Definition |
|---|---|
| left slot | The `aside` on the left. It holds the navigation, for example a PartNav. Named slot `left` |
| main slot | The `main` element. It holds the content of the page. The default slot |
| right slot | The `aside` on the right. It holds an outline, for example a Toc. Named slot `right` |
| gutter | The space between the columns |

- No rule gives the type role and the text colour of the left slot and the right slot: see Q-8.
- The text of the slots is not a monospace (T-1). The import source sets them in a monospace, but T-1 gives the monospace to code only.
- A slot has a fill or a visible border, not both (L-4). Q-5 asks what separates the columns.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `leftLabel` | `string`, required | None | The name of the left `aside` for a screen reader |
| `rightLabel` | `string`, required | None | The name of the right `aside` for a screen reader |

- The prop names are the names of the core contract.
- The Frame has no `variant` and no `tone`. It has one look.

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The Frame is not a control, so it has no `hover` or `disabled` state | No change (L-4, M-3) |
| focus-visible | A side slot has the keyboard focus | The focus ring: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2) |
| wide screen | The screen has room for 3 columns | The left slot, the main slot and the right slot show. Q-1 gives the widths (L-2, S-1) |
| mobile screen | The screen is 390 px wide | S-5: the left slot becomes a top bar of 55 px, and the main slot follows under it. The scroll padding at the top is 55 px. The right slot leaves its column: Q-2 gives the width where it goes |
| dark mode and light mode | The mode of the page changes | The grounds and the text take the colour of each mode (C-1, C-2, S-4). The side colour exists in dark mode only: see Q-6 |

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.page` | `--ui-color-page` | Light `#F5F4F0`, dark `#171717` | C-1, C-2: page | The ground of the main slot. In light mode, also the ground of the side slots, only if Q-6 gives option A |
| `color.surface` | `--ui-color-surface` | Light `#ECEBE7`, dark `#1F1F1F` | C-1: surface, C-2: card | The ground of the side slots in light mode, only if Q-6 gives option B |
| `color.side` | `--ui-color-side` | Dark `#111111`. Light: no value, see Q-6 | C-2: side, S-1 | The ground of the left slot and the right slot |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted | The text of the left slot and the right slot, only if Q-8 gives option A |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2: text | The text of the main slot |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | M-4, L-4: line | The thumb of the scrollbar |
| `color.subtle` in light mode, `color.muted` in dark mode | `--ui-color-subtle`, `--ui-color-muted` | Light `#868583`, dark `#8F8F8F` | M-4 | The thumb of the scrollbar under the pointer |
| No path | None | `scrollbar-width: thin` | M-4 | The thin scrollbar of each scroll area |
| No path | None | A clear track | M-4 | The track of the scrollbar |
| No path | None | `scrollbar-gutter: stable` | M-4 | The space for the scrollbar stays reserved |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4: focus, K-2 | The focus ring of a side slot |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |
| `space.7` | `--ui-space-7` | 55 px | L-1: page margin, L-2 | The page margin of the main slot |
| `space.5` | `--ui-space-5` | 21 px | L-1: column gutter, L-2 | The gutter between the columns |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The height of the top bar on the mobile screen, and the scroll padding at the top |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2: Small | The text of the left slot and the right slot, only if Q-8 gives option A |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the slots |
| No path: Q-1 | None | No rule | L-2, S-1 | The width of each column: 13 columns, and 3 and 10 for an app screen (Q-1) |
| No path: Q-3 | None | No rule | L-1, L-3 | The padding and the gap inside the left slot and the right slot (Q-3) |

- The text of the slots uses greyscale smoothing (T-2).
- M-4 calls the thumb colour under the pointer "the subtle ink". Its dark value `#8F8F8F` is the muted value of C-2, so the dark row reads `color.muted`.
- The Frame never uses `color.seal` (C-3). It has no motion token and no transition.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `aside` and `main` elements. Each `aside` has a name from its label prop and `tabindex="0"`, so the keyboard can scroll it (WCAG 2.1.1). No ARIA role. One `main` for each page. The reading order is the order of the focus: left slot, main slot, right slot. The scroll padding at the top keeps a control with the focus out from under the top bar (WCAG 2.4.11). The page reflows at 320 CSS px with no horizontal scroll (WCAG 1.4.10). A link that skips the left slot: Q-4 |
| DS-2 | `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, on `color.surface` 16.29:1 light and 15.12:1 dark. `color.muted` on `color.page` 6.09:1 light and 5.54:1 dark, on `color.surface` 5.62:1 light and 5.10:1 dark. `color.text` on `color.side` in dark mode is 17.32:1 (C-5). `color.muted` on `color.side` has no row in C-5, so the test must compute it: it needs 4.5:1. `color.focus` on `color.side` has no row in C-5, so the test must compute it: it needs 3:1. Q-6 gives the light side ground, which the test must also compute. Q-8 gives the text colour of the side slots |
| DS-3 | The style reads only the variables of the section "Tokens". It holds no raw colour, size or font value. The widths and the padding wait for their paths: Q-1 and Q-3. The keywords of M-4 have no path |
| DS-4 | The spec uses the terms Frame, DocLayout, PartNav, Toc, Link, VisuallyHidden, slot, screen, `leftLabel`, `rightLabel`, `variant`, `tone`, hover, focus-visible, focus ring and fixture. "Proposed terms" lists `gutter` |
| DS-5 | The Frame is not a control. Each side slot takes the focus for its scroll, so it shows the focus ring on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). A control in a slot shows its own ring |
| DS-6 | Not a control. The Frame has no target size. A control in a slot keeps its own size. The top bar is 55 px high on the mobile screen (S-5) |
| DS-7 | The Frame has no transition and no animation (M-3, M-5). The change from 3 columns to the top bar is not animated. The thumb of the scrollbar changes colour at once, because M-3 gives no motion for it |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `leftLabel: "Site"`, `rightLabel: "On this page"`. The left slot holds a list with the 5 rows "Start", "Guides", "Components", "Layouts" and "Tokens". The right slot holds a list with the 5 rows "Overview", "Set up", "Use", "Props" and "Fixtures". The main slot holds the 3 paragraphs "The first paragraph of the page.", "The second paragraph of the page." and "The third paragraph of the page." | The 3 columns |
| `long` | `leftLabel: "All the pages of the full site"`, `rightLabel: "All the sections on this page"`, the slots as `default` | Long names of the landmarks. A screen reader reads them in full |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `empty` | `leftLabel` and `rightLabel` as `default`, no content in the left slot and the right slot | The columns keep their width and the main slot does not move |
| `narrow` | As `default`, in a frame of 390 px | The mobile screen: the top bar of 55 px and the main slot under it (S-5) |

- Show each fixture in the dark mode and the light mode.
- The fixture names `default` and `long` are the names of the core contract. The cases `empty` and `narrow` are new.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | L-2 gives 3 columns for the navigation and 10 for the content, and 5 and 8 for a side text and its content. No rule gives 3 slots | A: left 3 columns, main 7, right 3 (the sum is 13, L-2). B: left 3 and main 10, as S-1. The right slot sits inside the 10 columns, with the main slot at 8 and the right slot at 2 |
| Q-2 | S-5 gives the rule for 390 px only. No rule gives the width where the right slot goes, or where the left slot becomes a top bar. The content of a slot that goes away moves into the flow of the page. It is not removed (WCAG 1.4.10, see Toc Q-3) | A: the right slot goes at the width where the 3 columns no longer fit with a main slot of 672 px (L-2). B: the right slot goes with the left slot at the same width, at the same step as the top bar |
| Q-3 | No rule gives the padding and the gap inside the left slot and the right slot | A: padding of a card, 21 px (`space.5`), gap 13 px (`space.4`, L-3). B: padding of the page margin, 55 px (`space.7`), gap 34 px (`space.6`, one step in, L-3) |
| Q-4 | A keyboard user passes the left slot on each page before the main slot (WCAG 2.4.1) | A: the Frame gets a prop `skipLabel` and renders a Link to the main slot. The own style of the Link keeps it out of view until it has the focus. The Link is not in a VisuallyHidden, because a VisuallyHidden never holds content that takes the focus. B: the page adds the link, and the Frame adds none. Option B needs a test that fails when the page has no skip link |
| Q-5 | L-4 says a part has a fill or a visible border, not both. No rule says what separates the left slot from the main slot | A: the fill alone: the side ground against the main ground. B: a divider of 1 px in `color.line` (L-4), and no fill difference |
| Q-6 | C-1 has no side colour in light mode. The main slot uses `color.page` (C-1, C-2), so this question is about the side column only | Light side: A `color.page`. B `color.surface` |
| Q-7 | The import source hides the left slot and the right slot in print. No rule of `docs/design/` gives print | A: hide both slots in print, as the import source, and remove the padding of the main slot. B: print the slots too, in the muted text, with no sticky place. Then a print rule comes first |
| Q-8 | No rule gives the type role and the text colour of the left slot and the right slot. T-2 gives the Small role no use | A: the Small role (T-2) in `color.muted`. B: the content of each slot sets its own type |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| gutter | size | The space between 2 columns of the grid |
