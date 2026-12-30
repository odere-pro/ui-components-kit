---
description: "The spec of the StatusBar: 1 row at the bottom of an app that shows what runs and how the parts of the app are."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# StatusBar

Bottom line: a StatusBar is 1 quiet row at the bottom of an app. Each item is a short text that says how 1 part of the app is, and it can lead to the place with more.

## Purpose

- The user sees at a glance if a task runs and if a part of the app has a fault, from each page.
- It holds 2 to 7 short items. Do not put a main action, a form or a long text in it.
- The root is a native `footer` with an `aria-label` from the prop `label`.
- An item has 1 of 3 forms:

| Form | Props | What a press does |
|---|---|---|
| Text | No `href` and no `value` | Nothing. It is not a control |
| Link | `href` | Goes to the page with more |
| Button | `value` | Sends `chooseItem`, for example to open a log |

- An item says its state in words, such as "Sync stopped". The mark in front of it only helps the eye (Web Content Accessibility Guidelines (WCAG) 1.4.1).
- A Button with `expanded` opens and closes a part of the page. The page sets the value after it opens the part.
- An item can have a `title`: a longer text that shows under a pointer, such as "Show the log of today". On a link and a Button, a screen reader reads it as the description. The item says what matters in its label, because a finger and a keyboard do not see the title.
- A link or a Button can show the keys of its shortcut (`keys`), as the signs of a [Kbd](Kbd.md). The page owns the shortcut. The bar only shows it, and it gives `aria-keyshortcuts` to the control. So the signs are hidden from a screen reader.
- The bar has 1 polite status region that does not show. It reads only the text of `announce`, such as "Import done" (WCAG 4.1.3).
- So the page decides what a screen reader hears. The text of an item can change each second with no noise.
- The StatusBar does not stay in view by itself. The page or the layout that holds it sets its place.
- The behaviour `statusItems` of the core package sends `chooseItem` when the user presses a Button. It does nothing else. So a Button shows with no script too, because the page owns `expanded` and must handle the event.
- The StatusBar holds no fixed text. It writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves through the links and the Buttons in order. A text is not a stop.
- Screen reader: it reads the name of the bar and then each item.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** A quiet row at the bottom of each screen of an app that tells what runs and which part has a fault.

**Intent:** The user wants to see at a glance, from each page, if the app works and what it does now.

### Use it when

- The app has 2 to 7 short facts about itself that are true on each page, such as "Sync stopped" or "3 imports run".
- A fact leads to more. Set `href` for a page, or `value` for a Button that opens a log.

### Use something else when

- The state is that of 1 agent or 1 task of an agent: use an AgentState.
- The state is that of 1 row or 1 item: use a Badge.
- The message confirms an action: use a Toast.
- The user must act on an error: use an ErrorNote in its place on the page. The StatusBar can show the fault too.
- The share of 1 task that is done is known: use a ProgressBar.
- The figures are the main content of a screen: use StatTiles.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| Toast | Use something else when | The state lasts, and the user must see it from each page: use a StatusBar. |
| Badge | Use something else when | The state is that of a part of the app, and it shows on each page: use a StatusBar. |
| AgentState | Use something else when | The row tells how the app is, not what 1 agent does: use a StatusBar. |

The pattern `docs/patterns/app-screen.md` gets this row in its table "Parts":

| Part | Job |
|---|---|
| StatusBar | What the app does now, in 1 row under the content |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `footer` | `root` | The row |
| list | `ul` with `role="list"` | `list` | The items |
| item | `li` | `item` | 1 item: a text, a link or a Button |
| mark | `span` with `aria-hidden="true"` | `mark` | The 5 px square of a Badge in the colour of the tone (K-3) |
| keys | `span` with `aria-hidden="true"` | `keys` | The signs of a [Kbd](Kbd.md) after the text, from `keys`. They do not show on a touch screen |
| announce | `p` with `role="status"` in a [VisuallyHidden](VisuallyHidden.md) | `announce` | The text for a screen reader |

- The items sit at the start side. The first item with `end` and each item after it sit at the end side.
- An item stays on 1 line. Its text ends with "…" when it is wider than the bar. The `title` of the text holds the full text, so a pointer still shows it. An item with its own `title` shows that text instead, so keep its label short.
- The StatusBar has no slot.

### A narrow container

- In a container under 880 px, the bar wraps to more rows. No item goes away.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the bar for a screen reader |
| `items` | List of the fields below, required | None | The items, in their order. 1 or more |
| `items[].label` | `string`, required | None | The visible text, with the state in words |
| `items[].href` | `string` | No value | The address. An item has a `href` or a `value`, not both |
| `items[].value` | `string` | No value | The value of a Button, for the page |
| `items[].expanded` | `boolean` | No value | The Button opens and closes a part of the page. Sets `aria-expanded`. Only with `value` |
| `items[].tone` | `pass`, `fail`, `warn`, `working` or `neutral` | `neutral` | The colour of the mark (K-3). `working` is for work that goes on (Q-4). `neutral` has no mark |
| `items[].end` | `boolean` | `false` | This item and the next ones sit at the end side |
| `items[].title` | `string` | No value | A longer text for a pointer, and the description of a link or a Button |
| `items[].keys` | List of `string` | No value | The keys that start the link or the Button, 1 sign for each key, such as `["Ctrl", "J"]`. Only with `href` or `value` |
| `items[].macKeys` | List of `string` | No value | The keys on a Mac, such as `["⌘", "J"]`. Only with `keys` |
| `announce` | `string` | No value | What a screen reader hears when this text changes |

| Event | Payload | When |
|---|---|---|
| `chooseItem` | `{ value }` | The user presses a Button of the bar |

- The event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- An item that changes keeps its element, so a control keeps the focus. The library matches an item by its place in the list.
- Core refuses an empty text, an empty list, and 2 items with the same `value`.
- Core refuses an item with a `href` and a `value`, and `expanded` with no `value`.
- Core refuses `keys` on a text, and `macKeys` with no `keys`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | The Small role in the muted colour, with a 1 px line above the bar (T-2, L-4, Q-1) |
| fail, warn, pass, working | The item has that tone | The mark of the state, and the text in the text colour (K-3, C-4) |
| hover | The pointer is on a link or a closed Button | The quiet fill and the text colour (K-4). An open Button does not change (K-1) |
| held | The user holds a link or a closed Button | Ink at 15% (K-4) |
| open | `expanded` is `true` | The ink fill of a toggle, with the text in the page colour (K-1, Q-2) |
| focus-visible | A link or a Button has the keyboard focus | The 2 px ring inside the edge, because the bar touches the edge of the viewport (L-4). On the ink fill of an open Button, the ring has the page colour |
| touch screen | The pointer is coarse | Each link and each Button is 55 px high (L-3, S-5). In the slot `status` of a [Frame](Frame.md) of 880 px or more, each one stays 34 px high ([Frame](Frame.md) Q-31) |
| print | The page prints | No StatusBar (C-8) |

- The StatusBar never moves, blinks or shows a spinner, also with the tone `working`. Work of an agent shows in an [AgentState](AgentState.md) or an [AgentLine](AgentLine.md).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The text of an item with no tone |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The text of an item with a tone, on hover, and the ink fill |
| `color.page` | `--ui-color-page` | The page ground | C-1, C-2, K-1 | The fill of the bar (Q-1), and the text on the ink fill |
| `color.agent.done`, `color.agent.error`, `color.agent.waiting-for-input`, `color.agent.working` | `--ui-color-agent-*` | The colour of each state | C-4, K-3 | The mark |
| `color.line` | `--ui-color-line` | The line | L-4 | The line above the bar |
| `color.fill.quiet`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-pressed` | Ink at 7% and 15% | K-4 | A control on hover and while held |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `height.control`, `height.large` | `--ui-height-control`, `--ui-height-large` | 34 px and 55 px | L-3, S-5 | The height of the bar and of each control |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The line above the bar |
| `space.4`, `space.3`, `space.2` | `--ui-space-4`, `--ui-space-3`, `--ui-space-2` | 13 px, 8 px and 5 px | L-3, K-3 | The padding of the bar, the padding of an item, and the mark to the text |
| `font.sans`, `type.small.*` | `--ui-font-sans`, `--ui-type-small-*` | 13 px | T-1, T-2 | Each text. Tabular figures |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `footer`, `ul`, `a` and `button` (WCAG 1.3.1, 4.1.2). 1 status region (WCAG 4.1.3). The state is in words (WCAG 1.4.1) |
| DS-2 | `color.muted` on `color.page`, and `color.text` on `color.page` and on the quiet fill. `color.page` on `color.text` (C-5). Code computed each mark on `color.page`: 3.09 or more in light mode and 3.51 or more in dark mode. Each needs 3:1 (WCAG 1.4.11) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | StatusBar, announce and status-items are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | Each link and each Button has the 2 px ring |
| DS-6 | Each control is 34 px high, and 55 px on a touch screen (WCAG 2.5.8). In the slot `status` of a wide [Frame](Frame.md), it is 34 px on each screen |
| DS-7 | The fade of the fill stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | "Nothing runs", "Server runs", a Button "Log", and "Version 2.4" with `end` | A text, a link, a Button and the end side |
| `fault` | As `default`, with "Server stopped" and the tone `fail` | The mark and the words |
| `opened` | As `default`, the Button "Log" with `expanded: true` | The ink fill |
| `working` | "Import: 40 of 120 files", with `announce: "Import started"` | A text that changes, and the text for a screen reader |
| `atWork` | "Import runs" with the tone `working`, then the other items of `default` | The mark of work that goes on |
| `keys` | As `default`, with a `title` on 3 items, and `keys` and `macKeys` on the Button "Log" | The titles, and the signs of the shortcut |
| `long` | 7 items with long texts | The wrap at 320 px |

## Acceptance

- When only the text of an item changes, a screen reader hears nothing. When `announce` changes, it hears the new text 1 time.
- A Button that changes its text while it has the focus keeps the focus.
- A press on a Button sends `chooseItem` 1 time. A press on a text sends nothing.
- In grey tones, `fault` still says what is wrong.
- At 320 px, no item is hidden and the page has no sideways scroll.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the ground of a bar at the bottom | A: the page colour with a line above. B: the side colour, as the side column (S-1). The component has A, because the mark of the tone `pass` has only 2.85:1 on the side colour in light mode |
| Q-2 | Closed. A Button with `expanded` opens and closes a part of the page. In a quiet bar, the ink fill is a strong sign | K-1 gives the ink fill to each toggle that opens and closes a part. So the open Button has it, as each other toggle |
| Q-3 | Who keeps the bar in view? | A: the page or the [Frame](Frame.md), with a slot at the bottom that comes in its own change. B: the bar itself, with a fixed place. The component has A |
| Q-4 | No rule gives a mark for work that goes on. K-3 has 3 tones, and none of them says it | A: the square mark in the colour of the state working (C-4), only in a StatusBar. B: a mark that moves. C: no mark. The component has A, because M-3 keeps motion for the work of an agent |
| Q-5 | No rule tells how an item shows its shortcut | A: the signs of a Kbd after the text. B: only in the `title`. The component has A, because a `title` does not show for a keyboard |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| StatusBar | component | 1 row at the bottom of an app that shows how its parts are |
| announce | anatomy | The text that a screen reader hears when it changes. A prop of a StatusBar |
| status-items | behaviour | The logic of the Buttons of a StatusBar |
