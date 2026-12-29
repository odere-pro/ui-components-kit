---
description: "The spec of the CardGrid: an even grid of cards that the user can put in another order and remove."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# CardGrid

Bottom line: a CardGrid puts cards of equal width in an even grid. When the page turns on `arrange`, the user can move and remove a card. The user cannot change its size.

## Purpose

- A page shows several independent items next to each other, such as the parts of an overview.
- The grid is even. Each card has the width of 1 column, or the full row with `wide`. There is no other size (S-3).
- The page owns the list of the cards and its order. The CardGrid tells what the user asked for, with 2 events. The page saves the order and gives the new list.
- The page draws the content of each card, for example a [Card](Card.md), a Table or a chart. The CardGrid draws no fill of its own.
- To add a card, the page has its own control, such as a [Select](Select.md) and a [Button](Button.md).
- The order in the Document Object Model (DOM) is always the visual order. A `wide` card starts a new row and can leave free space in the row before it. The grid does not fill that space with a later card, because the focus would then jump (Web Content Accessibility Guidelines (WCAG) 2.4.3).
- The behaviour `cardMoves` of the core package moves and removes the cards, and keeps the focus. With no `arrange`, the CardGrid has no script. It is only a layout.
- The CardGrid holds no fixed text. It writes no `style` attribute and no inline event handler.

### Arrange the cards

- With `arrange`, each card has a row of 3 quiet Buttons above its content: "earlier", "later" and "remove". Each has an icon alone and a name with the name of the card.
- "Earlier" and "later" move the card 1 place. So each user can do the full task with single presses, with no drag (WCAG 2.5.7).
- A pointer can also drag a card by its row of Buttons. A line shows the new place. Escape or a drop outside the grid cancels the drag.
- A move of 3 px or less is a press, not a drag, as on the edge of a [Frame](Frame.md).
- While a finger drags, the page does not scroll. A finger on the content of a card scrolls the page as always.
- After a move, the focus stays on the same Button of the same card. At the first and the last place, the Button that cannot move has `aria-disabled="true"` and keeps the focus.
- After a remove, the focus goes to the "remove" Button of the next card, or of the one before when it was the last. With no card left, the page moves the focus.
- The page can refuse a change: it calls `preventDefault()` on the event.
- The status region reads `movedText` or `removedText` after each change (WCAG 4.1.3).
- The content of a card stays in use while `arrange` is on. The page turns the prop off to end.

Keyboard, with `arrange`:

| Focus | What the user presses | What happens |
|---|---|---|
| "Earlier" or "later" | Enter or Space | The card moves 1 place. The focus stays |
| "Remove" | Enter or Space | The card goes away. The focus moves to the next card |
| A card in a drag | Escape | The drag ends, and the card stays at its old place |

- Screen reader: it reads the name of the grid, the number of cards and each card with its name.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** An even grid that puts independent cards next to each other, and lets the user move and remove them.

**Intent:** The user wants to see several independent things at once, with the most important one first.

### Use it when

- An overview has parts with different content, such as a chart, a table and a list.
- The user arranges their own overview. Set `arrange`.
- Several Cards of the same kind share the width of a page. Leave `arrange` out.

### Use something else when

- The items have the same fields, and the user compares them: use a Table.
- The items are 2 to 6 main numbers: use StatTiles.
- There is only 1 item: use a Card.
- The items are short facts in a text: use a List.
- The question is about the columns of the full screen: use a Frame. The CardGrid goes in it.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| Card | Use something else when | Several Cards sit next to each other, or the user moves them: put them in a CardGrid. |
| StatTiles | Use something else when | Each part has its own content, such as a chart or a table: use a CardGrid. |
| Frame | Use something else when | You put independent parts next to each other in the content: use a CardGrid in the Frame. |

The pattern `docs/patterns/app-screen.md` gets this row in its table "Parts":

| Part | Job |
|---|---|
| CardGrid | The independent parts of an overview, in place of the rows |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the grid and the status region |
| grid | `ul` with `role="list"` and `aria-label` | `grid` | The columns |
| cell | `li` | `cell` | 1 card |
| tools | `div` with `role="group"` and the name of the card | `tools` | The name of the card and the 3 Buttons. Only with `arrange` |
| earlier, later | A quiet Button with an icon alone | `earlier`, `later` | `chevron_left` and `chevron_right` at 16 px (M-1, M-2) |
| remove | A quiet Button with an icon alone | `remove` | `dismiss` at 16 px (M-2) |
| content | `div` | `content` | The place for the card of the page |
| place | `div` with `aria-hidden="true"` | `place` | The line at the new place during a drag |
| status | `p` with `role="status"` in a [VisuallyHidden](VisuallyHidden.md) | `status` | The last change |

- The content comes from a slot for each card:

| Library | Form of the slot |
|---|---|
| Astro | A named slot with the `value` of the card |
| Svelte | A snippet `card` that gets the item |
| React | A function `card` that gets the item and returns a `ReactNode` |

- The cells of 1 row have the same height. The content fills its cell.
- From right to left, the first card is at the right, and the 2 chevrons point the other way.
- A content that is too wide, such as a Table, scrolls inside itself.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the grid |
| `items` | List of `{ value, label, wide }`, required | None | The cards, in their order. The list can be empty |
| `items[].value` | `string`, required | None | The value of the card, for the page |
| `items[].label` | `string`, required | None | The name of the card |
| `items[].wide` | `boolean` | `false` | The card takes the full row |
| `arrange` | `boolean` | `false` | The user can move and remove the cards |
| `earlierLabel` | `string` with `{card}` | No value | The name of "earlier", such as "Move {card} earlier". `arrange` needs it |
| `laterLabel` | `string` with `{card}` | No value | The name of "later". `arrange` needs it |
| `removeLabel` | `string` with `{card}` | No value | The name of "remove". `arrange` needs it |
| `movedText` | `string` with `{card}`, `{place}` and `{total}` | No value | What a screen reader hears after a move, such as "{card} is now {place} of {total}". `arrange` needs it |
| `removedText` | `string` with `{card}` | No value | What a screen reader hears after a remove. `arrange` needs it |

| Event | Payload | When |
|---|---|---|
| `moveCard` | `{ value, from, to }` | The user moves a card. The first place is 0. It can be cancelled |
| `removeCard` | `{ value }` | The user removes a card. It can be cancelled |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events). A drag sends `moveCard` 1 time, at the drop. A drop at the old place sends nothing.
- Svelte and React keep the element of a card when the order changes, with `value` as the key. So a chart in it does not draw again.
- Core gives the new list with the function `movedItems(items, from, to)`.
- Core refuses an empty `label`, an item with an empty `value` or `label`, and 2 items with the same `value`.
- Core refuses `arrange` with a text that is missing or that has no `{card}`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | `arrange` is off | Only the cards, 21 px apart (K-6, L-2) |
| arrange | `arrange` is on | The row of Buttons above each content, 8 px over it (K-1, L-3) |
| drag | The user drags a card | The card has 40% opacity at its old place. A line in the strong edge shows the new place (K-2, L-4, Q-2) |
| disabled | "Earlier" on the first card, "later" on the last card | 40% opacity, no pointer (K-2). The focus ring keeps its full colour |
| hover, held, focus-visible | A Button of the row | The states of the quiet Button (K-2, L-4) |
| touch screen | The pointer is coarse | The 3 Buttons are 55 by 55 px (L-3, S-5) |
| print | The page prints | The cards in 1 column, with no Button (C-8). A card does not break over 2 pages when it fits on 1 |

- A card moves to its new place at once, because M-3 gives no motion for it (Q-3).

## Tokens

The component style reads only `--ui-*` variables. The Buttons have the tokens of the [Button](Button.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.5` | `--ui-space-5` | 21 px | K-6, L-2 | Between the cards |
| `space.9` | `--ui-space-9` | 144 px | L-1 | The least width of a column is 2 of these, 288 px (Q-1) |
| `space.3` | `--ui-space-3` | 8 px | K-1, L-3 | Between the Buttons, and the row to the content |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The name of the card in the row |
| `color.strong` | `--ui-color-strong` | The strong edge | L-4 | The line at the new place |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The line at the new place |
| `font.sans`, `type.label.*` | `--ui-font-sans`, `--ui-type-label-*` | The Label role | T-1, T-2 | The name of the card in the row |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `ul` and `button` (WCAG 1.3.1, 4.1.2). Single presses do each thing that a drag does (WCAG 2.5.7). The focus stays with the card (WCAG 2.4.3). The status region (WCAG 4.1.3) |
| DS-2 | `color.muted` on `color.page` (C-5). `color.strong` on `color.page` with 3:1 or more (WCAG 1.4.11) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | CardGrid, arrange, wide and cardMoves are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | Each Button has the 2 px ring |
| DS-6 | Each Button is 34 by 34 px, and 55 by 55 px on a touch screen (WCAG 2.5.8) |
| DS-7 | Only the fade of a Button moves, and it stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | 5 cards | The even grid |
| `wide` | 5 cards, the third with `wide` | The full row, and the free space before it |
| `arrange` | As `wide`, `arrange: true` and each text | The Buttons |
| `one` | 1 card, `arrange: true` | "Earlier" and "later" are disabled |
| `long` | 3 cards with long names, `arrange: true` | The wrap at 320 px |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `keyboard` | As `arrange` | A move, a remove and the place of the focus |
| `drag` | As `arrange` | A drag with a mouse and with a finger, and Escape |
| `refused` | As `arrange` | `preventDefault()` keeps the order |

## Acceptance

- `movedItems` moves the first card to the last place, and gives the same list when `from` and `to` are equal.
- 4 presses on "later" move the first of 5 cards to the end. The focus is on the same Button after each press, and a fifth press sends no event.
- A drag to a new place and the presses to the same place send the same `value`, and the page gets the same order.
- After Escape in a drag, no event goes out.
- The order of the Tab key is the visual order in `wide`, at 320 px, 900 px and 1440 px.
- In a container of 320 px there is 1 column, and the page has no sideways scroll.
- A chart in a card keeps its element after a move in Svelte and React.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the least width of a column | A: 288 px, 2 × `space.9`. A content of 1200 px then has 3 columns, and a phone has 1. B: 5 of the 13 columns of L-2. The component has A |
| Q-2 | L-4 gives a shadow only to a menu, a toast and a dialog. A card in a drag then has no shadow | A: the card fades to 40% and a line shows the new place. B: the card follows the pointer with the soft shadow, which needs a change of L-4. The component has A |
| Q-3 | M-3 gives no motion for a card that moves | A: no motion. B: the cards slide to their places in 200 ms, which needs a change of M-3. The component has A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| CardGrid | component | An even grid of cards that the user can put in another order. |
| arrange | state | A CardGrid in which the user can move and remove the cards. |
| wide | variant | A card that takes the full row of a CardGrid |
| cardMoves | behaviour | The logic that moves and removes the cards of a CardGrid |
