---
description: "The spec of the ToolCallCard: one tool call of an agent, with its input, its output and its state."
tags: [spec]
timestamp: 2026-12-21T20:49:09Z
---

# ToolCallCard

Bottom line: a ToolCallCard shows one tool call of an agent: the tool, its input, its output and its state. A `ProgressLog` row opens to show it.

## Purpose

- The user reads what a tool did in one step of an agent, with its input and its output (A-1).
- A page does not place it alone. It goes in a `ProgressLog`. Its place there follows [ProgressLog](ProgressLog.md) Q-1, which is open.
- The ToolCallCard is one native `div` with `role="group"` and `aria-label` from the prop `tool`. It is not a control.
- The wrench icon `wrench` at 16 px shows in front of the tool, in the colour of the tool text (M-1, M-2).
- The input and the output are in one `dl`. Each block is a `dt` with its label and a `dd` that holds a `pre` element with the text.
- The input is in the mono font (T-1). An output that is code is in the mono font. An output that is not code is in the sans font. The prop `outputIsCode` says which (T-1, Q-7).
- A long input or a long output wraps (Q-3). Each block shows its full text.
- An `AgentState` shows the state of the call (A-2). The ToolCallCard renders it with `live` set to `false`.
- The page sets `live` on one `AgentState` for each task, outside the ToolCallCard.
- The ToolCallCard writes no `style` attribute and no inline event handler.
- Keyboard: the Tab key passes over the group.
- Screen reader: it reads the name of the group, the state in words, then each label with its text. The icon is decoration. The `AgentState` is not a live region here.
- The ToolCallCard holds no fixed text. Each text comes from a prop.

## Anatomy

| Part | Definition |
|---|---|
| icon | The wrench icon at 16 px, in front of the tool, in `color.text` (M-1, M-2) |
| tool | The name of the tool, from the prop `tool` |
| state | The `AgentState` of the call, with `live` set to `false` |
| input | The block with the input of the call: a `dt` with the label from `inputLabel`, and a `dd` with a `pre` element. The text is in the mono font (T-1) |
| output | The block with the output of the call: a `dt` with the label from `outputLabel`, and a `dd` with a `pre` element. It shows only if `output` has a value. It is in the mono font if `outputIsCode` is `true`, else in the sans font (Q-7) |

- The ToolCallCard has no slot. Each text comes from a prop.
- [Q-1](#questions-to-the-owner) gives the ground and the edge of the ToolCallCard and its blocks.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `tool` | `string`, required | None | The name of the tool. It is also the `aria-label` of the group |
| `state` | `working`, `waiting-for-input`, `error` or `done` | None, required | The agent state of the call. It goes to the `AgentState` |
| `stateLabel` | `string`, required | None | The word of the state. It goes to the `AgentState` |
| `input` | `string`, required | None | The input of the call, such as a command or a file name |
| `output` | `string` | No value | The output of the call. A call that works has no output yet. An empty string counts as no value |
| `inputLabel` | `string`, required | None | The label of the input block |
| `outputLabel` | `string` | No value | The label of the output block. Required when `output` has a value |
| `outputIsCode` | `boolean` | `false` | The output is code, so it is in the mono font. When it is `false`, the output is in the sans font. See [Q-7](#questions-to-the-owner) |

- No contract of the core package exists yet. When it merges, the contract wins and this spec changes to match it.
- The core contract adds a prop that says if the output is code (owner answer to Q-7, 2026-12-22). The name `outputIsCode` and its default `false` are proposals of this spec. See [Proposed terms](#proposed-terms).
- The code name of the state waiting for input is `waiting-for-input`. See [AgentState](AgentState.md) Q-2.
- A-1 names the ToolCallCard and gives no content. The prop names are proposals. See [Q-2](#questions-to-the-owner).
- If `output` has a value, `outputLabel` is required. If `outputLabel` is then missing or empty, the check of the props fails.
- The ToolCallCard sends no event.

## States

| State | When it applies | Look and rule |
|---|---|---|
| working | `state` is `working` | The `AgentState` shows the light band (A-2, M-3). The output block is absent |
| waiting for input | `state` is `waiting-for-input` | The `AgentState` shows the mark and the word (A-2, C-4) |
| error | `state` is `error` | The `AgentState` shows the icon and the word. The ToolCallCard has no wash (A-2, K-5) |
| done | `state` is `done` | The `AgentState` shows the mark and the word (A-2, C-4) |

- The 4 states are the agent states of A-2. The ToolCallCard passes them to its `AgentState`.
- The ToolCallCard has none of the control states `hover`, `focus-visible`, `pressed` or `disabled`.

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `font.mono` | `--ui-font-mono` | Fragment Mono | T-1 | The input, and an output with `outputIsCode` set to `true` (Q-7) |
| `type.code.*` | `--ui-type-code-*` | 13 px, line height 26 px, weight 400, letter spacing 0 | T-2 | The text in the mono font |
| `font.sans` | `--ui-font-sans` | The one font for all text | T-1 | The tool, the labels, and an output with `outputIsCode` set to `false` (Q-7). [Q-8](#questions-to-the-owner) asks for the type role of that output |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px, weight 400, letter spacing 0 | T-2 | The tool and the labels. [Q-4](#questions-to-the-owner) |
| `color.text` | `--ui-color-text` | Ink in each mode | C-1, C-2, M-1 | The tool, the icon, the input and the output |
| `color.muted` | `--ui-color-muted` | The muted ink | C-1, C-2 | The labels |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The wrench icon. No token yet (SQ-6): the icon carries its own size |
| `color.line`, `border.width` | `--ui-color-line`, `--ui-border-width` | The line colour, 1 px | L-4 | The edge of a block, as a code block, only if Q-1 gives option A |
| `radius.control` | `--ui-radius-control` | 8 px | L-5 | The corners of a block, as a code block, only if Q-1 gives option A |
| `color.surface` | `--ui-color-surface` | The card ground | K-6, C-1, C-2 | The fill of the ToolCallCard, only if Q-1 gives option B |
| `space.5` | `--ui-space-5` | 21 px | K-6, L-1 | The padding of the ToolCallCard, only if Q-1 gives option B |
| `radius.large` | `--ui-radius-large` | 13 px | K-6, L-5 | The corners of the ToolCallCard, only if Q-1 gives option B |
| No path: [Q-5](#questions-to-the-owner) | None | Open: Q-5 | K-6, L-3 | The gap between the parts |
| `space.4` | `--ui-space-4` | 13 px | L-3 | The padding of a block: the padding of a code block, the padding P of a control (Q-6) |

- The ToolCallCard has no motion token of its own. The light band belongs to the `AgentState`.

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | One native `div` with `role="group"` and `aria-label` from the prop `tool`. The blocks are one `dl`, with a `dt` and a `dd` for each block. Each `dd` holds a `pre`. The `AgentState` has `live` set to `false` and gives the state in words, so colour is never the only sign. The icon has `aria-hidden="true"`. A long block wraps, so no block scrolls and no block takes the focus (Q-3) |
| DS-2 | `color.text` on `color.page` and on `color.surface` needs 4.5:1: 17.66 and 16.29 to 1 in light mode, 16.44 and 15.12 to 1 in dark mode (C-5). `color.muted` on `color.page`: 6.09 to 1 in light mode and 5.54 to 1 in dark mode (C-5). `color.muted` on `color.surface`: 5.62 to 1 in light mode and 5.10 to 1 in dark mode (C-5). The pairs of the `AgentState` are in its spec |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms working, waiting for input, error, done, label, slot, fixture, AgentState and ProgressLog. The names of the anatomy and the prop name `outputIsCode` are proposals, because A-1 gives no anatomy |
| DS-5 | Not a control. The ToolCallCard is not in the tab order, so it has no focus ring. A long block wraps and does not take the focus (Q-3) |
| DS-6 | Not a control. The ToolCallCard has no target size |
| DS-7 | The light band of the `AgentState` stops under reduced motion (M-5). The ToolCallCard has no other transition |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `tool: "Read file"`, `state: "done"`, `stateLabel: "Done"`, `input: "src/example.ts"`, `inputLabel: "Input"`, `output: "42 lines"`, `outputLabel: "Output"` | A finished call with its output |
| `working` | `tool: "Read file"`, `state: "working"`, `stateLabel: "Working"`, `input: "src/example.ts"`, `inputLabel: "Input"`, and no `output` and no `outputLabel` | A call with no output yet, with the light band |
| `error` | `tool: "Read file"`, `state: "error"`, `stateLabel: "Error"`, `input: "src/example.ts"`, `inputLabel: "Input"`, `output: "The file does not exist"`, `outputLabel: "Output"` | A failed call, with no wash |
| `long` | `tool: "Read file"`, `state: "done"`, `stateLabel: "Done"`, `inputLabel: "Input"`, `outputLabel: "Output"`. `input` is `"src/"`, then `"example/"` 14 times, then `"a.ts"`: 120 characters. `output` is the 10 lines `"Line 1"` to `"Line 10"`, joined with `"\n"` | Long blocks. Each block wraps and shows its full text (Q-3) |

- The text of the fixtures is neutral, such as "Read file".
- No fixture sets `outputIsCode`, so each output of the fixtures is in the sans font (Q-7).

This case is not a fixture of the core contract. A story or a test sets it.

| Case | Props | Shows |
|---|---|---|
| `code` | The props of `default`, with `output: "const total = 42;"` and `outputIsCode: true` | An output that is code, in the mono font (Q-7) |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | A-5 lists the cards: `ChangePreview`, `ReviewPanel` and `TaskCard`. The ToolCallCard is not on the list, and the `ProgressLog` has no fill and no border | A: no fill and no border for the ToolCallCard. Each block has a 1 px line in `color.line`, as a code block (L-4). B: a card of K-6: the surface ground, a padding of 21 px, 13 px corners, no border |
| Q-2 | A-1 gives the ToolCallCard no content. The props are those of the import source, with names of the vocabulary | A: keep the 8 props above. B: the owner names the content |
| Q-3 | Closed. No rule says what a long input or a long output does | Owner answer, 2026-12-22: option A. The block wraps |
| Q-4 | No rule gives the type role of the tool and the labels | A: Small of T-2. B: Label of T-2, uppercase |
| Q-5 | No rule gives the gap between the parts of a ToolCallCard: the icon, the tool, the state and the blocks | A: 13 px (`space.4`), as the gap between blocks of a card (K-6). B: 8 px (`space.3`), 1 step in of a control (L-3) |
| Q-6 | Closed. No rule gives the padding of a block | Owner answer, 2026-12-22: option A. 13 px (`space.4`), the padding P of a control (L-3) |
| Q-7 | Closed. T-1 gives the mono font to code only: file names, commands and diffs. No rule gives the font of an output that is not code, such as a count of lines | Owner answer, 2026-12-22: option B. An output that is not code is in the sans font. An output that is code is in the mono font. A new prop says which |
| Q-8 | Q-7 puts an output that is not code in the sans font. No rule gives the type role of that output | A: Small of T-2 (`type.small.*`), 13 px, the size of the code role. B: Body of T-2 (`type.body.*`), 16 px |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| tool | anatomy | The name of the tool that a ToolCallCard shows |
| input | anatomy | The block of a ToolCallCard with the input of the call |
| output | anatomy | The block of a ToolCallCard with the output of the call |
| outputIsCode | anatomy | The prop of a ToolCallCard that says if the output is code. Code is in the mono font, other text in the sans font (T-1) |
