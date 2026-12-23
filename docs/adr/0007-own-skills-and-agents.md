---
description: "Decision record: ship the skills and agents of the project in the repo."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0007: Ship the skills and agents of the project in the repo

Bottom line: The repo holds its own skills and agents in `.claude/skills` and `.claude/agents`, from the start.

## Status

Accepted on 2026-12-20.

## Context

An agent that works on the design system needs the project steps and the project rules. A general skill does not know them.

## Decision

The skills cover a component, a token, the checks of a change, a release, the brand rules and the vocabulary. The agents cover the spec author, the design review, the accessibility review and the parity check. `AGENTS.md` files in the root and in each package give the environment and the commands. Docs follow the `house-rules` conventions in Simplified Technical English.

## Consequences

- Skills and agents are versioned with the code they describe.
- A rule change means a change of a skill or an agent file in the same pull request.

Back to the [index of the records](README.md).
