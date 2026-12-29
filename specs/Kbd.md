---
description: "The spec of the Kbd: the keys of a shortcut as small key signs, with words for a screen reader and other keys on a Mac."
tags: [spec, component]
timestamp: 2026-12-27T17:10:00Z
---

# Kbd

Bottom line: a Kbd shows the keys of 1 shortcut as small key signs. It is a text, not a control. It never listens to a key.

## Purpose

- The user learns a shortcut next to the action that it starts. A page uses it in a list of shortcuts, in a [Tooltip](Tooltip.md) or at the end of a row.
- The page owns the shortcut. The Kbd only shows it.
- Each key is a native `kbd` element. Keys that the user presses together sit next to each other. Keys that the user presses one after the other have `joinText` between them, such as "then".
- A sign such as `⌘` or `↵` has no good name in a screen reader. With `label`, the signs have `aria-hidden="true"`, and a [VisuallyHidden](VisuallyHidden.md) text gives the words, such as "Command K".
- The keys of a Mac can be different. With `macKeys`, the markup holds the 2 sets, and the set for a Mac has the native `hidden` attribute. The behaviour `keySigns` of the core package shows the set of the computer. It uses the same check as the [SearchDialog](SearchDialog.md).
- With no script, the Kbd shows `keys`.
- A control with a shortcut also has `aria-keyshortcuts`. The page or the component that owns the control writes it. Then the Kbd in that control has no `label`, and the control hides it from a screen reader, so the keys are read 1 time. In a Button, the signs have the colour of its label, so they are clear on each fill (C-6).
- The Kbd holds no fixed text. It writes no `style` attribute and no inline event handler.
- Keyboard: none. The Tab key passes over it.

## When to use it

The rule for this section is in [When to use it](README.md#when-to-use-it).

**Purpose:** The keys of a shortcut as small key signs, such as ⌘ K, next to the action that they start.

**Intent:** The user wants to learn which keys do an action, so that they can do it with no pointer.

### Use it when

- A list of shortcuts or the end of a row shows the keys of an action.
- A Mac has other keys for the same action. Set `macKeys`.

### Use something else when

- The user presses it to start the action: use a Button. A Kbd is a text, and it listens to no key.
- The text is a command in a sentence that the user copies: use an InlineCommand.
- The text is a command that the user copies from a code block: use a CopyButton.
- The word is a result, such as "Pass": use a Badge.
- The keys are those of a search window: use the prop `hints` of the SearchDialog. It draws them.

### Lines for the other components

| Component | Heading | Line |
|---|---|---|
| Badge | Use something else when | The text is a key of the keyboard: use a Kbd. |
| InlineCommand | Use something else when | The text is a key that the user presses, not a command to copy: use a Kbd. |

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `span` | `root` | Holds the keys and the words |
| keys | `span` | `keys` | 1 set of keys. With `macKeys`, there are 2 sets |
| sign | `kbd` | `sign` | 1 key |
| join | `span` | `join` | The text of `joinText` between 2 signs |
| words | A VisuallyHidden | The parts of that spec | The text of `label` or `macLabel` |

- The Kbd has no slot.
- The signs of 1 set stay on 1 line. A set does not break in the middle.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `keys` | List of `string`, required | None | The keys, in their order, such as "Ctrl" and "K" |
| `label` | `string` | No value | The words for a screen reader. With no value, it reads the signs |
| `macKeys` | List of `string` | No value | The keys on a Mac, such as "⌘" and "K" |
| `macLabel` | `string` | No value | The words for `macKeys` |
| `joinText` | `string` | No value | The text between 2 keys that the user presses one after the other |

- Core refuses an empty list `keys`, an empty key, and `macKeys` with only 1 of `label` and `macLabel`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | A small label with a 1 px line (L-3, L-4, Q-1) |
| forced colours | The system sets the colours | The edge has the text colour of the system (L-4) |
| print | The page prints | The edge is ink (C-8) |

- The Kbd has no hover, focus or pressed state, because it is not a control.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The sign and the join text |
| `color.line` | `--ui-color-line` | The line | L-4 | The edge of a sign |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The edge of a sign |
| `height.small` | `--ui-height-small` | 21 px | L-3 | The height and the least width of a sign |
| `radius.small` | `--ui-radius-small` | 5 px | L-5 | The corners of a sign |
| `space.3` | `--ui-space-3` | 8 px | L-3 | The padding at the sides, as a small label |
| `space.2` | `--ui-space-2` | 5 px | L-1 | Each side of the join text |
| `space.1` | `--ui-space-1` | 3 px | L-1 | Between 2 signs |
| `font.sans`, `type.small.*` | `--ui-font-sans`, `--ui-type-small-*` | 13 px | T-1, T-2 | The sign and the join text |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `kbd`. The words of `label` give a sign a name (WCAG 1.1.1, 1.3.1) |
| DS-2 | `color.muted` on `color.page`, `color.surface` and `color.side` (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | Kbd and sign are in "Proposed terms". Each other term is in the vocabulary |
| DS-5 | No focus ring, because the Kbd is not a control |
| DS-6 | No target size, because the user cannot press it (L-3) |
| DS-7 | No transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `keys: ["Ctrl", "K"]`, `label: "Control K"` | 2 keys together |
| `mac` | As `default`, with `macKeys: ["⌘", "K"]`, `macLabel: "Command K"` | The 2 sets |
| `oneKey` | `keys: ["Esc"]`, `label: "Escape"` | 1 key |
| `sequence` | `keys: ["G", "S"]`, `joinText: "then"` | 2 keys one after the other |

## Acceptance

- A screen reader gets "Control K" 1 time in `default`. No sign is in its text.
- With a Mac as the computer, `mac` shows only `macKeys` and reads only `macLabel`. With another computer, it shows and reads only `keys` and `label`.
- With no script, `mac` shows `keys`.
- The Tab key passes over each fixture.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | No rule gives the look of a key. The SearchDialog has the same question (Q-4 of that spec) | A: a small label of 21 px with a 1 px line and corners of 5 px (L-3, L-5). B: only the text. The component has A, so the 2 parts look the same |
| Q-2 | The SearchDialog draws its own keys now | A: it keeps them, and a later change moves it to the Kbd. B: the change of the Kbd moves it at once. The spec has A, so the 2 changes do not wait for each other |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| Kbd | component | The keys of 1 shortcut as small key signs. |
| sign | anatomy | 1 key of a Kbd. The vocabulary has the term for a diff line. This adds a second use |
| keySigns | behaviour | The logic that shows the keys of a Mac on a Mac |
