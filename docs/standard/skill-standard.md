---
description: "The standard of the skills, the agents and their evaluation cases in .claude/: what each holds and how the checks and the evals run."
tags: [design]
timestamp: 2026-12-21T12:54:24Z
---

# Skill standard

Bottom line: each skill has a reference, a template, a good example, a bad example and evaluation cases. Each agent has evaluation cases. `make skill-check` checks the layout in each `make check`. `make skill-evals` runs the evaluation cases with a model when you ask for it.

## What a skill holds

| Path in `.claude/skills/<name>/` | What it holds |
|---|---|
| `SKILL.md` | The steps and the rules. Its last section, "References and examples", links each file below |
| `references/` | Pointers to the files that hold the facts. A reference copies no fact |
| `templates/` | The shape of the output of the skill: a report, a row, a file |
| `examples/good-*.md` | An output that follows the skill, and why it is good |
| `examples/bad-*.md` | An output that breaks the skill, and why it is bad |

A skill has no `README.md`. `SKILL.md` is the one home of the steps, so no second page repeats them.

## What an agent holds

An agent is 1 file in `.claude/agents/`. The front matter has `name`, `description` and `tools`. The body gives the files to read first, the rules and the shape of the answer.

## The evaluation cases

The cases are in `.claude/evals/`, 1 folder for each case, in the format of `claude plugin eval`.

| Kind | Tag | It proves |
|---|---|---|
| Trigger | `trigger` | A plain request loads the skill or starts the agent |
| No trigger | `no-trigger` | A request near the domain loads no skill of the repository |
| Behaviour | `behaviour` | The skill or the agent gives the correct result in a fixture repository |

- A behaviour case runs `scaffold.sh`. It finds the repository root with git and calls `scripts/eval-scaffold.mjs`, which copies the `fixture/` folder and each path of `repo-files`, commits them, then copies the `change/` folder.
- `repo-files` names live files of the repository, such as `docs/standard/vocabulary.csv`. A case tests the current data, and no fixture copies a fact.
- A grader reads the answer, the tool calls or a file that the agent leaves.

## The rules of the check

| ID | Rule |
|---|---|
| SK-1 | The `name` of a skill is its folder name. The `description` is in double quotes and has the words "Use when" |
| SK-2 | A skill has a Markdown file in `references/`, in `templates/` and in `examples/`, and `examples/` has a `good-*.md` and a `bad-*.md` file |
| SK-3 | `SKILL.md` links each file of `references/`, `templates/` and `examples/` |
| SK-4 | A skill has a trigger case, a no-trigger case and a behaviour case |
| SK-5 | The `name` of an agent is its file name. The front matter has a quoted `description` with "Use" and has `tools`. The agent has a trigger case and a behaviour case |
| SK-6 | A case has tags and graders of a known type. Each pattern compiles. A grader that forbids a tool has a case that allows the tool. A scaffold can run, and each path of `repo-files` exists |
| SK-7 | Each `make` target that a skill or an agent names exists in `Makefile` or `mk/*.mk` |

## Commands

| Command | What it does | Cost |
|---|---|---|
| `make skill-check` | Checks the rules SK-1 to SK-7. `make check` and `make check-all` run it | None |
| `make skill-evals` | Runs each case 3 times with `claude plugin eval` | Model use on your account |
| `make skill-evals EVAL_RUNS=1 EVAL_ARGS="--case ds-verify-*"` | Runs the cases of 1 skill once | Model use on your account |

Run `make skill-evals` after a change to a skill, an agent or a case. It first copies `skills/`, `agents/` and `evals/` into `out/eval-plugin/` with a plugin manifest, because `claude plugin eval` loads skills only from a plugin. The results go to `out/eval-plugin/evals/results/`, which git ignores.

## Work with the skill standard of house-rules

The case format and the grader types are the same as in the evals of the `house-rules` plugin. This standard adds `templates/` and the good and bad examples. It drops the `README.md` of a skill, because `SKILL.md` is the one home of the steps.
