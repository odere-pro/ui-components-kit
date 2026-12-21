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
| all checks, affected only | `make check`: script tests, `docs-check`, `redlines`, then `turbo run lint typecheck test --affected` |
| all checks, each package | `make check-all`: script tests, `docs-check`, `redlines`, lint, typecheck and test of each package, then `pnpm run lint` on the repo |
| cache proof | `make speed-check`: runs turbo twice and fails on a cache miss in the second run |
| package checks | `make pack-check`: `publint` and `attw` on the packed form of each package |
| size budget | `make size-check`: `size-limit` on each package. `SIZE_BUDGET_BYTES` sets the budget (default 2048) |
| workflow lint | `make ci-lint`: actionlint on `.github/workflows/` |
| documents | `make docs-check` |
| standards register | `make standards-check` |
| skill standard | `make skill-check` (part of `make check`) |
| skill evals, with a model | `make skill-evals` |
| vocabulary, changed lines | `make vocab-check` (part of `make check`) |
| vocabulary, all lines | `make vocab-check-all` (part of `make check-all`) |
| STE keep list | `make vocab-keep` |
| all red lines | `make redlines` |
| RL-1 secrets | `make redline-secrets` |
| RL-2 import source | `make redline-source` |
| RL-3 licences | `make redline-licences` |
| RL-4 release | `make redline-release` |
| design rules, changed lines | `make design-check` (part of `make check`): `docs/design/` values in the style files of `packages/` |
| design rules, all files | `make design-check-all`: an audit of each style file. It fails until phase 3 brings the tokens |
| rule book of the drift skill | `make design-refs` writes it, `make design-refs-check` (part of `docs-check`) fails when it is old |
| git hooks on | `make hooks` |
| install the workspace | `make install` (`pnpm install --frozen-lockfile`) |

## Files

| Path | Role |
|---|---|
| `Makefile` | Shared targets and the line `-include mk/*.mk` |
| `mk/gates.mk` | Targets `check` and `docs-check` |
| `mk/redlines.mk` | Targets `redlines` and one target for each red line |
| `scripts/link-check.mjs` | Checks the links of each Markdown file |
| `scripts/link-check.test.mjs` | Test of the link check |
| `mk/skills.mk` | Targets `skill-check` (added to `check` and `check-all`) and `skill-evals` |
| `scripts/skill-check.mjs` | The check of the skill standard: SK-1 to SK-7 of `docs/standard/skill-standard.md` |
| `scripts/skill-check.test.mjs` | Test of the skill check |
| `scripts/eval-scaffold.mjs` | Sets up the fixture repository of an eval case: `fixture/`, `repo-files`, a first commit, then `change/` |
| `scripts/eval-scaffold.test.mjs` | Test of the eval scaffold |
| `scripts/eval-plugin.mjs` | Copies the skills, the agents and the cases into `out/eval-plugin/` with a plugin manifest, for `claude plugin eval` |
| `scripts/eval-plugin.test.mjs` | Test of the eval plugin copy |
| `mk/docs.mk` | The make targets of the standards register and the vocabulary, and their hooks into `docs-check`, `check` and `check-all` |
| `scripts/standards-check.mjs` | Checks that each rule row of `docs/standards.md` names a command or a check, that each live row names a `make` target of `Makefile` or `mk/*.mk` or an existing `node --test` file, and the index of `docs/README.md`: it walks `docs/` and its subfolders, and it fails on a Markdown file with no link row, on a row of an existing file that is not a link, and on a row of an existing file that says planned. A link row to the `README.md` of a subfolder covers each file of that subfolder. A folder row can say planned |
| `scripts/standards-check.test.mjs` | Test of the standards check |
| `scripts/vocab-check.mjs` | The vocabulary check (DS-4). `docs/standard/vocabulary.md` tells how it works |
| `scripts/vocab-check.test.mjs` | Test of the vocabulary check, with temp repos for the changed-line scope |
| `scripts/vocab-data.mjs` | Reads the 2 CSV files of the vocabulary and the `ste_keep` list of `devkit.toml` |
| `scripts/vocab-data.test.mjs` | Test of the vocabulary data |
| `scripts/vocab-diff.mjs` | Finds the lines that the vocabulary check reads |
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
| `scripts/speed-check.mjs` | Runs turbo twice and fails when the second run has a cache miss. `--from-file <file>` reads a saved summary |
| `scripts/speed-check.test.mjs` | Test of the speed check |
| `scripts/staged-lint.mjs` | Runs ESLint (`.mjs`, `.cjs`, `.js`, `.ts`, `.tsx`, `.mts`), Stylelint and Prettier on the staged files only |
| `scripts/staged-lint.test.mjs` | Test of the staged lint plan |
| `mk/hooks.mk` | Target `hooks`: points git at `.githooks` |
| `scripts/redline-staged.mjs` | RL-1 and RL-2 on the staged files, or on a commit message with `--message <file>` |
| `scripts/redline-staged.test.mjs` | Test of the staged check |
| `scripts/hook-redlines.mjs` | The Claude Code hook: RL-1, RL-2 and RL-4 before each edit and command, and DS-4 before each edit |
| `scripts/hook-redlines.test.mjs` | Test of the Claude Code hook |
| `scripts/vocab-edit.mjs` | DS-4 for the Claude Code hook: the vocabulary check on the lines that an edit adds |
| `scripts/vocab-edit.test.mjs` | Test of the vocabulary check of the hook |
| `.nvmrc` | The Node version of the repo |
| `scripts/hooks-wiring.test.mjs` | Test that the git hooks and the settings call scripts that exist |
| `.githooks/` | The git hooks: `pre-commit`, `commit-msg`, `pre-push` |
| `.claude/settings.json` | The plugins and the hooks of Claude Code for this repo |
| `package.json` | The private root package: the scripts `build`, `typecheck`, `test` and `lint` run through Turborepo |
| `pnpm-lock.yaml` | The lock file of pnpm. `make install` uses it with `--frozen-lockfile` |
| `pnpm-workspace.yaml` | The workspace globs (`packages/*`) and the version catalog |
| `turbo.json` | The Turborepo tasks (`build`, `lint`, `typecheck`, `test`, `pack-check`, `build-storybook`), their outputs and the global inputs of the cache |
| `tsconfig.base.json` | The strict TypeScript settings that each package extends |
| `.npmrc` | The pnpm settings: strict engines, exact versions, auto-installed peers |
| `mk/workspace.mk` | Targets `install`, `affected` (added to `check`), `check-all`, `speed-check`, `pack-check`, `size-check` and `ci-lint` |
| `scripts/workspace.test.mjs` | Test of the workspace files |
| `eslint.config.mjs` | ESLint for JavaScript and TypeScript, and the boundaries rule for the layer order `tokens`, `css`, `core`, then the libraries |
| `stylelint.config.mjs` | Stylelint with the standard config |
| `.prettierrc.json` | The Prettier settings |
| `.prettierignore` | The files that Prettier does not check |
| `scripts/boundaries.test.mjs` | Test of the boundaries rule, from the repo root and from a package folder |
| `scripts/packages.test.mjs` | Test of the package rules: scope, `publishConfig`, exports, no outside runtime dependency, Vitest |
| `scripts/release.test.mjs` | Test of Changesets, `pack-check`, the size budget and the rule that no script publishes |
| `scripts/git-env.mjs` | Clears the `GIT_*` variables, so a test that makes a temp repo never acts on the repo of a git hook |
| `scripts/git-env.test.mjs` | Test that the temp-repo tests leave the repo of `GIT_DIR` alone, and that `pre-push` clears the local git variables |
| `scripts/ci-lint.mjs` | Lints each workflow file with actionlint |
| `scripts/ci-lint.test.mjs` | Test of the workflow lint and of the content of the 3 workflows |
| `.size-limit.js` | The size budget of each package |
| `.changeset/` | The Changesets config and the pending changesets |
| `.github/workflows/` | `ci.yml` (affected checks on each pull request and on `main`), `pages.yml` (Storybook to GitHub Pages), `nightly.yml` (`make check-all`) |
| `packages/` | The packages `tokens`, `css`, `core`, `icons` and `astro`. Each has its own `AGENTS.md` |
| `docs/design/` | The design system: one home for each design rule, in the 8 sections of the design system guide. Its `AGENTS.md` tells how to read and change a rule |
| `docs/references/` | The research record: verdicts of the owner, sources, rejected options and `licences.md`. Its `AGENTS.md` tells how to run a review board |
| `docs/adr/` | The architecture decision records and their index |
| `mk/design.mk` | Targets `design-check`, `design-check-all`, `design-refs` and `design-refs-check`, and their hooks into `check` and `docs-check` |
| `scripts/design-rules.mjs` | Reads the rule sections of `docs/design/` by ID, and the allowed values of their tables: spacing, padding, border, corners, type, palette and motion |
| `scripts/design-css.mjs` | Reads the CSS of a style file or of the `<style>` blocks of a component into declarations with line numbers, and finds the nearest palette colour |
| `scripts/design-drift.mjs` | Finds each declaration value outside the rules, with the rule ID and the nearest allowed value |
| `scripts/design-check.mjs` | The design drift check. With no path it reads the changed lines of `packages/`. `--all` reads each style file. A path reads that file. `--json` prints JSON |
| `scripts/design-check.test.mjs` | Test of the design rules, the drift check, the examples of `ds-design-drift` and its rule book |
| `scripts/design-refs.mjs` | Writes or checks `.claude/skills/ds-design-drift/references/rules.md`, the copy of each rule section with its ID |
| `.claude/skills/` | The skills of the repo. `docs/standard/skill-standard.md` tells what each holds |
| `.claude/agents/` | The project agents |
| `.claude/evals/` | The eval cases of the skills and the agents, in the format of `claude plugin eval` |
| `tmp/plan/` | The plan, the profile and the task files. Local working files: git ignores `tmp/`, so they are not in the repo |

## Hooks

The red-line scripts are the one place where the rules live. 3 triggers run them.

| Trigger | When | What it stops |
|---|---|---|
| Claude Code `PreToolUse` hook (`scripts/hook-redlines.mjs`) | Before each `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash` call of a session, a sub-agent or the role team | RL-1: a secret in a change. RL-2: the import source in a change, a file path or a commit message. RL-4: a publish command or a tag push. DS-4: a "Do not use" word in the lines that a `Write`, `Edit` or `MultiEdit` adds |
| Git hooks (`.githooks/`) | `pre-commit`, `commit-msg`, `pre-push` | RL-1 to RL-4 on the staged files and the message. `pre-push` clears the local git variables, then runs `make check` |
| `make check` in CI | Each pull request | Each check. This trigger cannot be skipped |

- The hooks, the git hooks and the `make` targets call `node` directly. The scripts are plain JavaScript modules, so any current Node runs them. `.nvmrc` gives the Node version of the repository. If a hook cannot find `node` on `PATH`, Claude Code shows a hook error on each call. Then put Node on `PATH`. The git hooks and CI still check.
- The hook checks only files in the repository that git does not ignore. A write outside the repository or to `tmp/` passes.
- The hook checks a `Bash` command for RL-2 only when it is a `git commit`, `git tag` or `git notes` command. Then a command can still read the import source.
- The hook fails closed: if it cannot read its input, it blocks the call.
- A Claude Code session runs `git config core.hooksPath .githooks` at start. Without Claude Code, run `make hooks` once.
- `pre-push` unsets each local git variable (`git rev-parse --local-env-vars`) before `make check`. Git sets them for a hook, and the tests make temporary repos that would then act on this repo.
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
| A "Do not use" word of the vocabulary in a change | project hook (DS-4) |

No plugin hook checks secret-shaped values, the import source, a release command or the vocabulary of DS-4, so the project hook does. A secret in a `Bash` command is left to `gateway-guard` and to the git hooks.

## Rules

- Scripts are plain JavaScript modules (`.mjs`) that Node runs with no build step. They use only the standard library of Node. Tests run with `node --test`.
- Exception: a check script or a test under `scripts/` can import a pinned workspace dev tool (ESLint, actionlint). The hook scripts and the red-line scripts use only the standard library.
- Each module has 300 lines or less.
- Do not add comments or docstrings in code. Put facts in `AGENTS.md`.
