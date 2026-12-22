---
description: "The template of a component spec, with the design rules DS-1 to DS-7."
tags: [spec]
timestamp: 2026-12-21T00:47:54Z
---

# Component name

Bottom line: write the purpose of the component in one sentence. Use only the approved terms of the vocabulary guide. Give no colour value, font name or scale value.

## Purpose

- What the component does for the user.
- Where a page uses it.

## Anatomy

| Part | Definition |
|---|---|
| slot | The place for the content of the component |
| label | The visible text of the control, from a prop or a slot |

## Props

| Prop | Values | Definition |
|---|---|---|
| `variant` | The variants that the vocabulary lists | The named look of the component |
| `tone` | `pass`, `fail`, `warn` or `neutral` | The state colour of the component |

## States

| State | When it applies |
|---|---|
| current | The component points to the page that the user reads |
| focus-visible | The control has the keyboard focus, with the focus ring on |

## Tokens

The component style reads only `--ui-*` variables. List the token paths here.

| Token path | Use |
|---|---|
| `color.text` | The colour of the text |
| `color.line` | The colour of the border |
| `space.*` | The space inside and around the component, from the one spacing scale |

## Design rules

State how the component meets each rule of the design standard guide.

| ID | How the component meets the rule |
|---|---|
| DS-1 | The accessibility check and the native element used |
| DS-2 | The token pairs that need the contrast test |
| DS-3 | Confirm that the style uses only `--ui-*` variables |
| DS-4 | Confirm that the spec uses only approved terms |
| DS-5 | The focus ring of each control |
| DS-6 | The target size of each control |
| DS-7 | The transitions that reduced motion stops |

## Fixtures

List each fixture: a named set of props for the stories and the tests.

## Questions to the owner

List each value that no rule of `docs/design/` gives, with 2 or 3 options from the rules. Write "None." if the rules give each value.
