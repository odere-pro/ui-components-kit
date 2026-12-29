---
description: "The spec of the Figure: a picture from a source address, or a drawing in the slot, with an optional muted caption under it."
tags: [spec, component]
timestamp: 2026-12-21T15:00:00Z
---

# Figure

Bottom line: a Figure shows one picture or one drawing in a native `figure` element, with an optional caption under it.

## Purpose

- A Figure shows a picture, a diagram or a chart in the text of a page, with the same border and caption each time.
- A document page uses it for a diagram or a picture. A page puts a BarChart or a BulletChart in a Figure to give the chart a caption.
- When `src` has a value, the Figure renders an `img` element with `src` and `alt`. It does not render the slot. Core refuses a `src` with no `alt` (Q-8).
- `alt` can be an empty string for a decorative picture (Q-5). Then a screen reader skips the picture and reads only the caption.
- When `src` has no value, the Figure renders the slot. The slot holds a drawing, for example an inline SVG or a chart.
- In the slot case, the drawing gives its own name, for example an SVG `title` or the title of a chart. `alt` is optional and the Figure does not write it (Q-4).
- The Figure has no outer gap. The parent layout sets the gap around it (L-3, Q-6).
- When `caption` has a value, the Figure renders a `figcaption` after the picture. When `caption` has no value, it renders no `figcaption`.
- The `figcaption` has an `id`. The `figure` has `aria-labelledby` with that id, so the caption is the name of the figure in each browser and screen reader.
- The id comes from one helper of the core package. The Astro, Svelte and React libraries call the same helper, so each library writes the id in the same way. The helper gives a different id to each Figure on a page. The Figure has no prop for the id.
- With no `figcaption`, the `figure` has no `aria-labelledby`.
- The Figure holds no fixed text. It adds no number such as "Figure 1". The author writes it in `caption`.
- A chart in the slot keeps its width to height ratio of 1.618 to 1 (L-2, K-9). The Figure must not change the ratio of a drawing.
- With `openLabel`, a quiet [Button](Button.md) under the drawing opens it in a window of the full screen (Q-9). The window is a native `dialog` with the behaviour of the [Dialog](Dialog.md). Its name is the caption. Escape, its close Button and a press next to it close it, and the focus goes back to the Button (WCAG 2.4.3).
- The drawing is in the page 1 time, also while the window is open. 2 copies would share the `id` of each part of the SVG. After the window closes, the drawing is at its old place.
- The Button has the attribute `hidden` until the behaviour binds. With no script, the drawing stays in the page. In print, no Button shows. If the window is open, it closes before the page prints, so the drawing prints at its place.
- With `wide`, the drawing keeps a width of 864 px or more, so its text stays large enough to read. In a narrower container, it scrolls to the side in its own box. The box has `role="group"`, `tabindex="0"` and the name of the caption, so a keyboard user can scroll it (WCAG 2.1.1). The page does not scroll to the side (Q-10).
- A drawing with links to parts of the page is hard to use for a person who cannot see it or press a small box. So the page puts a list or a Table under it, with 1 Link for each box.
- The Figure holds no logic. It writes no style attribute and no inline handler.
- Keyboard: the Figure is not a control. With no `openLabel` and no `wide`, it takes no focus, and Tab moves past it. A control inside the slot keeps its own keyboard use.
- Screen reader: it reads the role "figure", the alt text of the picture, then the caption. The `figcaption` gives the accessible name of the figure through `aria-labelledby`. With no caption, the figure has no name.

## Anatomy

| Part | Definition |
|---|---|
| `img` element | The picture from the prop `src`. Its alt text comes from the prop `alt`. Only when `src` has a value |
| slot | The place for a drawing, for example an inline SVG or a chart. Only when `src` has no value |
| open button | The Button under the caption, 8 px below it. Only with `openLabel` (Q-9) |
| window | A `dialog` over the page with the close Button and the drawing. Only with `openLabel` (Q-9) |
| scroll box | The box around the drawing. Only with `wide` (Q-10) |
| caption | The text under the picture, from the prop `caption`. A native `figcaption` element, in the muted colour (K-10). Its `id` comes from one helper of the core package. The `figure` points to it with `aria-labelledby` |
| border | The 1 px border in the line colour with corners of 13 px, around the `img` only. A drawing in the slot has no border (K-10, L-4, L-5, Q-3) |

- K-10 calls the border a "frame". This spec writes "border", because Frame is a layout term of the vocabulary.
- The Figure has a visible border and no fill (L-4: a fill or a visible border, not both).

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `alt` | `string` | No value | The alt text of the picture for a screen reader. Give it when `src` has a value: core refuses a `src` with no `alt` (Q-8). An empty string marks a decorative picture (Q-5). In the slot case it is optional and has no effect |
| `src` | `string` | No value | The address of the picture. With no value, the Figure renders the slot |
| `caption` | `string` | No value | The text under the picture. With no value, the Figure renders no `figcaption` |
| `openLabel` | `string` | No Button | The label of the Button that opens the drawing large, such as "Open large" (Q-9). It needs `caption` and `closeLabel` |
| `closeLabel` | `string` | No value | The label of the Button that closes the window (Q-9) |
| `wide` | `boolean` | `false` | The drawing keeps a readable width and scrolls in its own box (Q-10). It needs `caption` |

- Each prop keeps the name of the import source. `alt` and `src` are the native attribute names. `caption` is an approved term. No prop has a new name.
- The Figure has no `variant` and no `tone`. It has one look.
- The core contract makes `alt` optional in the slot case only (owner answer to Q-4, 2026-12-22). Core refuses a `src` with no `alt` (owner answer to Q-8, 2026-12-22).

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The Figure is not a control, so it has no `hover`, `focus-visible` or `disabled` state | No change (K-10) |
| dark mode and light mode | The mode of the page changes | The picture keeps its own tones in both modes (K-10, S-4). The Figure adds no filter, no dimming and no inversion. The border and the caption take the colour of each mode (C-1, C-2, L-4) |

- The principle "dim the images" of `principles/colour-and-contrast.md` conflicts with K-10 and S-4. The rules win, so the Figure does not dim a picture.
- K-10 also says that a picture looks made by people: natural light, grain and small faults. This is a rule for the author who picks the picture. The component does not check it.

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4: line, K-10 | The colour of the border. Decoration only |
| `border.width` | `--ui-border-width` | 1 px, inside the size | L-4, K-10 | The width of the border |
| `radius.large` | `--ui-radius-large` | 13 px, continuous corner: `corner-shape: squircle`, a round corner of the same radius in a browser without it | L-5: picture, K-10 | The corner of the picture. The picture is clipped to the corner |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2: muted, K-10 | The colour of the caption |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The font of the caption |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2: Small | The caption (Q-1) |
| `space.4` | `--ui-space-4` | 13 px | K-10, L-1, K-8 | The gap from the picture to the caption (Q-2). The space around the window, its padding, and the gap from its Button to the drawing (Q-9) |
| `space.3` | `--ui-space-3` | 8 px | L-1 | The gap from the caption to the open button (Q-9) |
| `space.9` | `--ui-space-9` | 144 px | L-1 | 6 times this step is 864 px, the least width of a wide drawing (Q-10) |
| `focus.width`, `focus.offset`, `color.focus` | `--ui-focus-width`, `--ui-focus-offset`, `--ui-color-focus` | 2 px, 2 px and the focus colour | L-4 | The focus ring of the scroll box (Q-10) |

- The caption uses greyscale smoothing (T-2).
- A long word in the caption wraps, so the page reflows at 320 CSS px with no horizontal scroll (WCAG 1.4.10).
- The Figure never uses `color.seal`. C-3 says that the library has no seal text.
- The Figure has no motion token. It has no transition.
- The Figure has no outer space token. The parent layout sets the gap (L-3, Q-6).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `figure` and `figcaption` elements and a native `img`. No ARIA role. The `img` gets the alt text of `alt`. The `figcaption` names the figure: the `figure` has `aria-labelledby` with the id of the `figcaption`, so the name is the same in each browser and screen reader. The id comes from one helper of the core package that the 3 libraries share. A drawing in the slot gives its own accessible name, a native first choice (Q-4). The Figure puts no ARIA on it. An empty `alt` marks a decorative picture, and a screen reader skips it (Q-5). A chart in the slot keeps 1.618 to 1 (L-2, K-9). Not focusable, no keyboard use |
| DS-2 | The caption: `color.muted` on `color.page` 6.09:1 light and 5.54:1 dark, on `color.surface` 5.62:1 light and 5.10:1 dark (C-5). The need is 4.5:1, because the caption is not large text in the Small role of Q-1. The border uses the line colour: 1.35:1 light and 1.42:1 dark. It is decoration only, so it has no contrast need (L-4, C-5) |
| DS-3 | The style reads only the variables of the section "Tokens". It holds no raw colour, size or font value |
| DS-4 | The spec uses the terms Figure, slot, caption, BarChart, BulletChart, `variant`, `tone` and fixture. It writes "border" for the frame of K-10, because Frame is a layout term |
| DS-5 | Not a control. The Figure has no focus ring. A control inside the slot shows its own focus ring. The scroll box of a wide drawing takes the focus, so it has the ring of L-4 |
| DS-6 | Not a control. The Figure has no target size. The open button and the close Button have the size of a [Button](Button.md) |
| DS-7 | The Figure has no transition and no animation (M-3, M-5). A drawing in the slot meets M-5 itself |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `src`: a grey SVG of 160 by 80 px as a data address, `alt: "The steps of one order"`, `caption: "Figure 1: the steps."` | A picture with its border and a caption |
| `noCaption` | `src`: the same grey SVG, `alt: "A drawing with no caption"` | No `figcaption` |
| `long` | `src`: the same grey SVG, `alt: "A drawing of the steps of one order from the cart to the door"`, `caption: "Figure 2: the steps of one order. The order goes through each step in turn, and each step writes its result before the next step starts."` | A long caption that wraps on more than one line |
| `wide` | `src`: the same grey SVG, `alt: "The steps of one order, from the cart to the door"`, `caption: "Figure 5: the steps in detail."`, `wide: true` | A picture of 864 px or more in its scroll box (Q-10) |
| `large` | `src`: the same grey SVG, `alt: "The steps of one order, from the cart to the door"`, `caption: "Figure 6: the steps of one order."`, `openLabel: "Open large"`, `closeLabel: "Close"` | A picture that moves to the window over the page. After Close, the page has the picture 1 time and the focus is on the Button (Q-9) |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `withSrc` | The same props as `default` | The `img` element: the test reads its `src` and its `alt` |
| `drawing` | `caption: "Figure 3: the 3 steps."`, slot: an inline SVG with its own title | The slot case with no `src` and no `alt`. The SVG title gives the name ([Q-4](#questions-to-the-owner)). The drawing has no border ([Q-3](#questions-to-the-owner)) |
| `decorative` | `src`: the same grey SVG, `alt: ""`, `caption: "Figure 4: a decorative picture."` | An empty `alt`. A screen reader skips the picture and reads the caption ([Q-5](#questions-to-the-owner)) |
| `openLarge` | As `drawing`, with `openLabel: "Open large"` and `closeLabel: "Close"` | The window over the page. Close and Escape put the drawing back, and the focus is on the Button. The page has each `id` 1 time (Q-9) |
| `wideDrawing` | As `drawing`, with `wide: true`, in a frame of 390 px | The drawing is 864 px wide and scrolls in its own box. The page does not scroll to the side (Q-10) |

- The fixture names are the names of the core contract.
- The import source calls the case `withSrc` by a word of the "Do not use" list. This spec renames it.
- The cases `drawing` and `decorative` are new. The import source and the core contract have no fixture for them.
- Show each fixture on the page and on the surface, in the dark mode and the light mode.
- In `default`, `long`, `withSrc`, `drawing` and `decorative`, a test reads `aria-labelledby` on the `figure` and finds the `figcaption` with that id. In `noCaption`, the `figure` has no `aria-labelledby`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. K-10 says that the caption is muted. No rule gives its type role | Owner answer, 2026-12-22: option A. The caption is Small of T-2 (`type.small.*`), 13 px, line height 21 px, in the muted colour of K-10 |
| Q-2 | Closed. No rule gives the gap from the picture to the caption | Owner answer, 2026-12-22: the gap from the picture to the caption is 13 px, `space.4` (K-10) |
| Q-3 | Closed. K-10 and L-5 give the border and the 13 px corner to a picture. No rule says if a drawing in the slot, for example a chart, gets them | Owner answer, 2026-12-22: option B. Only the `img` from `src` gets the border and the corner. A drawing in the slot has no border and square corners |
| Q-4 | Closed. In the slot case the import source does not write `alt`, but the prop stays required | Owner answer, 2026-12-22: option A. The drawing gives its own name, for example an SVG `title` or the title of a chart. `alt` is optional in the slot case (DS-1, native first) |
| Q-5 | Closed. The import source does not say if `alt` can be an empty string for a decorative picture | Owner answer, 2026-12-22: option A. `alt: ""` is allowed. A screen reader skips the picture and reads only the caption |
| Q-6 | Closed. The import source gives the Figure an outer gap above and under it. No rule gives it | Owner answer, 2026-12-22: option B. The Figure has no outer gap. The parent layout sets the gap (L-3) |
| Q-7 | Closed. No rule gives the width of the picture and the caption | Owner answer, 2026-12-22: option A. The picture and the caption fill the width of the container, and the picture keeps its ratio |
| Q-8 | Closed. `alt` is optional in the core contract, but a picture from `src` needs it. No answer says how core checks it | Owner answer, 2026-12-22: option A. Core checks the props. The build stops with an error that names the prop `alt` when `src` has a value and `alt` has none |
| Q-9 | Closed. Text of 12.5 px in a diagram was about 3 px high on a phone | Owner answer, 2026-12-28: "Accept all". The option `openLabel`: a window of the full screen less 13 px at each side, with a padding of 13 px. K-8 has the exception |
| Q-10 | Closed. Only a Table can scroll in its own box ([accessibility](../docs/design/principles/accessibility.md)). WCAG 1.4.10 also permits it for a diagram, because its meaning needs 2 dimensions | Owner answer, 2026-12-28: "Accept all". A drawing with `wide` scrolls in its own box and is 864 px wide or more. The [accessibility rules](../docs/design/principles/accessibility.md) have the exception |

- The core function `figureProblems` refuses a picture from `src` with no `alt`. The build fails with the problem. It is the one optional prop that does not work alone: with no `alt`, a screen reader cannot tell a decorative picture from a picture with no text.

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| open button | anatomy | The Button of a Figure that opens its drawing in a window of the full screen |
