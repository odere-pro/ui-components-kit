---
description: "The spec of the AgentAura: a line and a soft light around a control while an agent works on it, with the words of the state for a screen reader."
tags: [spec, component]
timestamp: 2026-12-23T10:53:36Z
---

# AgentAura

Bottom line: an AgentAura shows a line and a soft light around a control while an agent works on it. It gives the words of the state to a screen reader. It never goes around a part that only shows data.

## Purpose

- The user sees which control an agent works on, such as a [Button](Button.md), a [Field](Field.md) or a [Select](Select.md) (A-4). A control starts an action or takes a value.
- Do not put an AgentAura around a part that shows data, such as a [Card](Card.md), a [Table](Table.md), a chart, a text or a [Section](Section.md). Use an [AgentState](AgentState.md) or an [AgentLine](AgentLine.md) there.
- The control is the content of the AgentAura. It keeps its own markup, its name and its keyboard use.
- To use it, put the control in an AgentAura and call `aura.setWorking(root, text)` of the core package when the agent starts. With `undefined`, the aura stops. The attribute `data-working` on the root is the one state, so a script can also add and remove it.
- The [Composer](Composer.md) has the same aura on its box, from the same style and the same `data-working`. `compose.setWorking` calls `aura.setWorking`. Do not put an AgentAura around it.
- In a [Dialog](Dialog.md) or a [Popover](Popover.md), put the AgentAura around a control in it, not around the part itself. An open Dialog is not in the place of its AgentAura.
- The aura is not enough for the state (A-4). Put the words where the user sees them too: in the label of the button, in the help text of the field or in a line near it.
- The space of the control is the same with the aura and with no aura, so the page does not move when the agent starts. The style draws the aura outside the part. The aura never makes a page wider, also around a part that is as wide as the page.
- A parent that cuts its overflow also cuts the aura. The light needs about 34 px of space on each side, and the line needs 2 px, or 10 px around a part with no edge. The scroll box of a [Table](Table.md) makes 21 px of that space while an aura works in one of its cells (Q-30 of the Table). The light fades out over the rest.
- Keyboard: the AgentAura is not a control. The Tab key goes to its content.
- Screen reader: a status region (Web Content Accessibility Guidelines (WCAG) 4.1.3) reads the words when a script starts the state.
- In print and in forced colours, there is no aura. The words carry the state.
- The AgentAura holds no fixed text. Its markup has no `style` attribute and no inline event handler. The behaviour sets the corner on the root.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` | `root` | Holds the control |
| slot | The content of the page | None | One control |
| status | `span` with `role="status"` | None | The region for a screen reader, visually hidden |
| state | `span` | `state` | The words of the state. Hidden from each user while no agent works |
| aura | `span` | `aura` | An empty part. The style draws the line and the light on it, but not around a box with its own label |

The behaviour `aura` of the core package reads the look of the content when the page loads and each time the agent starts. So the aura knows no control by its name, and a new control needs no change.

| Content | Corner of the line | Space to the line |
|---|---|---|
| Has an edge: a fill, or a border on its 4 sides | The corner of the content and 2 px | None |
| Has no edge, such as a Checkbox or an Option | 10 px | 8 px (`space.3`) on each side, outside the content |
| Has a child with the edge that fills it | The corner of that child and 2 px | None |
| Has a box with its own label, `data-part="box"`, such as a Field | The corner of the box and 2 px. The aura goes around the box only | None |

- The size comes from the `display` of the content. A part that is as wide as its content, such as a Button, a Menu, a Popover or a SearchDialog, has an inline `display`, and the aura hugs it. A part with a block `display` fills its row, and the aura has the full width.
- In a browser with no anchor positioning, the aura of a Menu, a Popover or a SearchDialog has the width of the row.
- The behaviour reads the edge again when the content gets another size.
- At each start, the behaviour puts the words in the status region again. So a screen reader reads them, also when the text is the same.
- When the content has the `hidden` attribute, there is no aura.
- With no script, the corner is 10 px, or 12 px around a seal button. The aura keeps 8 px of space to each content, so the line touches no text. Around a `button` and a box with its own label, it has no space.
- The help text of a Field moves 3 px down, to 8 px, so that the focus ring does not touch it. The line of `filledLabel` stays 5 px from the text above it and the text below it (K-4).
- Around a seal button, 2 px of the ground are between the button and the line. So the line does not merge with the fill.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `stateLabel` | `string`, required | None | The words of the state for a screen reader, such as "agent-2 is writing a summary" |
| `working` | `boolean` | `false` | An agent works on the control. The root writes it as `data-working` |

- The AgentAura sends no event.
- Core refuses an empty `stateLabel`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | No agent works | The control alone, with no aura (A-4) |
| working | The root has `data-working` | The aura fades in. The light goes to its full strength 2 times and stops after 5 s. Then the steady look stays (A-4) |
| focus-visible | The control has the keyboard focus | The focus ring of the control. While an agent works, it is 3 px outside the line of the aura (A-4). The light then starts 3 px outside the ring, so the ground is on each side of the ring and the ring has 3:1 or more. |
| disabled | The Field in it is disabled | The input has 40% opacity (K-2), and the aura keeps its full strength |

## Tokens

The component style reads only `--ui-*` variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.seal`, `color.agent.working` | `--ui-color-seal`, `--ui-color-agent-working` | The seal and the working colour | A-4 | The line and the light |
| `aura.width` | `--ui-aura-width` | 2 px | A-4 | The line, the gap of a seal button and how much lower the light sits |
| `aura.blur` | `--ui-aura-blur` | 21 px | A-4 | The blur of the light |
| `aura.rest` | `--ui-aura-rest` | 72% | A-4 | The strength of the light in the steady look |
| `aura.seal`, `aura.working` | `--ui-aura-seal`, `--ui-aura-working` | 52% and 78% | A-4 | The strength of each colour in the light |
| `aura.motion` | `--ui-aura-motion` | 5 s | A-4 | The end of the motion |
| `duration.menu`, `easing.enter` | `--ui-duration-menu`, `--ui-easing-enter` | 450 ms | A-4 | The fade |
| `radius.control` | `--ui-radius-control` | 8 px | L-3, L-5 | The corner before the script runs |
| `space.1` | `--ui-space-1` | 3 px | A-4 | The line to the focus ring |
| `space.3` | `--ui-space-3` | 8 px | A-4 | The light to the side of its colour, the space to a part with no edge and the help text of a Field |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The content keeps its native element. `role="status"` for the words (WCAG 4.1.3). The motion stops after 5 s (WCAG 2.2.2) |
| DS-2 | Each point of the line has 3.33:1 or more in the default theme and 5.26:1 or more in classic. C-6 has the ratio on each ground. The light is decoration |
| DS-3 | The style uses only the variables of the section "Tokens". The angle and the end of the gradient are numbers of the look that the owner chose |
| DS-4 | The spec uses the terms aura, working and focus-visible. AgentAura and `stateLabel` are terms too |
| DS-5 | The ring of the control in `color.focus`, 3 px outside the line. The stories of the focus show the focus alone, the aura alone and the 2 together |
| DS-6 | The AgentAura does not change the target size of its content |
| DS-7 | Reduced motion stops the fade and the light. The steady look shows at once (A-4, M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `{ stateLabel: "agent-2 is writing a summary" }` | No aura |
| `working` | `{ stateLabel: "agent-2 is writing a summary", working: true }` | The aura |

- The sidebar has 1 story for each control. The 3 buttons above the control turn the agent, the focus and the disabled state on and off. A control with no disabled state, such as the Menu and the Composer, has 2 buttons.
- `stories/aura-controls.ts` in the folder of the AgentAura lists the controls of these stories. A new control gets a row there and a story.
- The other stories are checks and do not show in the sidebar. The story `Default` adds `working: true` to its fixture. The stories `On Page`, `On Card` and `On Side` measure the controls on each ground, in the 2 themes. The story `Starts` turns the state on and off with the attribute only.

## Questions to the owner

| ID | Question | Options | Built now |
|---|---|---|---|
| Q-1 | Does a user of forced colours see a line around the control? | A: no line, the words carry the state. B: a line of 2 px in the highlight colour of the system | A, as the Composer |
| Q-2 | How much space does a part with no edge have to the line? | A: 8 px at each side, outside the part. B: 5 px | A |
| Q-3 | Does the aura also go around a part that shows data, such as a Card or a Table? | A: no, only around a control. B: around each part | A. The owner chose it on 2026-12-23 |
