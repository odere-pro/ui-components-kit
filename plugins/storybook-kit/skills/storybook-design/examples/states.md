---
description: "Example run of the states command for the skill storybook-design."
tags: [example, storybook-kit]
timestamp: 2026-12-23T12:00:00Z
---

# Example: `python3 -m devkit_storybook.states --root tests/fixtures/react-states`

A test runs `python3 -m devkit_storybook.states --root tests/fixtures/react-states` from the plugin folder. It compares the output with this page.

```text
component: src/Button.tsx Button
  stories: Default, Danger, SmallDanger, AllSizes
  tone="neutral" (default): Default
  tone="danger": Danger, SmallDanger
  size="small": SmallDanger
  size="medium" (default): Default, Danger
  size="large": not proven
  loading=true: not proven
  loading=false or unset: Default, Danger, SmallDanger
  open: label
  type not read: icon
  other props not read: ButtonHTMLAttributes<HTMLButtonElement>
  story not read: AllSizes (render)
component: src/Notice.tsx Notice
  stories: none
  level="info": none
  level="error": none
  open: text
states: 2 components, 9 values: 5 with a story, 2 not proven, 2 with none
```

Exit code: 1.
