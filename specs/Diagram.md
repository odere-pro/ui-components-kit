---
description: "The spec of the Diagram: an SVG drawing that takes the colours of the mode, with an optional caption under it."
tags: [spec, component]
timestamp: 2026-12-26T02:00:00Z
---

# Diagram

Bottom line: a Diagram shows an SVG drawing in a Figure and gives each colour of the drawing a role, so the drawing follows the light, the dark and the print mode.

## Purpose

- A Diagram shows how parts work together, with boxes, lines and words. A document page uses it for an architecture or a flow.
- The author draws 1 SVG with fixed colours. The Diagram changes each colour to a role of C-11, and the style gives the role its value in each mode.
- `colours` tells which role each colour of the source has. The case of the letters does not matter. A colour with no role stops the build, so no light box stays in the dark mode.
- An entry of `colours` that the drawing does not use has no effect. So 1 map can serve many drawings.
- The value `none` of a fill or a stroke stays. A drawing with no fill on its root gets the role `text`, so no word is black in the dark mode.
- Core reads the SVG into a tree of plain data. Each library draws the tree element by element. No step makes an HTML string, so a page with a strict security policy can use it.
- Core permits a list of elements and attributes only. It refuses a script, a style, an event handler, a link and an address of another file.
- Each id of the drawing becomes the id of the part and a number, and each use of it changes too. So 2 drawings on a page do not share an arrow.
- Core leaves out each `font-family` of the SVG, because the words use the font of C-11.
- Core refuses a `DOCTYPE`, a `CDATA` part and each attribute with a prefix, such as `xml:space`. Save the drawing as a plain SVG.
- The drawing has the role `img`. Its name is the `aria-label` of the SVG, or else its `title`. Core refuses a drawing with no name.
- The drawing takes the full width of its parent and keeps its ratio. Core refuses a drawing with no `viewBox` of 4 numbers.
- The Diagram renders a [Figure](Figure.md) as its root. The caption, its look and its id are those of the Figure.
- Keyboard: the Diagram is not a control. It takes no focus, and Tab moves past it.
- With forced colours, the roles `ground`, `raised` and each wash have the ground of the system. Each other fill and each line has the text colour of the system. So give a box with words 1 of the first roles.

## Anatomy

| Part | Definition |
|---|---|
| drawing | The inline `svg`, with the role `img` |
| caption | The text under the drawing, from the prop `caption`. The Figure renders it |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `svg` | `string` | None. Required | The text of the SVG file |
| `colours` | A map of a colour to `text`, `muted`, `line`, `ground`, `raised`, `pass`, `fail`, `model`, `pass-wash`, `fail-wash` or `model-wash` | None. Required | The role of each colour that the SVG uses |
| `caption` | `string` | No value | The text under the drawing. With no value, there is no `figcaption` |

## States

| State | When it applies | Look and rule |
|---|---|---|
| None | The Diagram is not a control, so it has no `hover`, `focus-visible` or `disabled` state | No change (C-11) |
| dark mode and light mode | The mode of the page changes | Each role takes its value of the mode (C-11) |
| print mode | The page prints | Each role has its light value (C-8, C-11) |

## Tokens

The style reads only `--ui-*` variables.

| Token path | Variable | Rule | Use |
|---|---|---|---|
| `color.diagram.text` | `--ui-color-diagram-text` | C-11 | Names and values |
| `color.diagram.muted` | `--ui-color-diagram-muted` | C-11 | Notes, arrows and the lines between boxes |
| `color.diagram.line` | `--ui-color-diagram-line` | C-11 | The edge of a plain box and a helper line |
| `color.diagram.ground` | `--ui-color-diagram-ground` | C-11 | The ground of the drawing |
| `color.diagram.raised` | `--ui-color-diagram-raised` | C-11 | A plain box |
| `color.diagram.pass` | `--ui-color-diagram-pass` | C-11 | The edge of a part that works |
| `color.diagram.fail` | `--ui-color-diagram-fail` | C-11 | The edge, the arrow or the words of a part that fails |
| `color.diagram.model` | `--ui-color-diagram-model` | C-11 | The edge of a part that an AI model does |
| `color.diagram.pass-wash` | `--ui-color-diagram-pass-wash` | C-11 | The box of a part that works |
| `color.diagram.fail-wash` | `--ui-color-diagram-fail-wash` | C-11 | The box of a part that fails |
| `color.diagram.model-wash` | `--ui-color-diagram-model-wash` | C-11 | The box of a part that an AI model does |
| `font.diagram` | `--ui-font-diagram` | C-11 | The font of the words |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `figure` and an inline `svg` with the role `img` and a name. Not focusable |
| DS-2 | Text and muted text on the ground and on the raised box have 4.5:1 or more. C-11 names the pairs on a wash that have less |
| DS-3 | The style reads only the variables of the section "Tokens". It holds no raw colour or font |
| DS-4 | The spec uses the terms Diagram, Figure, caption, ground, line and fixture |
| DS-5 | Not a control. The Diagram has no focus ring |
| DS-6 | Not a control. The Diagram has no target size |
| DS-7 | The Diagram has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `svg`: 2 boxes with an arrow, `colours`: 1 colour for each role, `caption: "Figure 1: the steps of one order."` | A drawing with a caption |
| `noCaption` | The same `svg` and `colours` | No `figcaption` |
| `roles` | `svg`: 3 boxes, an arrow for a failure and a note, `caption: "Figure 2: the colour of each role."` | Each role except `raised`, which `default` shows |

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. K-10 says that a picture keeps its own tones in both modes. A drawing with a white ground is too bright on a dark page | Owner answer, 2026-12-26: a drawing follows the mode, with the colours of the first site that used it (C-11) |
