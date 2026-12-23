---
description: "The guide to the skill design-screen: a plan for one screen before the code."
tags: [readme, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# design-screen

Write the plan of one screen before the code. The plan names the job, the one main action, each state and the real words.

## What it does

The model finds the user and the job, puts the content in order, and fills a fixed template. The template has a row for each state, so an empty, slow or failed screen is no surprise in the code. The plan cites the principles behind its choices.

## Commands

No code. The model does each step.

## Code

No code.

## Evals

- `design-screen-trigger`
- `design-screen-behaviour`
- `design-screen-no-trigger`

## References and examples

- [references/plan-template.md](references/plan-template.md): the template, and how to fill each part.
- [examples/plan.md](examples/plan.md): a full plan for a reminder screen.

## Limits

- The skill has no command, because the job, the order and the words need judgement. It writes no code of the screen.
- A plan is a proposal until a person from the target group tries it. If nobody did, the plan says so.
- The plan names colour roles and no colour values. The skill `design-colour` picks and checks the values.
