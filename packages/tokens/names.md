---
description: "The semantic token names of @odere-pro/ui-components-kit-tokens: one row for each semantic path of tokens.json, with its role."
tags: [tokens, names]
timestamp: 2026-12-22T00:22:31Z
---

# Token names

Bottom line: this table is the contract for the other packages. A test checks that it has one row for each semantic token of `tokens.json`, and no other row.

## Names

| Path | Role |
|---|---|
| `color.page` | The page |
| `color.surface` | Cards and panels |
| `color.side` | Side columns |
| `color.mesh-spot` | The worst-case spot of the mesh: the contrast reference for text on the mesh. Not a fill |
| `color.mesh.ink` | The first ink field of the mesh: ink at 10%. S-2 |
| `color.mesh.ink-soft` | The second ink field of the mesh: ink at 5%. S-2 |
| `color.mesh.seal` | The warm field of the mesh: the seal at 12% or 16%. S-2, C-9 |
| `color.chart-context` | Bars and lines of context in a chart: 45% of the text colour, K-9 |
| `color.text` | Text and headings |
| `color.muted` | Secondary text, labels, the lead |
| `color.subtle` | The control edge and icons. Not for text |
| `color.line` | Dividers. Decoration only |
| `color.seal` | The one accent: a fill, the focus ring or one mark. Not for text |
| `color.on-seal` | Text on a seal fill |
| `color.scrim` | The flat layer between the page and an open dialog. C-10 |
| `color.track` | The dots of the track of a dotted ProgressBar |
| `color.agent.working` | The colour of the state working |
| `color.agent.working-wash` | The wash of the state working |
| `color.agent.waiting-for-input` | The colour of the state waiting for input |
| `color.agent.waiting-for-input-wash` | The wash of the state waiting for input |
| `color.agent.error` | The colour of the state error |
| `color.agent.error-wash` | The wash of the state error |
| `color.agent.done` | The colour of the state done |
| `color.agent.done-wash` | The wash of the state done |
| `space.1` | 3 px, L-1 |
| `space.2` | 5 px, L-1 |
| `space.3` | 8 px, L-1 |
| `space.4` | 13 px, L-1 |
| `space.5` | 21 px, L-1 |
| `space.6` | 34 px, L-1 |
| `space.7` | 55 px, L-1 |
| `space.8` | 89 px, L-1 |
| `space.9` | 144 px, L-1 |
| `radius.small` | 5 px. Badge, tag. L-5 |
| `radius.control` | 8 px. Button, field, select, code block. L-5 |
| `radius.large` | 13 px. Large control, card, popover, picture. L-5 |
| `radius.dialog` | 21 px. Dialog, sheet. L-5 |
| `height.small` | 21 px. Badge, tag. L-3 |
| `height.control` | 34 px. Button, field, select. L-3 |
| `height.large` | 55 px. Touch button, list row. L-3 |
| `border.width` | 1 px. Each border. L-4 |
| `width.dialog` | 420 px. The least width of a dialog from 880 px. K-8 |
| `width.text` | 100%. The largest width of a line of body text: the full width of its content. A page can set `var(--ui-width-measure)`. L-2, T-2 |
| `width.measure` | 672 px. The largest width of a lead, the text of a dialog and a toast. L-2 |
| `focus.width` | 2 px. The outline of the focus ring. L-4 |
| `focus.offset` | 2 px. The offset of the focus ring. L-4 |
| `shadow.soft` | 8 px down, 21 px blur, 12% black. Menu, toast. L-4 |
| `shadow.dialog` | 13 px down, 34 px blur, 16% black. Dialog. L-4 |
| `duration.hover` | 150 ms. The hover fade. M-3 |
| `duration.enter` | 200 ms. New content. M-3 |
| `duration.menu` | 450 ms. Menus and popovers. M-3 |
| `duration.working` | 2 s for each pass. Working text. M-3 |
| `aura.motion` | 5 s. Then the agent aura stands still. A-4 |
| `aura.width` | 2 px. The edge of the agent aura. A-4 |
| `aura.rest` | 72%. The strength of the pulse at rest. A-4 |
| `aura.seal` | 52%. The strength of the seal in the pulse. A-4 |
| `aura.working` | 78%. The strength of the working blue in the pulse. A-4 |
| `aura.blur` | 21 px. The blur of the pulse. A-4 |
| `easing.hover` | The curve of the hover fade. M-3 |
| `easing.enter` | The curve of new content. M-3 |
| `easing.menu` | The curve of a menu, with a small overshoot. M-3 |
| `easing.working` | Linear. Working text. M-3 |
| `color.fill.quiet` | The quiet fill: ink at 7% of its ground. K-1 |
| `color.fill.quiet-hover` | The quiet fill on hover: ink at 11%. K-2 |
| `color.fill.quiet-pressed` | The quiet fill when pressed: ink at 15%. K-2 |
| `color.focus` | The focus ring: the seal. L-4 |
| `color.strong` | The strong edge of the selected item: the text colour. L-4 |
| `size.row.comfortable` | A table row: 55 px. K-7 |
| `size.row.compact` | A compact table row: 34 px. K-7 |
| `font.sans` | The font of all text: Geist. T-1 |
| `font.mono` | The font of code only: Fragment Mono. T-1 |
| `type.display.size` | The size of the Display role: 110 px. T-2 |
| `type.display.line-height` | The line height of the Display role: 110 px. T-2 |
| `type.display.weight` | The weight of the Display role: 300. T-2 |
| `type.display.letter-spacing` | The letter spacing of the Display role: -0.04em. T-2 |
| `type.h1.size` | The size of the H1 role: 68 px. T-2 |
| `type.h1.line-height` | The line height of the H1 role: 78 px. T-2 |
| `type.h1.weight` | The weight of the H1 role: 500. T-2 |
| `type.h1.letter-spacing` | The letter spacing of the H1 role: -0.02em. T-2 |
| `type.h2.size` | The size of the H2 role: 42 px. T-2 |
| `type.h2.line-height` | The line height of the H2 role: 48 px. T-2 |
| `type.h2.weight` | The weight of the H2 role: 500. T-2 |
| `type.h2.letter-spacing` | The letter spacing of the H2 role: -0.02em. T-2 |
| `type.h3.size` | The size of the H3 role: 26 px. T-2 |
| `type.h3.line-height` | The line height of the H3 role: 30 px. T-2 |
| `type.h3.weight` | The weight of the H3 role: 500. T-2 |
| `type.h3.letter-spacing` | The letter spacing of the H3 role: -0.015em. T-2 |
| `type.h4.size` | The size of the H4 role: 16 px. T-2 |
| `type.h4.line-height` | The line height of the H4 role: 26 px. T-2 |
| `type.h4.weight` | The weight of the H4 role: 500. T-2 |
| `type.h4.letter-spacing` | The letter spacing of the H4 role: 0. T-2 |
| `type.title.size` | The size of the Title role: 42 px. T-2 |
| `type.title.line-height` | The line height of the Title role: 42 px. T-2 |
| `type.title.weight` | The weight of the Title role: 300. T-2 |
| `type.title.letter-spacing` | The letter spacing of the Title role: -0.04em. T-2 |
| `type.figure.size` | The size of the Figure role: 42 px. T-2 |
| `type.figure.line-height` | The line height of the Figure role: 42 px. T-2 |
| `type.figure.weight` | The weight of the Figure role: 300. T-2 |
| `type.figure.letter-spacing` | The letter spacing of the Figure role: -0.02em. T-2 |
| `type.lead.size` | The size of the Lead role: 26 px. T-2 |
| `type.lead.line-height` | The line height of the Lead role: 42 px. T-2 |
| `type.lead.weight` | The weight of the Lead role: 300. T-2 |
| `type.lead.letter-spacing` | The letter spacing of the Lead role: 0. T-2 |
| `type.body.size` | The size of the Body role: 16 px. T-2 |
| `type.body.line-height` | The line height of the Body role: 26 px. T-2 |
| `type.body.weight` | The weight of the Body role: 400. T-2 |
| `type.body.letter-spacing` | The letter spacing of the Body role: 0. T-2 |
| `type.small.size` | The size of the Small role: 13 px. T-2 |
| `type.small.line-height` | The line height of the Small role: 21 px. T-2 |
| `type.small.weight` | The weight of the Small role: 400. T-2 |
| `type.small.letter-spacing` | The letter spacing of the Small role: 0. T-2 |
| `type.label.size` | The size of the Label role: 13 px. T-2 |
| `type.label.line-height` | The line height of the Label role: 21 px. T-2 |
| `type.label.weight` | The weight of the Label role: 500. T-2 |
| `type.label.letter-spacing` | The letter spacing of the Label role: 0.08em. T-2 |
| `type.button.size` | The size of the Button role: 16 px. T-2 |
| `type.button.line-height` | The line height of the Button role: 26 px. T-2 |
| `type.button.weight` | The weight of the Button role: 450. T-2 |
| `type.button.letter-spacing` | The letter spacing of the Button role: 0. T-2 |
| `type.code.size` | The size of the Code role: 13 px. T-2 |
| `type.code.line-height` | The line height of the Code role: 26 px. T-2 |
| `type.code.weight` | The weight of the Code role: 400. T-2 |
| `type.code.letter-spacing` | The letter spacing of the Code role: 0. T-2 |
| `color.series.1` | Chart series 1, indigo: a mark, not text. C-7 |
| `color.series.2` | Chart series 2, cyan: a mark, not text. C-7 |
| `color.series.3` | Chart series 3, teal: a mark, not text. C-7 |
| `color.series.4` | Chart series 4, green: a mark, not text. C-7 |
| `color.series.5` | Chart series 5, sand: a mark, not text. C-7 |
| `color.series.6` | Chart series 6, rose: a mark, not text. C-7 |
| `color.code.option` | An option of a command in a code block, and code in a sentence. C-11 |
| `color.code.name` | A key, a keyword or the name of a variable in a code block. C-11 |
| `color.code.string` | A string or a value in a code block. C-11 |
| `color.code.comment` | A comment in a code block. C-11 |
| `distance.enter` | How far new content rises: 10 px. M-3 |
| `distance.menu` | How much lower a menu starts: 6 px. M-3 |
| `scale.menu` | The size a menu grows from: 0.92. M-3 |
| `side.left` | The width of the left side column at the start, from 0 (the least width) to 1 (the largest width): 0.5. S-6 |
| `side.right` | The width of the right side column at the start, from 0 to 1: 0.65. S-6 |
| `side.now.left` | The width now of a left side column that the user can change, from 0 to 1. It starts at `side.left`, and a script changes its variable. S-6 |
| `side.now.right` | The width now of a right side column that the user can change, from 0 to 1. It starts at `side.right`, and a script changes its variable. S-6 |
