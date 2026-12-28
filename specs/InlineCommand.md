---
description: "The spec of the InlineCommand: a command in a sentence that the user copies with one press."
tags: [spec, component]
timestamp: 2026-12-28T02:02:50Z
---

# InlineCommand

Bottom line: an InlineCommand is a short command in a sentence. A press copies it, and the command shows that the copy worked.

## Purpose

- The user reads "run `make check`" and copies the command with 1 press. The sentence stays a sentence.
- It is a component, because a [CopyButton](CopyButton.md) needs a code block and takes a row of its own.
- The root is a native `button` in the line of the text. The command is its visible text.
- It uses the behaviour `copy` of the core package, as the CopyButton. So the 2 parts have 1 rule for the clipboard, the fault and the delay of 1500 ms.
- The copied text is the value of `command`, with no space at its ends.
- After a good copy, the `checkmark` icon shows after the command for 1500 ms. A live region reads `done`.
- When the browser refuses the copy, the text of `errorLabel` and `error` shows after the command until the next press. A press that does nothing and says nothing is a fault (WCAG 4.1.3). The site has this fault.
- A command can be copied only if it works as it is. So `command` has no part that the reader must replace, such as `<name>`. Such a text is code in a line, not an InlineCommand.
- Before the behaviour binds and with no script, the root is a `code` element, so the reader sees no control that does nothing. The server writes the `code` element, and the behaviour puts the button in its place.
- The InlineCommand holds no fixed text. It writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the command. Enter and Space copy it. The focus stays.
- Screen reader: it reads `label`, then the command, such as "Copy make check". The name holds the visible text (WCAG 2.5.3).

## When to use it

**Purpose:** A short command in a sentence that the user copies with one press.

**Intent:** The user reads a text and wants to run the command that it names.

### Use it when

- A sentence, a list item or a cell names a command of 1 line that works as it is.

### Use something else when

- The command is the main point of the step, has 2 lines or more, or is longer than 40 characters: use a CopyButton with a code block.
- The code is a name, such as a file or a prop: use `code`.
- The press starts an action: use a Button.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `button` with `type="button"` | `root` | The command in the line of the text |
| label | A [VisuallyHidden](VisuallyHidden.md) | The parts of that spec | The text of `label` before the command |
| command | `code` | `command` | The visible text |
| icon | An icon with `aria-hidden="true"` | `icon` | `checkmark` after a good copy, `error_circle` after a fault (M-2) |
| result | `span` | `result` | The text of a fault. It does not show after a good copy |
| live region | `span` with `aria-live="polite"` | `live` | Reads the result |

- The InlineCommand has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `command` | `string`, required | None | The command. It is the visible text and the copied text |
| `label` | `string`, required | None | The word before the command for a screen reader, such as "Copy" |
| `done` | `string`, required | None | The text of a good copy for a screen reader, such as "Copied" |
| `error` | `string`, required | None | The text of a fault. It tells the user what to do (K-5) |
| `errorLabel` | `string`, required | None | The word before `error`, such as "Error" (K-5) |

- The texts have the names of the props of the CopyButton, so a page gives the same 4 texts to each.
- Core refuses an empty text, and a `command` with a line break.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | At rest | Code in a line: the font of the text, italics and the colour of an option, with a dotted line under it (T-1, C-11, Q-1) |
| hover | The pointer is on it | The line changes to the strong edge, and the pointer is `copy` (K-11, M-3) |
| focus-visible | It has the keyboard focus | The 2 px ring, with corners of 5 px (L-4, L-5) |
| done | The copy worked | The `checkmark` icon after the command for 1500 ms (M-2) |
| error | The copy failed | The `error_circle` icon, `errorLabel` and `error` after the command (K-5) |
| print | The page prints | Code in a line with no dotted line (C-8) |

- The dotted line is not the seal line of a Link (K-11), so a reader does not take the command for a link.
- A long command wraps in the sentence. Then the page does not scroll to the side at 320 px.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.code.option` | `--ui-color-code-option` | C-11 gives each mode | C-11, T-1 | The command |
| `color.subtle` | `--ui-color-subtle` | The control edge | L-4 | The dotted line. It is the sign of the control, so it has 3:1 or more |
| `color.strong` | `--ui-color-strong` | The strong edge | K-11, L-4 | The dotted line on hover |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2 | The icon and the text of a fault |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The dotted line |
| `space.1` | `--ui-space-1` | 3 px | K-11 | From the text to the dotted line |
| `space.2` | `--ui-space-2` | 5 px | L-1 | From the command to the icon |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The icon. No token yet (SQ-6): the icon carries its own size |
| `radius.small` | `--ui-radius-small` | 5 px | L-5 | The corners of the focus ring |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fade of the line |

- The command takes the font, the size and the line height of its sentence, so the style sets none.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `button`. Its name starts with `label` and holds the visible command (WCAG 2.5.3, 4.1.2). A live region reads the result (WCAG 4.1.3) |
| DS-2 | `color.code.option` on `color.page`, `color.surface` and `color.side` (C-11). `color.subtle` on the page and the surface with 3:1 or more (WCAG 1.4.11) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | InlineCommand is in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | The root has the 2 px ring |
| DS-6 | It is a target in a sentence, so WCAG 2.5.8 gives no least size |
| DS-7 | The fade of the line stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `command: "make check"`, `label: "Copy"`, `done: "Copied"`, `error: "Select the text"`, `errorLabel: "Error"` | A command in a sentence |
| `long` | As `default`, with a command of 40 characters | The wrap at 320 px |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `copied` | As `default`, after a press | The check mark, and "Copied" in the live region |
| `writeRefused` | As `default`. The test makes the write fail | "Error: Select the text" until the next press |
| `noScript` | As `default`, with no script | A `code` element and no button |

## Acceptance

- After a press, the clipboard holds `make check` with no space at its ends and no word of `label`.
- 2 presses, one directly after the other, show the result for the full 1500 ms after the second press.
- The sentence has the same height at rest and after a good copy.
- The axe check finds no violation in each case.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. The owner asked: "all invocable command must be a code block able to copy" (2026-12-28). A command in a sentence is not a block. The site made it a button with a dotted line | Owner answer, 2026-12-28: "Accept all". A dotted line of 1 px in the control colour |
| Q-2 | Closed. The icon after a good copy moves the words after the command | Owner answer, 2026-12-28: "Accept all". The icon is over the space after the command, so nothing moves |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| InlineCommand | component | A command in a sentence that the user copies with one press |
