---
description: "The draft spec of the ErrorNote: an error in its place on the page, with the error icon, the word Error, a message and one quiet button."
tags: [spec, component]
timestamp: 2026-12-22T12:54:00Z
---

# ErrorNote

Bottom line: an ErrorNote shows an error at the place where it happened. It has the error icon, the word "Error", a message that says what to do next, and an optional quiet button.

## Purpose

- The user reads what happened and what to do next (K-5).
- Use it for a failure of a view, a run or a request. A wrong value of a form field shows in its [Field](Field.md).
- The ErrorNote has no wash and no coloured ground (K-5, S-3). The icon and the word carry the state.
- The message has 2 parts: what happened, and what the user can do. The prop `detail` adds a fact, such as the time.
- The button starts the next step, for example a new run. It is quiet (K-1).
- The behaviour `error-note` sends `retry` when the user activates the button. The button has the `hidden` attribute until the behaviour binds.
- The ErrorNote sets no live region. A page that adds it after the load puts it in its own region with `role="alert"` (Web Content Accessibility Guidelines (WCAG) 4.1.3).
- The ErrorNote writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the button only.
- Screen reader: it reads the word, the message, the detail and the button. The button has `aria-describedby` with the id of the message.
- In print, the button does not show. The word and the message show.
- The ErrorNote holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | One row between 2 lines |
| icon | An icon with `aria-hidden="true"` | `icon` | `error_circle` at 20 px (M-2) |
| word | `strong` | `word` | The word of the state, from the prop `errorLabel` |
| message | `p` | `message` | What happened and what to do. It starts with the word |
| detail | `p` | `detail` | One more fact, from the prop `detail` |
| button | A quiet [Button](Button.md) | The parts of that spec | The next step |

- The Document Object Model (DOM) order is icon, message, detail, button. The button sits at the end side.
- In a narrow container, the button goes under the text, at the start of the text (Q-3).
- A long message wraps. The icon stays at the first line.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `errorLabel` | `string`, required | None | The word in front of the message, such as "Error" |
| `message` | `string`, required | None | What happened and what the user can do next |
| `detail` | `string` | No value | One more fact, such as the time and the step |
| `buttonLabel` | `string` | No value | The label of the button. With no value, there is no button |

| Event | Payload | When |
|---|---|---|
| `retry` | None | The user activates the button |

- The event is a DOM `CustomEvent` that bubbles. See [Events](README.md#events).
- Core refuses an empty text.

## States

| State | When it applies | Look and rule |
|---|---|---|
| error | Always | The icon and the word in front of the message, with no wash (K-5, S-3) |
| print | The page prints | No button. The icon and the lines are ink (C-8) |

- The states of the button are in its spec (K-2).

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.agent.error` | `--ui-color-agent-error` | The error colour | C-4, K-5 | The icon (Q-2) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The word and the message |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The detail |
| `border.width`, `color.line` | `--ui-border-width`, `--ui-color-line` | 1 px | L-4 | The line above and the line below (Q-1) |
| `space.4` | `--ui-space-4` | 13 px | L-1, L-3 | The padding above and below, and between the icon, the text and the button |
| `space.1` | `--ui-space-1` | 3 px | L-1 | The message to the detail, and the icon to the middle of the first line |
| `size.icon.alone` | `--ui-size-icon-alone` | 20 px | M-1 | The icon (Q-2) |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | All text |
| `type.h4.*`, `type.body.*`, `type.small.*` | `--ui-type-h4-*`, `--ui-type-body-*`, `--ui-type-small-*` | The roles of T-2 | T-2 | The word (weight 500), the message and the detail |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | Native text elements and a native `button`. The word and the icon give the state, so colour is not the only sign (WCAG 1.4.1). `aria-describedby` gives the button its context (WCAG 2.4.6). The message gives the next step (WCAG 3.3.3). The page sets the live region (WCAG 4.1.3) |
| DS-2 | `color.text` on the page: 17.66 and 16.44 to 1. `color.muted` on the page: 6.09 and 5.54 to 1 (C-5). The icon in the error colour on the page: 4.65 and 3.51 to 1, and on the surface 4.29 and 3.22 to 1. It needs 3 to 1 |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms error, errorLabel and label. ErrorNote is a proposal. See [Proposed terms](#proposed-terms) |
| DS-5 | The button has its own 2 px ring in `color.focus` (L-4, K-2) |
| DS-6 | The button is 34 px high (L-3, K-1). This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | The ErrorNote has no transition. The fade of the button stops under reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ errorLabel: "Error.", message: "The run stopped because the database did not answer. Start the run again.", detail: "Step 3 of 5, at 14:02", buttonLabel: "Run again" }` | The full content |
| `messageOnly` | `{ errorLabel: "Error.", message: "The list did not load. Check the network and open the page again." }` | No detail and no button |
| `long` | `{ errorLabel: "Error.", message: "The agent stopped because the 14 files of the weekly report changed after it read them. Accept the new files, then start the run again from step 3.", detail: "Step 3 of 5, at 14:02, on the branch a-branch-with-a-long-name-for-the-weekly-report", buttonLabel: "Start again from step 3" }` | A message that wraps |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `mobile` | As `long`, in a container of 348 px | The button under the text |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | K-5 gives the icon, the word and the message, but no edge and no space. The guide draws a 1 px line above and below, with 13 px | A: the 2 lines and 13 px of the guide. B: a card. Recommended: A, because a line keeps the error quiet |
| Q-2 | M-1 gives an icon the colour of its text, and 16 px next to text of 16 px. The guide draws the icon at 20 px in the error colour | A: 20 px in the error colour, with a line in K-5. B: 16 px in `color.text`. Recommended: A. The colour is a second cue, and the word stays the first |
| Q-3 | No rule gives the layout on a phone. The guide puts the button under the text, with 8 px, and does not show the detail | A: the button under the text, and the detail stays. B: as the guide, with no detail. Recommended: A, because a phone must not lose a fact |
| Q-4 | The full stop after the word "Error": the guide has it. The [CopyButton](CopyButton.md) has `errorLabel` too | A: the page writes the full stop in `errorLabel`. B: the component adds it. Recommended: A, because a component holds no fixed text |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| ErrorNote | component | An error at its place on the page, with its icon, its word, a message and one quiet button |
| message | anatomy | The text of an error: what happened and what the user can do next |
| error-note | behaviour | The logic of the button of an ErrorNote |
