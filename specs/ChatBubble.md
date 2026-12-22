---
description: "The draft spec of the ChatBubble: one message of the user in the chat with an agent, on a card ground at the end side."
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
- In print, the ChatBubble has the 1 px edge of a card.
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

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.surface` | `--ui-color-surface` | The card ground | C-1, C-2 | The fill (Q-1) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, A-3 | The message |
| `space.4` | `--ui-space-4` | 13 px | L-1 | The padding at the sides (Q-2) |
| `space.2` | `--ui-space-2` | 5 px | L-1 | The padding above and below (Q-2) |
| `radius.large` | `--ui-radius-large` | 13 px | L-5 | The corners (Q-2) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The message |
| `type.body.*` | `--ui-type-body-*` | 16 px on 26 px | T-2 | The message |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px, ink in print | C-8, L-4 | The edge in print |
| `duration.enter`, `easing.enter`, `distance.enter` | `--ui-duration-enter`, `--ui-easing-enter`, `--ui-distance-enter` | 200 ms, 10 px | M-3 | A new message comes in |
| No path: Q-3 | None | The largest width of the bubble | L-2 | The bubble |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | Native text elements. The author is in words, so the side and the ground are not the only sign (WCAG 1.3.1, 1.4.1). The page sets `role="log"` (WCAG 4.1.3) |
| DS-2 | `color.text` on `color.surface`: 16.29 to 1 in light mode and 15.12 to 1 in dark mode (C-5). The ground has no contrast need, because the author is in words |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | ChatBubble, author and `isNew` are proposals. See [Proposed terms](#proposed-terms) |
| DS-5 | The ChatBubble is not a control and has no focus ring. A link in it has the ring of the Link (K-11) |
| DS-6 | The ChatBubble has no target size |
| DS-7 | A new message rises 10 px in 200 ms. Reduced motion sets the duration to 0 s (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ author: "You" }`, with the message "Count only the open orders." | A short message |
| `isNew` | `{ author: "You", isNew: true }`, with the message "Count only the open orders." | The motion of new content |
| `long` | `{ author: "You" }`, with a message of 60 words that holds one word of 80 letters | The largest width, and a long word that breaks |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the ground of a message of the user. The guide uses the card ground at the end side | A: `color.surface`, and A-3 says that only the words of the user have a ground. B: no ground, only the author in the Label role. Recommended: A |
| Q-2 | No rule gives the padding and the corners. The guide has 5 px and 13 px of padding and corners of 13 px. L-3 gives a card a padding of 21 px | A: the values of the guide, with a row in L-3. One line is then 36 px high. B: the values of a control, 34 px high with corners of 8 px. Recommended: A |
| Q-3 | No rule gives the largest width. The guide has 80% of the chat column | A: 80%, a number in the style. B: 8 of 13 parts of the column, from the grid of L-2. Recommended: A |
| Q-4 | No rule gives the space between 2 messages. The guide has 8 px | A: 8 px (`space.3`) between 2 messages of one writer, and 21 px (`space.5`) when the writer changes. B: 8 px everywhere. Recommended: A. The list of the page sets it (L-3) |
| Q-5 | The page renders the list of messages. No component gives it | A: the page renders the native `ol`. B: a component for the list, with `role="log"`. Recommended: A in the first version |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| ChatBubble | component | One message of the user in the chat with an agent |
| author | anatomy | The word that says who wrote a message, for a screen reader |
| bubble | anatomy | The ground of a message in a ChatBubble |
| isNew | anatomy | The prop of a ChatBubble that says that the page added the message after the load |
