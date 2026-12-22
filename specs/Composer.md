---
description: "The draft spec of the Composer: the field where the user writes to an agent, with a send button, the agent aura and the line of the working text."
tags: [spec, component]
timestamp: 2026-12-22T12:52:00Z
---

# Composer

Bottom line: a Composer is the field where the user writes to an agent, with a button to send. While an agent works, the agent aura shows around it and one line above it says what the agent does.

## Purpose

- The user writes a message to the agent and sends it (S-1).
- The page puts it under the chat. A page has one Composer.
- The field, the aura and the working text are one component. The aura shows around the composer only, and the text sits above it (A-4). They start and stop together.
- The Composer is a native `form` with a native `textarea`. The `textarea` has a label for a screen reader.
- Enter sends the message. Shift+Enter makes a new line. Enter does not send while an input method composes a character.
- The behaviour `composer` of the core package sends the event, grows the field and shows the buttons. The buttons have the `hidden` attribute until the behaviour binds.
- The Composer sends `send` with the text. If the page does not cancel the event, the field becomes empty. The focus stays in the field.
- An empty field sends nothing. The send button is not disabled, so the user can always find it.
- While `working` has a text, the Composer is in the state working. The user can still write.
- With `stopLabel`, the button Stop shows next to the button Send while the agent works (Q-3). If Stop has the focus when the agent stops, the focus moves to the field.
- The working text has `role="status"`. The region is on the page from the start, so a screen reader reads each new text (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- The aura is decoration. The words of the working text carry the state (A-4).
- The Composer writes no `style` attribute and no inline event handler. The behaviour sets the height of the field with a property of the element.
- Keyboard: Tab moves to the attach button, to the field, to the stop button and then to the send button.
- Screen reader: it reads the label of the field, then the name of each button.
- In print, the Composer does not show.
- The Composer holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `form` | `root` | Holds the working text and the box |
| working text | `p` with `role="status"` | `working-text` | The sparkle icon at 16 px and the line, such as "agent-2 is writing a reply" |
| box | `div` | `box` | The control with the edge. The aura is around it |
| aura | 2 `span` elements with `aria-hidden="true"` | `aura-edge`, `aura-pulse` | The turning line and the pulse of A-4 |
| attach | A quiet [Button](Button.md) | The parts of that spec | Opens the file dialog of the page. Only with `attachLabel` |
| field | `textarea` | `field` | The text of the user |
| send | A quiet [Button](Button.md) | The parts of that spec | Sends the message: the icon `arrow_up` (M-2) |
| stop | A quiet [Button](Button.md) | The parts of that spec | Stops the agent: the icon `stop` (M-2) |

- The visible name of the field is its placeholder in the guide. A placeholder goes away, so the prop `label` gives the name with `aria-label`.
- The field starts at one line and grows with its text. Q-4 gives the end.
- The Document Object Model (DOM) order is attach, field, stop, send.
- The buttons stay at the lower edge of the box while the field grows.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the field for a screen reader, such as "Message to the agent" |
| `placeholder` | `string` | No value | The text in the empty field, such as "Reply to the agent" |
| `sendLabel` | `string`, required | None | The name of the send button |
| `stopLabel` | `string` | No value | The name of the stop button. With no value, there is no stop button |
| `attachLabel` | `string` | No value | The name of the attach button. With no value, there is no attach button |
| `working` | `string` | No value | The working text. A value turns on the state working |

| Event | Payload | When |
|---|---|---|
| `send` | `{ text }` | The user presses Enter in the field or activates the send button, and the field has a text. The page can cancel the event to keep the text |
| `stop` | None | The user activates the stop button |
| `attach` | None | The user activates the attach button |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses an empty `label` and an empty `sendLabel`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | No agent works | A 1 px edge in the control colour (K-4, L-4) |
| focus-visible | The field has the focus | The 2 px ring in `color.focus` around the box, 2 px outside its edge (L-4, Q-6) |
| working | `working` has a text | The aura fades in, and the working text shows with one pass of the light band for each new text (A-4, M-3) |
| print | The page prints | No Composer and no aura (C-8, A-4) |

- The aura: the edge makes a part of one turn of 8 s and stops after 5 s. The pulse goes from 14% to 30% and back in 3 s, and stays still at 14% after 5 s (A-4).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The text of the user |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The placeholder, the working text and the icons |
| `color.subtle`, `border.width` | `--ui-color-subtle`, `--ui-border-width` | 1 px in the control colour | K-4, L-4 | The edge of the box |
| `color.seal`, `color.agent.working` | `--ui-color-seal`, `--ui-color-agent-working` | The seal and the working blue | A-4 | The aura |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `height.large` | `--ui-height-large` | 55 px | L-3 | The least height of the box |
| `height.control` | `--ui-height-control` | 34 px | L-3, K-1 | The buttons |
| `radius.large` | `--ui-radius-large` | 13 px | L-3, L-5 | The corners of the box |
| `space.4` | `--ui-space-4` | 13 px | L-3 | The padding at the start side |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The padding at the end side, between the parts, and the working text to the box |
| `type.body.*`, `type.small.*` | `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The field and the working text |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon of the working text and of each button |
| `duration.working`, `easing.working` | `--ui-duration-working`, `--ui-easing-working` | 2 s, linear | M-3 | One pass of the light band |
| `duration.menu`, `easing.enter` | `--ui-duration-menu`, `--ui-easing-enter` | 450 ms | A-4 | The aura fades in and out |
| No path: Q-5 | None | 8 s, 5 s, 3 s, 14% and 30% | A-4 | The turn and the pulse of the aura |
| No path: Q-5 | None | The size and the blur of the pulse | A-4 | The pulse |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `form`, `textarea` and `button`, each with a name (WCAG 4.1.2). `role="status"` for the working text (WCAG 4.1.3). Each motion stops after 5 s or less (WCAG 2.2.2). The label holds the words of the placeholder or more (WCAG 2.5.3) |
| DS-2 | The control edge on the page: 3.35 and 3.46 to 1. `color.muted` on the page: 6.09 and 5.54 to 1 (C-5). The light band of the working text goes between `color.muted` and `color.text`, so its lowest point has the ratio of `color.muted`. The aura is decoration (C-6) |
| DS-3 | The style uses only the variables of the section "Tokens". The values of the aura need tokens (Q-5) |
| DS-4 | The spec uses the terms aura, working, label and focus-visible. Composer is a proposal, from the definition of aura. See [Proposed terms](#proposed-terms) |
| DS-5 | The 2 px ring in `color.focus` around the box while the field has the focus. Each button has its own ring (L-4, K-2) |
| DS-6 | The box is 55 px high and each button is 34 by 34 px (L-3). Each meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | Reduced motion stops the turn, the fade and the light band, and the pulse stays still at 14% (A-4, M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Reply to the agent", placeholder: "Reply to the agent", sendLabel: "Send", attachLabel: "Attach a file" }` | The empty field |
| `working` | `{ label: "Reply to the agent", placeholder: "Reply to the agent", sendLabel: "Send", stopLabel: "Stop the agent", working: "agent-2 is writing a reply" }` | The aura, the working text and the stop button |
| `long` | `{ label: "Reply to the agent with the next step of the weekly report", placeholder: "Reply to the agent with the next step of the weekly report", sendLabel: "Send", working: "agent-2 reads the orders of each store and compares them with the week before" }` | A long working text |

- One more story types a text of 8 lines, to show the growth of the field.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | The send button, the attach button, the button of the top bar of the [AppNav](AppNav.md) and a trigger of a [Menu](Menu.md) show an icon alone. The [Button](Button.md) always shows its label. M-1 asks for a text label for a screen reader | A: the Button gets the prop `iconAlone`: the label is visually hidden, and the control is 34 by 34 px. B: a new component for a button with an icon alone. Recommended: A. The core contract of the ModeSwitch already uses the name. Do this before the 3 components |
| Q-2 | The guide draws the send button in the seal. The owner said on 2026-12-22 that it is a quiet button (K-1). No rule says it | A: quiet, and S-1 or A-5 gives the rule. B: the seal when the page has no other seal button. Recommended: A |
| Q-3 | No rule says how the user stops the agent | A: Stop takes the place of Send while the agent works and the field is empty. B: Stop is a second button next to Send. C: no stop button here. Recommended: B, because a control that changes its action under the pointer causes errors |
| Q-4 | No rule gives the height of a long message | A: the field grows to 5 lines, then it scrolls. B: it grows with no end. Recommended: A |
| Q-5 | A-4 gives the times of the aura and 2 strengths of the pulse, but no token has them. It gives no size and no blur for the pulse. The guide draws the pulse 4 px above, 13 px in at the sides and 4 px below the box, with 21 px of blur, and the edge at 85% | A: component tokens for the aura, with the times of A-4 and the size and blur of the guide. B: numbers in the style. Recommended: A |
| Q-6 | The aura and the focus ring can show at the same time around one box | A: the ring is outside the aura and always on top. B: the aura stops while the field has the focus. Recommended: A, because the ring needs 3 to 1 on the page and the aura has no need |
| Q-7 | A-4 gives the working text the light band. The AgentState moves the band from `color.text` to `color.muted` and back (AgentState Q-8). The guide draws the line in `color.muted` with a band in `color.text` | A: the line is muted and the band is `color.text`, as the guide. B: as the AgentState. Recommended: A, because Small text next to a field is secondary. Both pass 4.5 to 1 |
| Q-8 | The ground of the box: the guide fills it as a field | See [Field](Field.md) Q-2. One answer for both. The recommended answer is no fill |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Composer | component | The field where the user writes to an agent, with a button to send |
| working text | anatomy | The line that says what the agent does now, with one pass of a light band |
| send, stop, attach | anatomy | The 3 buttons of a Composer |
| iconAlone | variant | The look of a Button that shows only its icon. A screen reader reads its label |
| composer | behaviour | The logic that sends the text of a Composer and grows its field |
