---
description: "A line and a soft light around 1 control, such as a Field or a Button, while an agent works on it. An AgentState tells the state of the agent in words."
tags: [advice, component]
timestamp: 2026-12-23T13:00:00Z
---

# AgentAura

## Use it when

- An agent works on 1 control, and the user must see which one: a Button, a Field, a TextArea, a Select or a Checkbox.
- An agent fills a value of a form while the user looks, such as the title of an order.

## Use something else when

- The agent works on a part that shows data, such as a Card, a Table, a chart or a text: use an AgentState or an AgentLine.
- The agent writes a reply in a chat: use the Composer, and call `compose.setWorking`. It turns on the same aura.
- The page only loads data, and no agent works: use a text, such as "The report loads".
- The user wants to see each step of the agent: use a ProgressLog.

## Needs

- Put 1 control in an AgentAura. Call `aura.setWorking(root, 'agent-2 writes a title')` when the agent starts, and `aura.setWorking(root, undefined)` when it stops, waits or has an error.

## Slots

- `default`: 1 control. The aura takes its corner and its size from it. Around a Field, it goes around the input only.

## Accessibility

- `stateLabel` is only for a screen reader. Say what the agent does: "agent-2 writes a title".
- Write the same state where each user sees it, such as in the `help` of the Field or in a line under the control.
- The motion stops after 5 s, and the line stays. The aura does not show in print and in forced colours.

## Mistakes

- An AgentAura around a Card, a Table or a text. The light says that a control is at work.
- An AgentAura around a Composer. The Composer has its own aura.
- A parent with `overflow: hidden` close to the control. It cuts the light.
- An AgentAura around a Dialog or a Popover. Put it around a control in it.
- An aura that stays after an error. Stop it in each case where the agent stops.
