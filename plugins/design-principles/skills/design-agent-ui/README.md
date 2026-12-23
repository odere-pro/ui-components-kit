---
description: "The guide to the skill design-agent-ui: progress, control, trust and undo in the interface of an agent."
tags: [readme, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# design-agent-ui

Design each moment of a run: start, plan, work, approval, result and failure. In each one, the user sees the state and has a control.

## What it does

The model lists each action of the agent with its risk and its way back. From this table, it decides which action runs at once, which one gets Undo and which one waits for approval. It then designs the 6 moments of a run with their words, their controls and their screen reader behaviour.

## Commands

No code. The model does each step.

## Code

No code.

## Evals

- `design-agent-ui-trigger`
- `design-agent-ui-behaviour`
- `design-agent-ui-no-trigger`

## References and examples

- [references/moments.md](references/moments.md): the action table, the rules for a control, the 6 moments and the shape of the design.
- [examples/design.md](examples/design.md): the design for an agent that pays invoices.

## Limits

- The skill has no command, because the risk of an action and the words need judgement. It writes no code.
- An approval in the interface is not a security control. The code of the agent must also refuse the action before the approval.
- The sources for agent interfaces are guidelines and collections of patterns, not standards. Test the design with users.
