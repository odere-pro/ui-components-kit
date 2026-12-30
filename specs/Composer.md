---
description: "The spec of the Composer: the field where the user writes to an agent, with a send button, the agent aura and the line of the working text."
tags: [spec, component]
timestamp: 2026-12-22T12:52:00Z
---

# Composer

Bottom line: a Composer is the field where the user writes to an agent, with a button to send. While an agent works, the agent aura shows around it and one line above it says what the agent does.

## Purpose

- The user writes a message to the agent and sends it (S-1).
- The page puts it under the chat. A page has one Composer.
- The field, the aura and the working text are one component. The aura shows around the box, and the text sits above it (A-4). They start and stop together.
- The Composer is a native `form` with a native `textarea`. The `textarea` has a label for a screen reader.
- Enter sends the message. Shift+Enter makes a new line. Enter does not send while an input method composes a character.
- The behaviour `compose` of the core package sends the event, grows the field and shows the buttons. The buttons have the `hidden` attribute until the behaviour binds. So a page with no script cannot send a message.
- The Composer sends `send` with the text. If the page does not cancel the event, the field becomes empty. The focus stays in the field.
- An empty field sends nothing. The send button is not disabled, so the user can always find it.
- While `working` has a text, the Composer is in the state working. The user can still write.
- `compose.setWorking(root, text)` of the core package sets the working text after the load. With `undefined`, the agent stops. A page in Astro calls it, because its component does not render again.
- With `stopLabel`, the button Stop shows next to the button Send while the agent works (Q-3). If Stop has the focus when the agent stops, the focus moves to the field.
- The slot `buttonsContent` takes more buttons of the page, such as a microphone or a [Menu](Menu.md) with a "+" (Q-9). They are next to the field, before Stop and Send. The Composer sends no event for them and never hides them: the page listens to them.
- A button in the slot can have an [AgentAura](AgentAura.md) of its own while a model works on it, for example while it writes what the user says. No part of the Composer cuts its light, and the light goes behind the text of the field and the other buttons. The page gives 34 px of space around the Composer.
- `maxLength` is the text limit, in the characters that the browser counts (Q-10). The browser takes no character after it, also when the user pastes a text. The words of `limitLabel` then show under the box, in a second status region. They go away when the text is shorter. They also show when the browser refuses a character of 2 units, such as an emoji, with 1 unit left.
- The working text has `role="status"`. The region is on the page from the start, so a screen reader reads each new text (Web Content Accessibility Guidelines (WCAG) 4.1.3). It reads nothing when the agent stops: the page tells the user about the reply.
- The aura is decoration. The words of the working text carry the state (A-4).
- The Composer writes no `style` attribute and no inline event handler. The behaviour sets the height of the field with a property of the element.
- Keyboard: Tab moves to the attach button, to the field, to each button of the slot, to the stop button and then to the send button.
- Screen reader: it reads the label of the field, then the name of each button.
- In print, the Composer does not show.
- In forced colours, there is no aura, and the working text has the text colour of the system.
- The Composer holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `form` | `root` | Holds the working text and the box |
| working text | `p` with `role="status"` | `working-text` | The sparkle icon at 16 px and the line, such as "agent-2 is writing a reply" |
| box | `div` | `box` | The control with the edge. The style draws the aura of A-4 around it, with no element of its own |
| attach | A quiet [Button](Button.md) | The parts of that spec | Opens the file dialog of the page. Only with `attachLabel` |
| control | `textarea` | `control` | The text of the user |
| send | A quiet [Button](Button.md) | The parts of that spec | Sends the message: the icon `arrow_up` (M-2) |
| more buttons | `div` | `buttons` | The slot `buttonsContent`, 8 px between its parts. Only when the slot is not empty |
| limit | `p` with `role="status"` | `limit` | The words of `limitLabel` when the text is at its limit. Only with `maxLength` |
| stop | A quiet [Button](Button.md) | The parts of that spec | Stops the agent: the icon `stop` (M-2) |

- The visible name of the field is its placeholder in the guide. A placeholder goes away, so the prop `label` gives the name with `aria-label`.
- The field starts at one line, grows to 5 lines, then scrolls (A-5). It takes the height of its text again when the font of the page loads.
- The working text keeps the space of one line when no agent works, so the box does not move (A-4).
- The line of the aura takes the place of the control edge, inside the size of the box. So the Composer does not get wider while an agent works.
- The Composer and the [AgentAura](AgentAura.md) read the same style of the aura, and the same `data-working` turns it on. `compose.setWorking` calls `aura.setWorking` of the core package, then shows the stop button. A page does not put an AgentAura around a Composer.
- The Document Object Model (DOM) order is attach, field, more buttons, stop, send.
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
| `maxLength` | `number` | No value | The text limit (Q-10). A whole number above 0. It needs `limitLabel` |
| `limitLabel` | `string` | No value | The words at the limit, such as "A message has 2,000 characters or less." |

| Event | Payload | When |
|---|---|---|
| `send` | `{ text }` | The user presses Enter in the field or activates the send button, and the field has a text. The page can cancel the event to keep the text |
| `stop` | None | The user activates the stop button |
| `attach` | None | The user activates the attach button |

- Each event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- The slot has one form in each library. Astro: the named slot. Svelte: the snippet. React: the prop, a React node.
- Core refuses an empty `label` and an empty `sendLabel`, a `maxLength` with no `limitLabel`, and a `limitLabel` with no `maxLength`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | No agent works | A 1 px edge in the control colour (K-4, L-4) |
| focus-visible | The field has the focus | The 2 px ring in `color.focus` around the box, 2 px outside its edge. While an agent works, the ring is 3 px outside the line of the aura, and the light starts 3 px outside the ring (L-4, A-4, Q-6) |
| working | `working` has a text | The aura fades in, and the working text shows with one pass of the light band for each new text (A-4, M-3) |
| at the limit | The text has `maxLength` characters | The words of `limitLabel` show 8 px under the box, in the Small role and the muted colour (Q-10) |
| print | The page prints | No Composer and no aura (C-8, A-4) |

- The aura: the light goes to its full strength 2 times and stops after 5 s. Then the line and the light at 72% stay (A-4).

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
| `space.4` | `--ui-space-4` | 13 px | A-5 | The edge to the text at the start side |
| `space.3` | `--ui-space-3` | 8 px | A-5 | The edge to a button, between the parts, the working text to the box, and the box to the words of the limit |
| `type.body.*`, `type.small.*` | `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The field, the working text and the words of the limit |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon of the working text and of each button. The icon carries its own size: no token yet (SQ-6) |
| `duration.working`, `easing.working` | `--ui-duration-working`, `--ui-easing-working` | 2 s, linear | M-3 | One pass of the light band |
| `duration.menu`, `easing.enter` | `--ui-duration-menu`, `--ui-easing-enter` | 450 ms | A-4 | The aura fades in and out |
| `aura.motion` | `--ui-aura-motion` | 5 s | A-4 | The end of the motion |
| `aura.rest`, `aura.seal`, `aura.working` | `--ui-aura-rest`, `--ui-aura-seal`, `--ui-aura-working` | 72%, 52% and 78% | A-4 | The strength of the light and of its 2 colours |
| `aura.width`, `aura.blur` | `--ui-aura-width`, `--ui-aura-blur` | 2 px and 21 px | A-4 | The line and the blur of the light |
| `space.1` | `--ui-space-1` | 3 px | A-4 | The line of the aura to the focus ring |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `form`, `textarea` and `button`, each with a name (WCAG 4.1.2). `role="status"` for the working text (WCAG 4.1.3). Each motion stops after 5 s or less (WCAG 2.2.2). The label holds the words of the placeholder or more (WCAG 2.5.3) |
| DS-2 | The control edge on the page: 3.35 and 3.46 to 1. `color.muted` on the page: 6.09 and 5.54 to 1 (C-5). The light band of the working text goes between `color.muted` and `color.text`, so its lowest point has the ratio of `color.muted`. The line of the aura has 3.33:1 or more, and C-6 has each ratio. The working text carries the state |
| DS-3 | The style uses only the variables of the section "Tokens". The 2 pulses share the time from the end of the fade to 5 s, so the motion ends with no jump |
| DS-4 | The spec uses the terms aura, working, label and focus-visible. Composer, working text, the names of its props and `compose` are terms too |
| DS-5 | The 2 px ring in `color.focus` around the box while the field has the focus. Each button has its own ring (L-4, K-2) |
| DS-6 | The box is 55 px high and each button is 34 by 34 px (L-3). Each meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | Reduced motion stops the pulse, the fade and the light band, and the aura has its steady look at once (A-4, M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ label: "Reply to the agent", placeholder: "Reply to the agent", sendLabel: "Send", attachLabel: "Attach a file" }` | The empty field |
| `working` | `{ label: "Reply to the agent", placeholder: "Reply to the agent", sendLabel: "Send", stopLabel: "Stop the agent", working: "agent-2 is writing a reply" }` | The aura, the working text and the stop button |
| `limit` | `{ label: "Reply to the agent", placeholder: "Reply to the agent", sendLabel: "Send", maxLength: 40, limitLabel: "A message has 40 characters or less." }` | The text limit. The story writes to the limit |
| `long` | `{ label: "Reply to the agent with the next step of the weekly report", placeholder: "Reply to the agent with the next step of the weekly report", sendLabel: "Send", working: "agent-2 reads the orders of each store and compares them with the week before" }` | A long working text |

- The story `ButtonsContent` has a Menu and a microphone in the slot. An AgentAura works around the microphone.
- The story `Grown` has 5 lines, then 8 lines. The story `Keyboard` types with the keys. The story `Writes` has the focus ring and the aura together. The story `Starts` turns the state working on and off.

## Questions to the owner

Q-9 and Q-10 are open. The owner answered each other one on 2026-12-22 with "accept recommended". On 2026-12-23 the owner chose a new look of the aura, option A of A-4.

| ID | Question | Answer | Home |
|---|---|---|---|
| Q-1 | How does a Button show an icon alone? | A: the prop `iconAlone` of the [Button](Button.md) | Rules K-1 and L-3 |
| Q-2 | The look of the send button | A: quiet | Rule A-5 |
| Q-3 | How does the user stop the agent? | B: Stop is a second button next to Send | Rule A-5 |
| Q-4 | The height of a long message | A: 5 lines, then it scrolls | Rule A-5 |
| Q-5 | The values of the aura | A: tokens, with the values of A-4 | Rule A-4 |
| Q-6 | The aura and the focus ring at the same time | A: the ring is outside the aura and always shows | Rule A-4 |
| Q-7 | The light band of the working text | A: muted, with a band in `color.text` | Rule A-4 |
| Q-8 | The ground of the box | No fill, as [Field](Field.md) Q-2 | Rule A-5 |
| Q-9 | Where are more buttons of the page? | Open. Option A, built until the owner answers: 1 slot after the field, before Stop and Send. Option B: 2 slots, 1 at each side of the field, so a "+" sits in the place of the attach button | Rule A-5 |
| Q-10 | What shows at the text limit? | Open. Option A, built: the words under the box, only at the limit. Option B: a count that always shows, such as "38 of 40" | Rule A-5 |
