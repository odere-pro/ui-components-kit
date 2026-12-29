---
description: "The hooks of the ui-components-kit repo: the 3 triggers of the red-line scripts, what each one stops, and the base that a push compares with."
tags: [agents, scripts]
timestamp: 2026-12-23T17:00:00Z
---

# .githooks

**Bottom line:** the red-line scripts are the one place where the rules live. 3 triggers run them. A push compares with `main` of its own remote.

## Why

The root `AGENTS.md` has a limit of 120 lines. This section moved here from it.

## How

| Trigger | When | What it stops |
|---|---|---|
| Claude Code `PreToolUse` hook (`scripts/hook-redlines.mjs`) | Before each `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash` call of a session, a sub-agent or the role team | RL-1: a secret in a change. RL-2: the import source in a change, a file path or a commit message. RL-4: a publish command, a tag push or a release start. DS-4: a "Do not use" word in the lines that a `Write`, `Edit` or `MultiEdit` adds |
| Git hooks (`.githooks/`) | `pre-commit`, `commit-msg`, `pre-push` | RL-1 to RL-4 on the staged files and the message. `pre-push` refuses each tag ref, clears the local git variables, finds the base, then runs `make test gates` |
| `ci.yml` in CI | Each pull request and each push to `main` | Each command of `make check`: `scripts/ci-checks.test.mjs` compares the two. The job `CI passed` waits for each other job and gives 1 result. This trigger cannot be skipped |

- The hooks, the git hooks and the `make` targets call `node` directly. The scripts are plain JavaScript modules, so any current Node runs them. `.nvmrc` gives the Node version of the repository. If a hook cannot find `node` on `PATH`, Claude Code shows a hook error on each call. Then put Node on `PATH`. The git hooks and CI still check.
- The hook checks only files in the repository and its worktrees that git does not ignore. A write outside them or to `tmp/` passes.
- The hook checks a `Bash` command for RL-2 only when it is a `git commit`, `git tag` or `git notes` command. Then a command can still read the import source.
- The hook fails closed: if it cannot read its input or load a script, it blocks the call.
- A Claude Code session runs `git config core.hooksPath .githooks` at start. Without Claude Code, run `make dev hooks` once.
- A worktree can have its own `core.hooksPath`, and that value wins. If it names the folder of another checkout, a push runs the hooks of that checkout. `make dev hooks` corrects it.
- `pre-push` unsets each local git variable (`git rev-parse --local-env-vars`) before the checks. Git sets them for a hook, and the tests make temporary repos that then act on this repo.
- `pre-push` runs no package test, no lint of the whole repo and no fixture app: CI does ([ADR 0035](../docs/adr/0035-light-checks-before-a-push.md)). It uses 4 jobs at a time, so the lines of 2 checks can mix. If a check fails, `make test gates` prints them in order.
- `git commit --no-verify` skips the git hooks. CI does not skip. A blocked call shows the red line and a count, never the secret or the term.

### The base of a push

Git gives `pre-push` the name of the remote as its first argument. The hook sets `TURBO_SCM_BASE` from it, and each check of changed lines, files or packages reads that variable.

| Case | Base |
|---|---|
| `TURBO_SCM_BASE` is set by hand | That value |
| The remote has a local copy of its `main`, and `HEAD` shares a commit with it | `refs/remotes/<remote>/main` |
| Each other case, for example a push to an address | The commit id with 40 zeros. No commit has it, so each check reads everything |

### Hooks of the plugins

The plugins of `agentic-dev-kit` add their own hooks, and the project hook does not do their checks again. [`.claude/AGENTS.md`](../.claude/AGENTS.md) tells which hook owns each check.
