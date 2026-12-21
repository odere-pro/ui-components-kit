---
description: "Decision record: each skill and agent has evaluation cases, and each skill has a reference, a template and good and bad examples."
tags: [adr, docs]
timestamp: 2026-12-21T12:54:24Z
---

# ADR 0015: Give each skill and agent evaluation cases, a template and examples

Bottom line: each skill will have a reference, a template, a good example and a bad example. Each skill and agent will have evaluation cases. A free check of the layout will run in `make check`. The evaluation cases will run with a model on request.

## Status

Accepted on 2026-12-21.

## Context

The 6 skills and 5 agents had only their main file. No test showed that a request loads the correct skill, or that a skill gives the correct result. The agent `ds-spec-author` listed spec sections that were not the sections of `specs/_template.md`. The plugins of the marketplace keep their skills at a standard with evaluation cases, references and examples.

## Decision

- Each skill will hold `references/`, `templates/` and `examples/` with a good and a bad example. [skill-standard.md](../standard/skill-standard.md) tells what each holds.
- The evaluation cases will be in `.claude/evals/`, in the format of `claude plugin eval`, with a trigger, a no-trigger and a behaviour case for each skill.
- A behaviour case will copy live files of the repository through `repo-files`, not copies of them.
- `make skill-check` will check the layout in each `make check`. `make skill-evals` will run the cases only when a person asks, because each run uses a model.

## Consequences

- A change to a skill or an agent has cases that show if the change breaks it.
- A reference points to a fact and copies none, so a fact keeps one home.
- The vocabulary check skips the bad examples of a skill, because a bad example holds the words to avoid.
- CI does not run the evaluation cases. A person runs them after a change to a skill, an agent or a case.

Back to the [index of the records](README.md).
