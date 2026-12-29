---
description: "The spec of the Disclosure: a short label that opens and closes 1 block of content in the page."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# Disclosure

Bottom line: a Disclosure hides 1 block of content behind a short label. A press on the label shows the block in the page, and a second press hides it.

## Purpose

- The page keeps a detail that few users need, such as how a value was found, out of the way.
- It is a native `details` with a `summary`. It works with no script, and the browser finds a text in a closed block when the user searches the page.
- The Disclosure has no script and sends no event of its own. The page listens to the native `toggle` event. That event does not bubble.
- The native attribute `name` goes to the root (see [Attributes of the root](README.md#attributes-of-the-root)). Disclosures with the same `name` have 1 open block at a time.
- The Disclosure holds no fixed text. It writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the label. Enter and Space open and close the block. The focus stays on the label.
- Screen reader: it reads the label and if the block is open. The native element gives the 2.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** A short label that shows and hides 1 block of more detail, in its place in the page.

**Intent:** The user wants to read the main point first, and the detail only when they need it.

### Use it when

- A detail that few users need takes much space, such as how a value was found.
- A page has a list of questions, and each answer opens under its question. Give each Disclosure the same `name`, and 1 answer is open at a time.

### Use something else when

- Each user needs the text, or it holds the only place of an action: show it on the page.
- The text is an error: use an ErrorNote.
- The content opens on top of the page, next to its control: use a Popover.
- The label opens a list of actions: use a Menu.
- The block holds the steps of an agent: use a ProgressLog.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| Popover | Use something else when | The content can open in its place in the page and push the text down: use a Disclosure. |
| ProgressLog | Use something else when | The block has no steps of an agent, only more detail: use a Disclosure. |
| Tabs | Use something else when | There is only 1 block of more detail: use a Disclosure. |
| PartMenu | Use something else when | The block holds more than a list of the sections of a part: use a Disclosure. |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `details` | `root` | Holds the label and the block |
| trigger | `summary` | `trigger` | The label and the chevron. It is as wide as its content |
| chevron | An icon with `aria-hidden="true"` | `chevron` | `chevron_right` at 16 px (M-1, M-2). It points down while the block is open |
| content | `div` | `content` | The default slot |

- A long label wraps. The chevron stays at the first line.
- From right to left, the chevron points to the left while the block is closed.
- The style removes the native triangle of the `summary` in each browser.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible text of the trigger |
| `open` | `boolean` | `false` | The block shows at the start. After the first render, the native element owns the state |

- Core refuses an empty `label`.
- Svelte: `open` can be bound. React: the page reads `event.currentTarget.open` in `onToggle`.
- The `summary` holds no heading, because some screen readers then lose the heading. A section with a title that must be in the outline is a [Section](Section.md), with a Disclosure in it.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | The trigger has the look of a quiet button (K-1) |
| open | `open` is on, or the user opened it | The trigger has the ink fill of a toggle, with the label and the chevron in the page colour (K-1, Q-1). The content is 13 px below it |
| hover | The pointer is on a closed trigger | Ink at 11% (K-2). An open trigger does not change |
| held | The user holds a closed trigger | Ink at 15% (K-2) |
| focus-visible | The trigger has the keyboard focus | The 2 px ring, 2 px outside the edge (K-2, L-4) |
| print | The page prints | A closed block stays closed (C-8, Q-3). The chevron stays |

- The block opens and closes at once, with no motion, because M-3 gives none for it.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.fill.quiet`, `color.fill.quiet-hover`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-hover`, `--ui-color-fill-quiet-pressed` | Ink at 7%, 11% and 15% | K-1, K-2 | The closed trigger |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The label of a closed trigger, and the ink fill of an open one |
| `color.page` | `--ui-color-page` | The page ground | C-1, C-2, K-1 | The label and the chevron of an open trigger |
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The chevron of a closed trigger |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `height.control` | `--ui-height-control` | 34 px | K-1, L-3 | The least height of the trigger |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | The least height of the trigger on a touch screen |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of the trigger |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The transparent edge of the trigger |
| `space.4` | `--ui-space-4` | 13 px | K-1, L-3 | The padding at the sides of the trigger, and from the trigger to the content |
| `space.3` | `--ui-space-3` | 8 px | K-1 | The chevron to the label |
| `font.sans`, `type.button.*` | `--ui-font-sans`, `--ui-type-button-*` | 16 px, weight 450 | T-1, T-2, K-1 | The label |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fill of the trigger |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `details` and `summary` (WCAG 2.1.1, 4.1.2) |
| DS-2 | `color.text` and `color.muted` on the quiet fill, and `color.page` on `color.text` (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Disclosure is in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | The trigger has the 2 px ring |
| DS-6 | The trigger is 34 px high or more, and 55 px or more on a touch screen (WCAG 2.5.8) |
| DS-7 | The fade of the fill stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "How the total is counted"` | The closed block |
| `open` | As `default`, `open: true` | The open block |
| `long` | A label of 90 characters | The wrap at 320 px |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `group` | 3 Disclosures with the same `name` | 1 open block at a time |
| `keyboard` | As `default` | Enter and Space open and close, and the focus stays |

## Acceptance

- Enter and Space open and close the block, and the focus stays on the trigger.
- With no script, a press on the trigger opens the block.
- A control in a closed block gets no focus with the Tab key.
- An open trigger has the ink fill in light mode, in dark mode and in print. In forced colours, it has the system colours of a selected text.
- Safari, Chromium and Firefox show 1 chevron and no native triangle.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. Does the trigger of a Disclosure have the ink fill of a toggle while the block is open? | Owner answer, 2026-12-28: "Accept all", for the PartMenu, which has the same trigger. Yes, the ink fill (K-1) |
| Q-2 | Closed. No rule gives the space from the trigger to its content | Owner answer, 2026-12-28: "Accept all", for the PartMenu, which has the same trigger. 13 px, the gap of the blocks of a card (K-6) |
| Q-3 | No rule tells if a closed block prints | A: it stays closed, so the paper shows what the screen shows. B: each block prints open. The component has A |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Disclosure | component | A label that opens and closes 1 block of content in the page |
