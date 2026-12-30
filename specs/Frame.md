---
description: "The spec of the Frame: the columns of a page, the left slot, the main slot, the optional right slot and the optional top bar."
tags: [spec]
timestamp: 2026-12-21T18:47:53Z
---

# Frame

Bottom line: a Frame sets the columns of a page: the left slot, the main slot and an optional right slot. No gutter is between them. An optional top bar is over the columns. A panel, a status bar and a navigation for a phone can stay at the bottom. The user can resize and collapse the side slots, if the page sets `sideControls`. It loads the global theme.

## Purpose

- The Frame gives each page the same ground: a navigation in the left slot and the content in the main slot. A page with an outline puts it in the right slot.
- A page uses it as the outer layout. A DocLayout is a Frame with a document in its main slot ([DocLayout](DocLayout.md)).
- The Frame renders a native `aside` for the left slot, a native `main` for the main slot and a native `aside` for the right slot, in that order. With no content in the right slot, no right `aside` renders (Q-13). With a top bar and no content in the left slot, no left `aside` renders (Q-21).
- Each `aside` has the name from a prop: `leftLabel` and `rightLabel`. The Frame holds no fixed text.
- The Frame loads the global theme: the tokens, the type and the colours of the 2 modes. A page needs no other import for them.
- Each library loads the theme in the same way. The Frame has one side-effect CSS import of the theme of the `css` package. It imports the theme once.
- The left slot and the right slot stay in view while the main slot scrolls. Each has its own scroll when its content is taller than the screen.
- The side ground goes over the full height of the page, also below a side slot that stays in view (S-1).
- The `aside` of each side slot can scroll on its own, so it has `tabindex="0"`. Then a keyboard user can scroll it (WCAG 2.1.1). It keeps its name from its label prop.
- On the top bar step, the main slot, the right slot and each element in them have a scroll margin at the top. It is the height of the top bar: 55 px (S-5, L-3).
- Then a control with the focus or the target of a link to an `id` is not under the top bar (WCAG 2.4.11).
- Each scroll area of the Frame has the thin scrollbar of M-4. The base layer of the theme gives each scroll area its thumb colours. The Frame sets only the width and the reserved space.
- The reserved space of the scrollbar is a part of the padding at the end side. So the content of a side slot has the same width with a scrollbar and with none (Q-14).
- The main slot has a named slot `header` above its padded content (PageTitle Q-4). It holds the [PageTitle](PageTitle.md) of an app screen or of a landing area. The content paints above this slot, so a tall mesh does not cover it (PageTitle Q-10). The Frame gives it no padding, so its mesh reaches the edges of the main slot (S-1, S-2).
- With content in the slot `header`, the content of the default slot is in a content box with the padding of the main slot. With none, the main slot itself has the padding and no content box renders.
- On the top bar step, the top bar cuts and scrolls what is taller than 55 px. A top bar that holds a button with `aria-expanded` does not cut: its list opens under the bar, over the main slot (AppNav Q-9). `aria-expanded` is on the button in the 2 states, so the bar does not change when the list opens.
- On the top bar step, the top bar is glass: the content of the page shows through it, with a blur (S-3, Q-27). It is a style of the Frame, with no prop. The glass covers the slot `top` too: on this step, a slot `top` has the same glass as the bar of the left slot. On a wider step, the slot `top` is solid. Each text and icon in it has `color.text`. A current link has weight 500, because the muted colour no longer marks the other links.
- With no script, the top bar of an AppNav is in the flow of the page and as high as its list. Then it does not stay at the top (AppNav Q-6).
- The slot `bottom` holds a panel under the content, such as a log. It stays at the bottom of the screen, over the main column only, and it scrolls by itself. The page closes it with `bottomClosed`.
- The slot `status` holds a [StatusBar](StatusBar.md). It stays at the bottom of a wide screen, over the full width. On a phone it is at the end of the page.
- The slot `phoneNav` holds an [AppNav](AppNav.md) for a phone. It shows only on the top bar step, and it stays at the bottom of the screen.
- The main slot, the right slot and each element in them have a scroll margin at the end as high as these bars. So a bar never covers the control with the focus (WCAG 2.4.11).
- On a screen lower than 480 px, these 3 bars are in the flow of the page, at its end. If not, they leave too little space for the content (WCAG 1.4.10).
- A page has 1 Frame, because the Frame renders `main` with `id="main"`.
- The slot `top` holds the top bar of a wide window (S-1, Q-21): the side column laid flat. It is optional. An [AppNav](AppNav.md) in it shows the name of the app, the links in 1 line and the tools of the app.
- The top bar is a native `header` before the left slot, over the full width. It is the banner of the page, so it has no name of its own. It is not a tab stop, because it does not scroll.
- The top bar stays at the top while the page scrolls. The side slots start under it, and stay in view in the height that is left. The main slot, the right slot and each element in them have the scroll margin of 55 px on each step, so the bar never covers the target of a link or a control with the focus (WCAG 2.4.11).
- With content in the slot `top` and none in the left slot, no left `aside`, no left ground and no left control render. The main slot starts at the edge. This is an app with a few pages and no side column. `leftLabel` then has no effect.
- On the top bar step, the slot `top` is the top bar of S-5. A left slot with content is then a second bar of 55 px under it. It scrolls away with the page, so the 2 bars do not take 110 px of a phone.
- In print, the import source hides the 2 slots. See Q-7. The slot `top` hides too.
- The Frame writes no `style` attribute and no inline event handler. With `sideControls`, the behaviour `side-columns` sets 2 variables on the `html` element from a script (`style.setProperty`). A strict Content Security Policy with Trusted Types allows this.
- Keyboard: with no `sideControls`, the Frame is not a control. The Tab key goes through the skip link, the slot `top`, the left slot, the main slot, the bottom panel, the right slot, the status bar and the phone navigation, in this order.
- Each side slot is a stop of the Tab key, before the controls in it. A control in a slot keeps its own keyboard use.
- Screen reader: it reads the landmark "banner" for a top bar, the 2 landmarks "complementary" with their names, and the landmark "main". With `skipLabel`, a link that skips the top bar and the left slot comes first (Q-4).
- The import source also binds a panel of the theme to the Frame. This spec leaves it out, because it is not a layout part.

## Anatomy

| Part | Definition |
|---|---|
| top bar | The `header` over the full width, above the columns. It holds an AppNav. Named slot `top`. Optional. `data-slot="top"` |
| left slot | The `aside` on the left. It holds the navigation, for example a PartNav. Named slot `left` |
| main slot | The `main` element. It holds the content of the page. The default slot |
| header | The part of the main slot above its padded content. It holds a PageTitle. Named slot `header`. Optional |
| content box | The box with the padding of the main slot, under the header. `data-slot="content"`. It renders only with a header |
| side ground | The side colour behind each side slot, over the full height of the page |
| edge | The strip next to a side slot that changes its width: a `div` with `role="separator"`. `data-part="left-handle"` and `data-part="right-handle"`. Only with `sideControls` |
| toggle | The Button that collapses a side slot, in a box with `data-part="left-toggle"` or `data-part="right-toggle"`. Only with `sideControls` |
| bottom panel | A `section` with a name, under the main slot. Named slot `bottom`. Optional. `data-slot="bottom"` |
| status bar | A `div` at the bottom, over the full width. Named slot `status`. Optional. `data-slot="status"` |
| phone navigation | A `div` at the bottom of the screen of a phone. Named slot `phoneNav`. Optional. `data-slot="phone-nav"` |
| rail | A collapsed left slot that still shows its icons. Only with `leftRail` |
| right slot | The `aside` on the right. It holds an outline, for example a Toc. Named slot `right`. Optional |

- Astro has the named slots `top`, `left`, `header`, `right`, `bottom`, `status` and `phoneNav`. Svelte has a snippet for each one and React has a `ReactNode` prop for each one, with the same names.
- The content of each slot sets its own type role (Q-8). [Q-10](#questions-to-the-owner) asks who sets its text colour.
- The text of the slots is not a monospace (T-1). The import source sets them in a monospace, but T-1 gives the monospace to code only.
- A slot has a fill or a visible border, not both (L-4). The open right slot over the content and the 3 bars at the bottom have a line too (Q-30, Q-31). Q-5 asks what separates the columns.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `leftLabel` | `string`, required | None | The name of the left `aside` for a screen reader. With a slot `top` and no content in the left slot, it has no effect |
| `rightLabel` | `string` | No value | The name of the right `aside` for a screen reader. A right slot with content needs it. With no content in the right slot, it has no effect |
| `skipLabel` | `string` | No value | The text of the skip link to the main slot. With no value, no skip link renders. Owner answer to Q-4: option A |
| `sideControls` | `boolean` | `false` | The user can resize and collapse each side slot. Off by default, because it saves the choice in the browser and needs a script in the `head` (see "Side controls") |
| `rightWideOnly` | `boolean` | `false` | The right slot shows only with 1266 px or more. Under that width, it has `display: none` (Q-28) |
| `leftRail` | `boolean` | `false` | A collapsed left slot stays as a rail of 60 px with the icons of its AppNav (Q-29). It needs `sideControls` |
| `rightOverlay` | `boolean` | `false` | Under 1266 px, the right slot opens over the content with its toggle, and not under the content (Q-30). It needs `sideControls` |
| `bottomLabel` | `string` | No value | The name of the bottom panel for a screen reader. A slot `bottom` with content needs it |
| `bottomClosed` | `boolean` | `false` | The bottom panel does not show. The page owns this state |

- The prop names are the names of the core contract.
- Core refuses an empty `leftLabel` (`frameProblems`). A right slot with content and no `rightLabel` is an `aside` with no name. The name of the left slot tells the 2 apart. Give `rightLabel`, so that a screen reader says what the slot holds. With `sideControls`, core refuses it, because the controls have no name.
- Core refuses `leftRail` or `rightOverlay` with no `sideControls`, `rightOverlay` with `rightWideOnly`, and a slot `bottom` with no `bottomLabel`.

| Event | Payload | When |
|---|---|---|
| `changeSide` | `{ side, open }` | A side opens or closes. `side` is `left` or `right` |

- The event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). In Svelte the listener is `onchangeSide`, and in React `onChangeSide`.
- The Frame has no `variant` and no `tone`. It has one look.

## Side controls

With `sideControls`, each side slot has an edge and a toggle (S-6). Their names come from `leftLabel` and `rightLabel`, so the Frame needs no other text.

| Part | Rule |
|---|---|
| Edge, for a screen reader | `role="separator"`, `tabindex="0"`, `aria-orientation="vertical"`, `aria-controls` with the `id` of the slot, the name of the slot, and `aria-valuemin` 0, `aria-valuenow` and `aria-valuemax` 100 (S-6, DS-1) |
| Value | 0 is the least width, 178 px. 100 is the largest width, 377 px. The left slot starts at 50 and the right slot at 65 (S-6, Q-24) |
| Keys on the edge | The left and the right arrow move the edge by 5 in the direction of the key, also from right to left. Home gives 0 and End gives 100. A key with Alt, Control or Command keeps its use in the browser (S-6, DS-1) |
| Pointer on the edge | A drag moves the edge. A press with no drag goes to the next of 0, 50 and 100, and after 100 to 0 (WCAG 2.5.7). A move of 3 px or less is a press. A cancelled drag gives the first width back (S-6). A press or a drag shows no focus ring, and also no ring of the browser: see "Focus ring of an edge" |
| Focus ring of an edge | The ring shows only after a key. The behaviour moves the focus to the edge on a press, and a browser can then match `:focus-visible`. So the behaviour writes `data-pointer` on the edge on a press, and removes it on the next key and when the focus leaves. The style hides each outline of an edge with `data-pointer` (Q-25) |
| Toggle | The Button with an icon alone. Its name is the name of the slot. `aria-expanded` tells if the slot shows, and `aria-controls` has the `id` of the slot (S-6, DS-1). While the slot shows, the toggle has the ink fill. While the slot is collapsed, it has the quiet fill (K-1, Q-23) |
| Toggle, first paint | The page restores a collapsed slot before the first paint, and the server markup has `aria-expanded="true"`. So the style also reads `data-left-collapsed` and `data-right-collapsed` of the `html` element. The toggle of a collapsed slot never shows the ink fill, also before the script binds (Q-23) |
| Collapsed slot | It has `display: none`, so the Tab key and a screen reader do not reach it. The main slot takes its width. The toggle stays at the same place and keeps the focus. While the right slot is under the main slot (not with `rightOverlay`), it has 55 px (`space.7`) at its start, clear of the left toggle (S-6). The toggle is on a layer above each part of the main slot, also above a bar that stays at the top (Q-26) |
| With the slot `top` | The toggles are 8 px under the top bar, and an edge is as high as the screen less the bar. With no left slot, only the right slot has controls (S-1, S-6) |
| Order of the Tab key | Skip link, slot `top`, left toggle, left slot, left edge, main slot, right edge, bottom panel, right toggle, right slot, status bar, phone navigation (S-6, DS-1) |
| No controls | On the top bar step, in print and with no script. The right slot has no controls below 1266 px. A collapsed slot then shows again (S-5, S-6). With `rightOverlay`, the right toggle shows at each width, and only the edge goes away |
| 2 Frames | A page has 1 Frame. If a tool shows 2, they have the same widths and the same state (S-6) |

The behaviour keeps the choice in the local storage. A browser that refuses the storage keeps it until the page closes. When the browser gives a page back from its cache, such as after the Back button, the page reads the choice again. A second open tab keeps its own columns until its next load, because its window can have another width.

| Key | Value |
|---|---|
| `odere-pro-left-width`, `odere-pro-right-width` | `0` to `100` |
| `odere-pro-left-collapsed`, `odere-pro-right-collapsed` | `true` or `false` |

### A page opens and closes a side

The page can give a key to each side, such as Control and B. `core` has 2 functions in `sideColumns` for this. The page owns the keys.

| Function | What it does |
|---|---|
| `setSideOpen(scope, side, open)` | Opens or closes the side of the Frame in `scope`, such as `document`. It does what the toggle does: it saves the choice and sends `changeSide`. It gives `false` and does nothing when the side has no toggle at this width |
| `isSideOpen(scope, side)` | Gives `true` or `false`. It gives `undefined` when the side has no toggle at this width |

- When the function closes the side that holds the focus, the focus goes to the toggle. A rail keeps the focus on a part that still shows. If the part hides, the focus goes to the toggle.
- When the function opens the right slot over the content, the focus goes into the slot. When the slot closes, the focus goes back.

### The rail of the left side (`leftRail`)

- A collapsed left slot is 60 px wide: 34 px for an icon and 13 px at each side. The toggle is over it, at its usual place. It has no edge.
- The rail shows an AppNav and a Button with an icon alone. Each other part of the slot hides. The AppNav shows its icons (AppNav Q-18).
- The rail is there from 880 px. On a phone, the left slot is the top bar as before.

### The right side over the content (`rightOverlay`)

- Under 1266 px, the right slot is closed at the start. Its toggle is at the top end of the content. On a phone, the toggle is at the end of the top bar.
- The slot opens at the end side, over the content, with the width of S-6. The content does not move. The slot is never wider than the screen.
- It has the side colour and a line of 1 px at its start edge. It has no shadow and no scrim, because the content stays in use.
- Escape, a press outside and a focus that leaves the slot close it. The Tab key goes from the toggle into the slot.
- Escape in a dialog or a popover closes only that layer.
- When the Frame becomes narrower than 1266 px and the focus is in the slot, the slot stays open over the content.
- A bar of the page at the top of the main slot leaves 55 px (`space.7`) free at its end, so the toggle covers no text of it.
- The browser does not save this open state. From 1266 px, the slot is a column again, with its saved state.
- With no script, the slot is under the content as in Q-2.

- A text that must always show, such as a notice, goes in the main slot. The user can collapse a side slot, and then its text does not show.
- Set `rightWideOnly` only when the page gives the content of the right slot in another place too, such as a [PartMenu](PartMenu.md) in each Part. If not, a reader on a small screen loses that content (WCAG 1.4.10).
- A [PageFoot](PageFoot.md) at the end of the main slot has 89 px (`space.8`) above it (PageFoot Q-1).
- A bar of the page that stays at the top of the main slot leaves 55 px (`space.7`) free at its start, so the toggle of a collapsed left slot covers no text of it (Q-26). A page can show such a bar only while the left slot is collapsed: `html[data-left-collapsed]` tells it.
- A [SearchDialog](SearchDialog.md) does not open from a collapsed slot. That spec tells where it goes (Q-19 of that spec).
- One value that the browser refuses does not stop the other saved values.
- The page state is on the `html` element: the variables `--ui-side-now-left` and `--ui-side-now-right` from 0 to 1, and the attributes `data-left-collapsed` and `data-right-collapsed`.
- `sideColumns.prePaint` of `core` is a script as a text. In the `head` it sets the saved state before the first paint. Without it, the columns change once when the script of the Frame starts.
- With a policy that refuses inline scripts, serve that text as a file and load it with `<script src>` in the `head`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The Frame has no `disabled` state | No change (L-4) |
| hover on an edge | The pointer is on an edge | The grip changes from the muted colour to the text colour in 150 ms (S-6, M-3) |
| collapsed | The user collapsed a side slot | The slot, its ground and its edge do not show. The main slot takes the width (S-6) |
| open | A side slot shows, with `sideControls` | Its toggle has the ink fill of a Button that is open (K-1, S-6, Q-23) |
| focus-visible | A side slot, an edge, the main slot or the bottom panel has the keyboard focus | The focus ring: `color.focus`, 2 px wide. It sits inside the edge, from 2 px to 4 px in, because the slot touches the edge of the viewport (Q-9, L-4) |
| wide screen | The Frame has 880 px or more | The left slot has its own width, 277 px at the start, and the main slot takes the rest (S-6, Q-1, Q-24). With 1266 px or more, a right slot has 307 px at the start |
| mobile screen | The screen is 390 px wide | S-5: the left slot becomes a top bar of 55 px, and the main slot follows under it. The main slot, the right slot and each element in them have a scroll margin of 55 px at the top. A Link in the top bar has 5 px more space on each side, so the bar shows its full focus ring after it scrolls to the Link (K-2, L-4). A Link on 2 lines has this space on each line, so the ring does not cover its text. No empty space is between the top bar, the main slot and the right slot, also on a short page. The right slot leaves its column: Q-2 gives the width where it goes |
| rail | The left slot is collapsed, with `leftRail` | A column of 60 px with icons (S-6, Q-29) |
| over the content | The right slot is open under 1266 px, with `rightOverlay` | The side colour, a line at the start edge, no shadow (S-6, Q-30) |
| solid top bar | A part of the top bar has the keyboard focus or `aria-expanded="true"`. Or the user asks for less transparency, the browser forces its colours, or it has no `backdrop-filter` | The bar has `color.side` at its full strength and no blur (S-3, Q-27) |
| dark mode and light mode | The mode of the page changes | The grounds and the text take the colour of each mode (C-1, C-2, S-4). The side slots have the side ground `color.side` in each mode (Q-6) |

## Tokens

The style reads only `--ui-*` variables. The build writes each variable from its token path.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.page` | `--ui-color-page` | Light `#F5F4F0`, dark `#171717` | C-1, C-2: page | The ground of the main slot |
| `color.side` | `--ui-color-side` | Light `#ECEBE7`, the value of the surface. Dark `#111111` | C-1, C-2: side, S-1 | The ground of the left slot, the right slot and the slot `top` (Q-6) |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2: text | The text of the main slot |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | M-4, L-4: line | The thumb of the scrollbar at rest. The base layer of the theme sets it, not the Frame. It is decoration: the cut content also shows that the slot scrolls |
| `color.subtle` | `--ui-color-subtle` | Light `#868583`, dark `#6D6D6D` | M-4, owner answer OQ-17 | The thumb of the scrollbar under the pointer. The base layer of the theme sets it, not the Frame |
| No path | None | `scrollbar-width: thin` | M-4 | The thin scrollbar of each scroll area |
| No path | None | A clear track | M-4 | The track of the scrollbar |
| No path | None | `scrollbar-gutter: stable` | M-4 | The space for the scrollbar stays reserved |
| `color.focus` | `--ui-color-focus` | Light `#BD4D00`, dark `#D96629` | L-4: focus, K-2 | The focus ring of a side slot |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space from the edge to the focus ring |
| `side.now.left`, `side.now.right` | `--ui-side-now-left`, `--ui-side-now-right` | 0.5 and 0.65 at the start (Q-24) | S-6 | The same width with `sideControls`. A Frame with no controls never reads the choice of the user |
| `height.control`, `space.4`, `border.width` | `--ui-height-control`, `--ui-space-4`, `--ui-border-width` | 60 px and 35 px | S-6, L-3 | The width of a rail, and the height of the status bar with its line |
| No path | None | 5 ÷ 13 of the height of the screen | L-1 | The height of the bottom panel (Q-31) |
| `side.left`, `side.right` | `--ui-side-left`, `--ui-side-right` | 0.5 and 0.65 (Q-24) | S-6 | The width of each side slot: `space.9` + `space.6` + (`space.9` + `space.7`) × this number |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | S-6 | The grip of an edge at rest |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3 | The fade of the grip |
| `space.6` | `--ui-space-6` | 34 px | S-1 | The padding above and below a side slot, and above the main slot. On the top bar step, the padding below the main slot, and above and below the content box |
| `space.7` | `--ui-space-7` | 55 px | L-1: page margin, S-1 | The padding at the sides of the main slot and of the content box. The padding at the sides of the slot `top` on a wide screen |
| `space.8` | `--ui-space-8` | 89 px | S-1 | The padding below the main slot and below the content box |
| `space.5` | `--ui-space-5` | 21 px | L-1 | On the top bar step, the padding at the sides of each slot and of the content box, and above the main slot (Q-11) |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The height of the top bar on the mobile screen, and the scroll margin at the top of the main slot, the right slot and each element in them. The height of the slot `top` on each step (S-1) |
| `space.4` | `--ui-space-4` | 13 px | S-1, L-3: control P, card gap | The padding at the sides of a side slot, the gap inside it (Q-3), and the padding P of the skip link |
| `space.3` | `--ui-space-3` | 8 px | L-1 | The place of the skip link from the top left corner of the Frame |
| `space.3`, `color.side`, `color.line`, `border.width` | `--ui-space-3`, `--ui-color-side`, `--ui-color-line`, `--ui-border-width` | A blur of 8 px, the side colour at 60% and a line of 1 px | S-3 | The glass of the top bar. The 60% and the saturation of 160% are numbers in the style (Q-27) |
| `color.fill.quiet`, `color.fill.quiet-hover`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-hover`, `--ui-color-fill-quiet-pressed` | Ink at 7%, 11% and 15% | K-1, C-5 | The fill of a quiet Button and of a ModeSwitch in the glass bar, over `color.side`. On the glass alone, its text has 3.99:1 on white in dark mode |
| `type.h4.weight` | `--ui-type-h4-weight` | 500 | S-3, T-2 | The current Link in the glass bar |
| `space.9` | `--ui-space-9` | 144 px | L-1, S-6 | The distance that moves the skip link out of view until it has the focus. A part of the width of a side slot |
| `space.1` | `--ui-space-1` | 3 px | K-11, Link, S-6 | The space from the text of the skip link to its underline. The width of a grip, and with `space.5` the 24 px of an edge |
| `height.control` | `--ui-height-control` | 34 px | L-3, S-6 | The height of the skip link and of a grip |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corner of the skip link |
| `border.width` | `--ui-border-width` | 1 px | L-4, K-11 | The transparent border of the skip link, and its underline |
| `color.seal` | `--ui-color-seal` | Light `#BD4D00`, dark `#D96629` | K-11, C-3 | The underline of the skip link: a mark |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text of the slots |

- The text of the slots uses greyscale smoothing (T-2).
- M-4 calls the thumb colour under the pointer "the subtle ink". The owner answer OQ-17 of 2026-12-22 gives `color.subtle` in both modes, and asks for a fix of the dark value in M-4.
- The Frame uses `color.seal` only as the underline of the skip link, the mark of a link (K-11, C-3). Only the grip of an edge has a transition.
- The 2 widths of Q-2 (1266 px and 880 px) are numbers in the style. A container query cannot read a variable, so they stay numbers (Q-12).

### Values of the answers

The owner took the recommended option of each question on 2026-12-22. This table gives the value that each answer sets.

| Question | Value |
|---|---|
| Q-1 | The left slot starts at 277 px and the right slot at 307 px (Q-24). The main slot takes the rest. No gutter |
| Q-2 | Option A. The Frame is a size container. Under a Frame width of 1266 px, the right slot goes under the main slot and the main slot takes the rest of the width. Under 880 px, the left slot becomes the top bar of 55 px. At these 2 widths, the main slot has 681 px and 602 px with the start widths of Q-24. It had 820 px and 632 px before. A media query cannot read a token, so the 2 widths are numbers in the style |
| Q-3 | Padding 34 px (`space.6`) above and below, 55 px (`space.7`) above with `sideControls`, and 13 px (`space.4`) at the sides, gap 13 px (`space.4`) |
| Q-4 | Option A: the prop `skipLabel` and a native link to `#main`. The `main` has `id="main"` and `tabindex="-1"`, so the link moves the focus to it |
| Q-5 | Option A: the fill alone |
| Q-7 | Option A: print hides both side slots and the skip link, and removes the padding of the main slot |
| Q-9 | Option B: the focus ring of a side slot sits inside its edge, from 2 px to 4 px in |
| Q-10 | Option B: the Frame gives `color.text` to the side slots |
| Q-11 | On the top bar step, the main slot has a padding of 21 px (`space.5`), and 34 px (`space.6`) below. On a wide screen it has 34 px (`space.6`) above, 55 px (`space.7`) at the sides and 89 px (`space.8`) below |
| Header slot | The main slot has no padding of its own. On a wide screen, the content box has 0 above, 55 px (`space.7`) at the sides and 89 px (`space.8`) below: the PageTitle has 89 px below its lead. On the top bar step, it has 34 px (`space.6`) above and below and 21 px (`space.5`) at the sides |
| Q-12 | Option A: the 2 widths stay numbers in the style |
| Q-13 | The right slot and `rightLabel` are optional |
| Q-14 | The space of the scrollbar is a part of the padding at the end side |
| Top bar | The content of the left slot sets its own layout in the bar. A list of rows scrolls inside the 55 px bar, and its first row stays in view. PartNav Q-3 gives the layout of the PartNav there |
| Open list | A top bar with a control that has `aria-expanded` has `overflow: visible`. So the list shows under the bar, and the bar has a layer above the main slot. The bar does not scroll then, so its content fits in 55 px at 320 px, and the list scrolls by itself in the height of the screen less the bar |
| Ring over the header | The PageTitle is a stacking context, so its mesh would cover the outline of the main slot. With a header, the ring is a pseudo-element on top of the main slot, at the same place |
| Tab stop | Each side slot keeps `tabindex="0"` on each step, also when it does not scroll |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `aside` and `main` elements. Each `aside` has a name from its label prop and `tabindex="0"`, so the keyboard can scroll it (WCAG 2.1.1). With `sideControls`, a native `button` with `aria-expanded` and a `separator` with a value (WCAG 2.1.1, 2.5.7, 4.1.2). No other ARIA role. One `main` for each page. A native `header` holds the slot `top`. The reading order is the order of the focus: slot `top`, left slot, main slot, bottom panel, right slot, status bar, phone navigation. On the top bar step, the scroll margin at the top keeps a control with the focus out from under the top bar (WCAG 2.4.11). The page reflows at 320 CSS px with no horizontal scroll (WCAG 1.4.10). A link that skips the left slot: Q-4 |
| DS-2 | `color.text` on `color.page` 17.66:1 light and 16.44:1 dark, on `color.surface` 16.29:1 light and 15.12:1 dark. `color.muted` on `color.page` 6.09:1 light and 5.54:1 dark, on `color.surface` 5.62:1 light and 5.10:1 dark. The side slots have `color.side` (Q-6). `color.text` on `color.side` is 16.29:1 light and 17.32:1 dark (C-5). `color.muted` on `color.side` is 5.62:1 light and 5.84:1 dark (C-5). `color.focus` has the values of the seal (L-4), so the pair "seal on side" of C-5 gives it: 4.17:1 light and 5.29:1 dark. The pairs above are the pairs of text and muted text on each ground of the Frame. [Q-10](#questions-to-the-owner) asks who sets the text colour of a side slot |
| DS-3 | The style reads only the variables of the section "Tokens". It holds no raw colour or font value. The 2 widths of the container queries are numbers: Q-12 option A. The keywords of M-4 have no path |
| DS-4 | The spec uses the terms Frame, DocLayout, PartNav, Toc, Link, VisuallyHidden, slot, header, screen, `leftLabel`, `rightLabel`, `skipLabel`, `sideControls`, `rightWideOnly`, `variant`, `tone`, hover, focus-visible, focus ring and fixture |
| DS-5 | An edge shows the ring inside its strip, and a toggle shows the ring of a Button. Each side slot takes the focus for its scroll, so it shows the focus ring on `:focus-visible` only: `color.focus`, 2 px wide (L-4, K-2). The ring of a side slot sits inside its edge (Q-9, L-4). The main slot takes the focus from the skip link and shows the same ring. The bottom panel takes the focus for its scroll and shows the same ring too. The skip link shows the ring of L-4, 2 px outside. A control in a slot shows its own ring. |
| DS-6 | An edge is 24 px wide and as high as the screen. A toggle is a Button of 34 px (WCAG 2.5.8). A control in a slot keeps its own size. The top bar is 55 px high on the mobile screen (S-5) |
| DS-7 | Only the colour of a grip fades, in 150 ms, and not with reduced motion (M-3, M-5). A new width and a collapse are not animated. The change from columns to the top bar is not animated. The thumb of the scrollbar changes colour at once, because M-3 gives no motion for it |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `leftLabel: "Site"`, `rightLabel: "On this page"`. The left slot holds a list with the 5 rows "Start", "Guides", "Components", "Layouts" and "Tokens". The right slot holds a list with the 5 rows "Overview", "Set up", "Use", "Props" and "Fixtures". The main slot holds the 3 paragraphs "The first paragraph of the page.", "The second paragraph of the page." and "The third paragraph of the page." | The left slot, the main slot and the right slot |
| `long` | `leftLabel: "All the pages of the full site"`, `rightLabel: "All the sections on this page"`, the slots as `default` | Long names of the landmarks. A screen reader reads them in full |
| `leftOnly` | `leftLabel: "Site"`, the left slot and the main slot as `default`, no right slot | 1 side column and the content, as on an app screen (S-1) |
| `sideControls` | As `default`, with `sideControls: true` | The edge and the toggle of each side slot (S-6) |
| `rightWideOnly` | As `default`, with `rightWideOnly: true` | In a frame of 1265 px, the right slot does not show. At 1266 px, it shows (Q-28) |
| `skipLink` | As `default`, with `skipLabel: "Skip to the content"` | The skip link: out of view, and at the top left of the Frame while it has the focus (Q-4) |
| `leftRail` | As `sideControls`, with `leftRail: true` | The collapsed left slot as a rail (Q-29) |
| `rightOverlay` | As `sideControls`, with `rightOverlay: true` | Under 1266 px, the right slot over the content (Q-30) |
| `bottomLabel` | As `leftOnly`, with `bottomLabel: "Log"` and a slot `bottom` | The panel at the bottom of the screen (Q-31) |
| `bottomClosed` | As `bottomLabel`, with `bottomClosed: true` | The panel is closed, and the main slot takes its height |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `empty` | `leftLabel` and `rightLabel` as `default`, no content in the left slot and the right slot | The left column keeps its width. No right `aside` renders, and the main slot takes the rest |
| `scroll` | As `default`, with 60 rows in the left slot and 60 paragraphs in the main slot | The left slot scrolls and stays in view. The side ground goes over the full height of the page |
| `laptop` | As `default`, in a frame of 1000 px | The right slot under the main slot, and the main slot over the rest of the width (Q-2) |
| `wideOnlyMenu` | As `rightWideOnly`, with a PartMenu in the main slot, in a frame of 1265 px and of 1266 px | At 1265 px, the PartMenu shows and the right slot does not. At 1266 px, the right slot shows and the PartMenu does not (Q-28). The story `Compositions/Navigation/PartMenu/In a Frame` shows it |
| `narrow` | As `default`, in a frame of 390 px | The mobile screen: the top bar of 55 px and the main slot under it (S-5) |
| `header` | As `leftOnly`, with a PageTitle in the slot `header` | The mesh reaches the edges of the main slot, and the text of the content lines up with the title. The stories `Compositions/Content/PageTitle/In a Frame` show it |
| `top` | As `default`, with an AppNav in the slot `top` | The top bar over the 2 side slots, which start under it and stay in view (Q-21) |
| `topOnly` | As `leftOnly`, with an AppNav in the slot `top` and no left slot | An app with a top bar and no side column |
| `topControls` | As `sideControls`, with an AppNav in the slot `top` | The edges and the toggles under the bar |
| `topNarrow` | As `top`, in a frame of 390 px | The top bar of S-5, and the left slot as a second bar that scrolls away |
| `topBarList` | As `leftOnly`, in a frame of 390 px, with a button that has `aria-expanded` and its open list in the left slot | The top bar does not cut the list |
| `glassBar` | As `narrow`, with a PartNav in the bar. Under the bar: black, white, an ink button and a picture, in the 2 modes | A test reads the drawn pixels: each text in the bar has 4.5:1 or more. With the keyboard focus, with an open list and with `prefers-reduced-transparency`, the bar is solid (Q-27) |
| `edgePointer` | As `sideControls`. The test presses and drags an edge with a pointer, then presses an arrow key | No outline after the press and the drag. The focus ring after the key (Q-25) |
| `stickyBar` | As `sideControls`, with a collapsed left slot and a bar with a notice that stays at the top of the main slot | The toggle is above the bar, and it covers no text of the notice, also after a scroll (Q-26) |

- Show each fixture in the dark mode and the light mode.
- The stories `Layouts/Frame/Cases` show a short page and a long page, with and without a right slot. They check the place of each slot at 390, 800, 879, 880, 1000, 1265, 1266 and 1440 px. One of them checks that the top bar does not cover the target of the skip link, and one that the bar shows the full focus ring of each Link of a long PartNav.
- The stories `Layouts/Frame/Side controls` show the edges and the toggles, the 2 collapsed slots, and which controls show at 390, 879, 880, 1265 and 1266 px.
- The tests check the look of each toggle in each library. An open slot gives the ink fill, and a collapsed slot gives the quiet fill.
- A test loads the page with a stored collapsed slot and stops the script `side-columns`. The toggle has the quiet fill.
- A test reads the start widths: 277 px and 307 px in a Frame of 1440 px. A stored width of the user wins over them (Q-24).
- The fixture names `default`, `long`, `leftOnly`, `skipLink`, `sideControls`, `rightWideOnly`, `leftRail`, `rightOverlay`, `bottomLabel` and `bottomClosed` are the names of the core contract. The cases `empty`, `scroll`, `laptop`, `wideOnlyMenu`, `narrow`, `header`, `top`, `topOnly`, `topControls`, `topNarrow`, `topBarList`, `glassBar`, `edgePointer` and `stickyBar` are not in it.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. L-2 gives 3 columns for the navigation and 10 for the content, and 5 and 8 for a side text and its content. No rule gives 3 slots | Owner answer, 2026-12-22: the left slot has 3 of 13 parts and the main slot has 10, with no gutter (L-2, S-1). With a right slot, the parts are 3, 7 and 3. Owner answer, 2026-12-26: "sidebars can be shorter to give more space for main content". So S-6 gives the widths now |
| Q-2 | Closed. S-5 gives the rule for 390 px only. No rule gives the width where the right slot goes, or where the left slot becomes a top bar. The content of a slot that goes away moves into the flow of the page. It is not removed (WCAG 1.4.10, see Toc Q-3) | Owner answer, 2026-12-22: option A. The right slot goes under the main slot under a Frame width of 1266 px. The left slot becomes the top bar under 880 px |
| Q-3 | To confirm. No rule gives the padding and the gap inside the left slot and the right slot | Built as the design guide, to confirm: padding 34 px above and below and 13 px at the sides (S-1), gap 13 px (`space.4`) |
| Q-4 | Closed. A keyboard user passes the left slot on each page before the main slot (WCAG 2.4.1) | Owner answer, 2026-12-22: option A. The prop `skipLabel`, and the Frame renders the skip link |
| Q-5 | Closed. L-4 says a part has a fill or a visible border, not both. No rule says what separates the left slot from the main slot | Owner answer, 2026-12-22: option A. The fill alone |
| Q-6 | Closed. C-1 has no side colour in light mode. The main slot uses `color.page` (C-1, C-2), so this question is about the side column only | Owner answer, 2026-12-22: option B. The left slot and the right slot have the side ground `color.side` in each mode. Its light value is `#ECEBE7`, the value of the surface (C-1: side). Its dark value is `#111111` (C-2: side) |
| Q-7 | Closed. The import source hides the left slot and the right slot in print. C-8 gives the print colours: the side ground is the paper. No rule says if the slots print | Owner answer, 2026-12-22: option A. Print hides both side slots and the skip link, and removes the padding of the main slot |
| Q-8 | Closed. No rule gives the type role and the text colour of the left slot and the right slot | Owner answer, 2026-12-22: option B. The content of each slot sets its own type |
| Q-9 | Closed. The focus ring of a side slot is 2 px outside its edge (L-4). A slot at the edge of the viewport has no space for it, so the viewport can cut the ring (WCAG 2.4.7) | Owner answer, 2026-12-22: option B. The ring of a side slot sits inside its edge, from 2 px to 4 px in (L-4) |
| Q-10 | Closed. Q-8 lets the content of each side slot set its own type. No answer says if the content also sets its text colour | Owner answer, 2026-12-22: option B. The Frame gives `color.text` to the side slots |
| Q-11 | Closed. L-1 gives a page margin of 55 px. At 390 px, 55 px on each side leaves 280 px for the text. No rule gives the padding of the main slot on the mobile screen | Owner answer, 2026-12-22: option A. 21 px (`space.5`) on the top bar step. Q-15 asks about the padding below the content |
| Q-12 | Closed. DS-3 allows only variables in a style. A container query cannot read a variable, so the 2 widths of Q-2 are numbers | Owner answer, 2026-12-22: option A. The widths of a container query stay numbers in the style |
| Q-13 | To confirm. S-1 gives an app screen 1 side column. The Frame always rendered 2 | Built as the design guide, to confirm: the right slot and `rightLabel` are optional. A second side column is an option (S-1) |
| Q-14 | To confirm. M-4 reserves the space of the scrollbar. That space moved the content of a side slot by 10 px | Built as the design guide, to confirm: the reserved space stays, and it is a part of the padding at the end side |
| Q-15 | Open. No rule gives the padding below the content on the top bar step | Option A, built until the owner answers, as the design guide shows: 34 px (`space.6`). Option B: 21 px (`space.5`), as the other sides |
| Q-16 | Closed. The mesh of a PageTitle reaches the edges of the content, but the main slot has a padding (S-1, PageTitle Q-4) | Owner answer, 2026-12-22: "accept recommended". The Frame has a slot `header` above its padded content |
| Q-17 | Closed. The top bar cuts what is taller than 55 px, so a list that opens under it does not show (AppNav Q-9) | Owner answer, 2026-12-22: "accept recommended". A top bar with a control that has `aria-expanded` does not cut |
| Q-18 | To confirm. No rule gives the space between the PageTitle and the content | Built as the design guide, to confirm: no more space than the padding of the PageTitle on a wide screen (89 px), and 34 px more on the top bar step |
| Q-19 | Closed. Can the user change the side slots? | Owner answer, 2026-12-26: "side bars can change width and collapse". The prop `sideControls` turns it on (S-6) |
| Q-20 | To confirm. No rule gives the least and the largest width of a side slot, the step of a key and the 3 widths of a press | Built, to confirm: 178 px and 377 px, 5% of that range, and 0%, 50% and 100% |
| Q-21 | Closed. The library had a top bar only for a phone. An app with a few pages does not need a side column | Owner answer, 2026-12-27: option A, "Side column laid flat". The slot `top` of the Frame holds it, and the AppNav gives its content. A slot is smaller than a new component: an app moves its AppNav from the slot `left` to the slot `top` |
| Q-22 | To confirm. The answer does not say if the top bar of a wide window stays in view, and what a left slot does under it on a phone | Built, to confirm: the bar stays at the top, as the side column and the bar of a phone do. On a phone, the left slot is a second bar that scrolls away |
| Q-23 | Closed. A toggle had the same look with its slot open and collapsed | Owner answer, 2026-12-27: "all toggle buttons must have toggle state", with the option "Ink fill when on" (K-1). The side slots are open at the start, so the 2 toggles have the ink fill on the first visit |
| Q-24 | Closed. The start widths of 248 px and 198 px cut most items of a list on 1 line (Toc Q-6) | Owner answer, 2026-12-28: "can you make sidebars with a bit bigger initially?". The left slot starts at 50, 277 px, and the right slot at 65, 307 px. The longest item of that site needs 287 px. The least and the largest width do not change. This replaces the start widths of Q-19 |
| Q-25 | Closed. After a drag with the mouse, the edge kept a focus ring as high as the screen | L-4 gives the ring to `:focus-visible`, and K-2 gives it to the keyboard. So this is a fault, not a choice. The owner saw it as a fault on 2026-12-28 |
| Q-26 | Closed. A bar at the top of the main slot covered the toggle of a collapsed slot, so the user could not open the slot again | S-6 keeps the toggle at its place. So this is a fault, not a choice |
| Q-27 | Closed. On a phone, the solid top bar hid a part of the page. S-3 permitted no glass | Owner answer, 2026-12-28: the top bar can be glass. S-3 has this one exception and its values. The limits come from the contrast rule C-5: text on the glass has the text colour, and the bar is solid while it has the focus or an open list. In classic dark, the text has 3.72:1 on white content, under the 4.5:1 of C-5. Owner answer, 2026-12-29: "keep glass effect" |
| Q-28 | Closed. With a PartMenu, a page under 1266 px had the outline 2 times | Owner answer, 2026-12-28: "Accept all". The option `rightWideOnly` hides the right slot there. It is off by default, so the right slot goes under the main slot as in Q-2 |
| Q-29 | To confirm. S-6 gives a collapsed side no width | Built, to confirm: the option `leftRail` keeps 60 px with the icons. It is off by default, so a collapsed side goes away as before. The other option is a rail for each app |
| Q-30 | To confirm. Under 1266 px, the right slot is under the content, so a user does not see it next to the work | Built, to confirm: the option `rightOverlay` opens the slot over the content, with the look of the side and a line. The fill and the line need an exception in L-4, because a component has a fill or a visible border, not both. The limit is 1266 px, the one that the Frame has. The other option is a [Dialog](Dialog.md), but it stops the work on the page |
| Q-31 | To confirm. No rule gives a panel, a status bar or a navigation at the bottom of the screen | Built, to confirm: 3 slots. The panel has 5 of 13 parts of the height of the screen, and a line of 1 px at its top. Its padding is 13 px (`space.4`) above and below, and 55 px (`space.7`) at the sides, or 21 px (`space.5`) on a phone. The phone navigation has the side colour and a line. The panel and the status bar have the page colour and a line. Each needs an exception in L-4. On a wide screen each row of the status bar is 34 px high, also on a touch screen, as a navigation row. The user cannot change the height of the panel |
| Q-32 | To confirm. A [Toast](Toast.md) in the content can cover a part of a bar at the bottom | Built, to confirm: the toast is above the bar for its short time. The other option moves each toast up by the height of the bars |
