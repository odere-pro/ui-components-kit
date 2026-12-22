---
description: "The spec of the ChatBubble: one message of the user in the chat with an agent, on a card ground at the end side."
tags: [spec, component]
timestamp: 2026-12-22T12:58:00Z
---

# ChatBubble

Bottom line: a ChatBubble shows one message of the user in the chat with an agent. It sits at the end side on a card ground, so the user sees their own words at a glance.

## Purpose

- The chat shows who wrote each text (S-1, A-3).
- The ChatBubble is for the words of the user only. A text of an agent has no bubble. It is muted ink under a [ProvenanceBadge](ProvenanceBadge.md) (A-3).
- A page puts it in the chat column, in a list of messages. The list is a native `ol`, and each message is one `li`. The page renders the list.
- The ChatBubble is a native `div`. A visually hidden word from `author` comes first, so a screen reader reads who wrote the message.
- A page that adds a message after the load puts the list in a region with `role="log"` (Web Content Accessibility Guidelines (WCAG) 4.1.3). The region is on the page from the start. The ChatBubble sets no live region.
- The ChatBubble writes no `style` attribute and no inline event handler.
- Keyboard: the ChatBubble is not a control. A link in it takes the focus.
- Screen reader: it reads the author, then the message.
- In print and in forced colours, the ground does not show. So the bubble has the 1 px edge of a card, inside its size.
- The ChatBubble holds no fixed text. Each text comes from a prop or the slot.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | The full width of the chat column. It puts the bubble at the end side |
| bubble | `div` | `bubble` | The ground of the message |
| author | A [VisuallyHidden](VisuallyHidden.md) text | `author` | The name or the word for the writer, from the prop `author` |
| slot | The default slot | None | The message: one or more paragraphs |

- A long message wraps. A long word breaks, so it never goes past the bubble.
- A new line that the user typed stays a new line.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `author` | `string`, required | None | The writer for a screen reader, such as "You" |
| `isNew` | `boolean` | `false` | The page added the message after the load. The bubble then comes in with the motion of new content |

- The ChatBubble sends no event.
- Core refuses an empty `author`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | A fill with no border at the end side (L-4, Q-1) |
| new | `isNew` is `true` | The bubble rises 10 px as it fades in, once (M-3) |
| print | The page prints | The paper with a 1 px edge in the line colour (C-8) |
| forced colours | The user has forced colours on | The page ground with a 1 px edge in the text colour of the system (L-4) |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | C-1, C-2 | The fill (Q-1) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, A-3 | The message |
| `space.4` | `--ui-space-4` | 13 px | L-1 | The padding at the sides (Q-2) |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The space between 2 paragraphs |
| `space.2` | `--ui-space-2` | 5 px | L-1 | The padding above and below (Q-2) |
| `radius.large` | `--ui-radius-large` | 13 px | L-5 | The corners (Q-2) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The message |
| `type.body.*` | `--ui-type-body-*` | 16 px on 26 px | T-2 | The message |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px, ink in print | C-8, L-4 | The edge in print |
| `duration.enter`, `easing.enter`, `distance.enter` | `--ui-duration-enter`, `--ui-easing-enter`, `--ui-distance-enter` | 200 ms, 10 px | M-3 | A new message comes in |
| No path: Q-3 | None | 80% | A-3 | The largest width of the bubble |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | Native text elements. The author is in words, so the side and the ground are not the only sign (WCAG 1.3.1, 1.4.1). The page sets `role="log"` (WCAG 4.1.3) |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). The ground has no contrast need, because the author is in words |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | ChatBubble, author, bubble and `isNew` are terms of the vocabulary |
| DS-5 | The ChatBubble is not a control and has no focus ring. A link in it has the ring of the Link (K-11) |
| DS-6 | The ChatBubble has no target size |
| DS-7 | A new message rises 10 px in 200 ms. Reduced motion and print remove the motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ author: "You" }`, with the message "Count only the open orders." | A short message |
| `isNew` | `{ author: "You", isNew: true }`, with the message "Count only the open orders." | The motion of new content |
| `long` | `{ author: "You" }`, with a message of 60 words that holds one word of 80 letters | The largest width, and a long word that breaks |

## Questions to the owner

No question is open. The owner answered each one on 2026-12-22 with "accept recommended".

| ID | Question | Answer | Home |
|---|---|---|---|
| Q-1 | The ground of a message of the user | A: `color.surface` | Rule A-3 |
| Q-2 | The padding and the corners | A: 5 px and 13 px of padding, corners of 13 px | Rules L-3 and L-5 |
| Q-3 | The largest width | A: 80% of the chat column, a number in the style | Rule A-3 |
| Q-4 | The space between 2 messages | A: 8 px for one writer, 21 px when the writer changes. The list of the page sets it | Rule A-3 |
| Q-5 | The list of messages | A: the page renders the native `ol` | This spec |
