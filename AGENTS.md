---
description: "Root guide of the design-library repo: the goal, the gates, the file table and the rules for agents."
tags: [agents, root]
timestamp: 2026-12-20T19:30:00Z
---

# design-library

Bottom line: a library of design tokens, components and layouts for Astro, SvelteKit and React, published as `@odere-pro` packages. Read the team profile `tmp/plan/PROFILE.md` first, if your checkout has it.

## Context layers

| Layer | What | Where | When |
|---|---|---|---|
| L0 | The root guide | `AGENTS.md` | Always |
| L1 | The project rules | `CLAUDE.md` | Always |
| L2 | The team profile | `tmp/plan/PROFILE.md` (local) | Before each task |
| L3 | The plan and the tasks | `tmp/plan/PLAN.md` (local) | When a task needs it |
| L4 | The task files | `tmp/plan/tasks` (local) | When a task starts |

## Gates

| Gate | Command |
|---|---|
| all checks | `make check` (script tests, `docs-check`, `redlines`) |
| documents | `make docs-check` |
| all red lines | `make redlines` |
| RL-1 secrets | `make redline-secrets` |
| RL-2 import source | `make redline-source` |
| RL-3 licences | `make redline-licences` |
| RL-4 release | `make redline-release` |
| git hooks on | `make hooks` |

## Files

| Path | Role |
|---|---|
| `Makefile` | Shared targets and the line `-include mk/*.mk` |
| `mk/gates.mk` | Targets `check` and `docs-check` |
| `mk/redlines.mk` | Targets `redlines` and one target for each red line |
| `scripts/link-check.mjs` | Checks the links of each Markdown file |
| `scripts/link-check.test.mjs` | Test of the link check |
| `scripts/repo.mjs` | Shared helpers: tracked files and text read |
| `scripts/redline-secrets.mjs` | RL-1: finds secret-shaped content and tracked `.env` files |
| `scripts/redline-secrets.test.mjs` | Test of RL-1 |
| `scripts/redline-source.mjs` | RL-2: finds hashed terms in files and commit messages. `--hash "<term>"` prints a hash |
| `scripts/redline-source.test.mjs` | Test of RL-2 |
| `scripts/redline-source.hashes` | One SHA-256 hash for each forbidden term. The owner adds them |
| `scripts/redline-licences.mjs` | RL-3: checks that each third-party asset has a row in `docs/references/licences.md` |
| `scripts/redline-licences.test.mjs` | Test of RL-3 |
| `scripts/redline-release.mjs` | RL-4: finds publish commands and tag pushes outside a manual workflow |
| `scripts/redline-release.test.mjs` | Test of RL-4 |
| `mk/hooks.mk` | Target `hooks`: points git at `.githooks` |
| `scripts/redline-staged.mjs` | RL-1 and RL-2 on the staged files, or on a commit message with `--message <file>` |
| `scripts/redline-staged.test.mjs` | Test of the staged check |
| `scripts/hook-redlines.mjs` | The Claude Code hook: RL-1, RL-2 and RL-4 before each edit and command |
| `scripts/hook-redlines.test.mjs` | Test of the Claude Code hook |
| `.nvmrc` | The Node version of the repo |
| `scripts/hooks-wiring.test.mjs` | Test that the git hooks and the settings call scripts that exist |
| `.githooks/` | The git hooks: `pre-commit`, `commit-msg`, `pre-push` |
| `.claude/settings.json` | The plugins and the hooks of Claude Code for this repo |
| `tmp/plan/` | The plan, the profile and the task files. Local working files: git ignores `tmp/`, so they are not in the repo |

## Hooks

The red-line scripts are the one place where the rules live. 3 triggers run them.

| Trigger | When | What it stops |
|---|---|---|
| Claude Code `PreToolUse` hook (`scripts/hook-redlines.mjs`) | Before each `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash` call of a session, a sub-agent or the role team | RL-1: a secret in a change. RL-2: the import source in a change, a file path or a commit message. RL-4: a publish command or a tag push |
| Git hooks (`.githooks/`) | `pre-commit`, `commit-msg`, `pre-push` | RL-1 to RL-4 on the staged files and the message. `pre-push` runs `make check` |
| `make check` in CI | Each pull request | Each check. This trigger cannot be skipped |

- The hooks, the git hooks and the make targets call `node` directly. The scripts are plain JavaScript modules, so any current Node runs them. `.nvmrc` gives the Node version of the repo. If a hook cannot find `node` on `PATH`, Claude Code shows a hook error on each call. Then put Node on `PATH`. The git hooks and CI still check.
- The hook checks only files in the repo that git does not ignore. A write outside the repo or to `tmp/` passes.
- The hook checks a `Bash` command for RL-2 only when it is a `git commit`, `git tag` or `git notes` command. Then a command can still read the import source.
- The hook fails closed: if it cannot read its input, it blocks the call.
- A Claude Code session runs `git config core.hooksPath .githooks` at start. Without Claude Code, run `make hooks` once.
- `git commit --no-verify` skips the git hooks. CI does not skip.
- A blocked call shows the red line and a count, never the secret or the term.

### Hooks of the plugins

The plugins of the marketplace `agentic-dev-kit` (`.claude/settings.json`) add their own hooks. The project hook does not do their checks again.

| Check | Hook that owns it |
|---|---|
| Personal data in a prompt, a change, a read or an output | `pii-guard` |
| A model host off the allowlist, a provider key set in a command | `gateway-guard` |
| The commands that the agents of the role team and the reviewers can run | `team-build`, `house-rules`, `reg-check` |
| Timestamps, folder pointers and the checks at the end of a session | `house-rules` |
| A secret-shaped value (token, private key) in a change | project hook (RL-1) |
| The import source in a change, a path or a commit message | project hook (RL-2) |
| A publish command or a tag push | project hook (RL-4) |

No plugin hook checks secret-shaped values, the import source or a release command, so the project hook does. A secret in a `Bash` command is left to `gateway-guard` and to the git hooks.

## Rules

- Scripts are plain JavaScript modules (`.mjs`) that Node runs with no build step. They use only the standard library of Node. Tests run with `node --test`.
- Each module has 300 lines or less.
- Do not add comments or docstrings in code. Put facts in `AGENTS.md`.
