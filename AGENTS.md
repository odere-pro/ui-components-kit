---
description: "Root guide of the ui-components-kit repo: the goal, the gates, the file table and the rules for agents."
tags: [agents, root]
timestamp: 2026-12-20T19:30:00Z
---

# ui-components-kit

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

Each target is a command in a group: `make <group> [command]`. `make help` lists the groups, `make <group>` runs the default command of the group, and `make <group> <command> help` shows what a command runs. `mk/help.mk` holds the groups.

| Gate | Command |
|---|---|
| all checks, affected only | `make check`: `test gates`, `test lint`, `test affected`, then `pkg fixture-changed`. CI runs the same commands in parallel jobs |
| repo checks | `make test gates` (part of `make check`): script tests, `docs all`, `redline all`, and the changed-line checks of the design, the specs, the tokens, the vocabulary and the skills |
| repo lint | `make test lint` (part of `make check` and `make check-all`): ESLint, Stylelint and Prettier on the repo, also on the `.astro` files |
| all checks, each package | `make check-all`: script tests, `docs all`, `redline all`, `test lint`, then lint, typecheck and test of each package |
| cache proof | `make test speed`: runs turbo twice and fails on a cache miss in the second run |
| story measures | `make test measure`: opens each story of the static Storybook in Chromium. It fails on cut text, a page that scrolls sideways, low contrast, a missing font, a console error, or a story that depends on the story before it. `packages/astro/measure/AGENTS.md` lists each measure |
| visual regression | `make test visual`: compares each Astro story with its baseline in a Linux container (needs Docker). `make test visual-update` writes the baselines, `make test visual-changed` lists the changed ones. `make test guide GUIDE=<path>` compares the guide stories with the design guide. It reports, and no other gate runs it |
| package checks | `make pkg pack`: `publint` and `attw` on the packed form of each package |
| plugin checks | `make plugin all` (part of `make check-all`): the lints, types, tests and skill standard of `plugins/`. `make plugin changed` runs it only when a plugin changed (part of `make check`) |
| size budget | `make pkg size` (part of `make check-all`): `size-limit` on the bundled code, the styles, the fonts and the Astro files. `.size-limit.js` holds the budgets. `SIZE_BUDGET_BYTES` sets 1 budget for all |
| known faults | `make test faults`: puts each known fault in a temp copy and fails when no test finds it. `docs/guides/test-a-component.md` tells which test goes where |
| workflow lint | `make dev ci-lint`: actionlint on `.github/workflows/` |
| fixture app | `make pkg fixture`: packs each package, installs the tarballs in `fixtures/astro-app` outside the workspace, builds it and tests it in Chromium (part of `make check-all`). `make pkg fixture-webkit` tests it in WebKit, and CI uses both. `make pkg fixture-changed` runs it only when a package changed (part of `make check`) |
| release dry run | `make pkg dry-run`: the steps of the dry run of `release.yml` in a temp copy. It publishes nothing |
| documents | `make docs all` |
| standards register | `make docs standards` |
| skill standard | `make skill lint` (part of `make check`) |
| skill evals, with a model | `make skill evals` |
| vocabulary, changed lines | `make docs vocab` (part of `make check`) |
| vocabulary, all lines, and the STE keep list | `make docs vocab-all` (part of `make check-all`). `make docs vocab-keep` writes the list to `devkit.toml` |
| specs, changed files | `make spec changed` (part of `make check`) |
| specs, each spec, coverage, tokens and props | `make spec all` (part of `make check-all`) |
| all red lines | `make redline all` |
| RL-1 secrets | `make redline secrets` |
| RL-2 import source | `make redline source` |
| RL-3 licences | `make redline licences` |
| RL-4 release | `make redline release` |
| design rules, changed lines | `make design changed` (part of `make check`): `docs/design/` values in the style files of `packages/` |
| design rules, all files | `make design all` (part of `make check-all`): an audit of each style file |
| rule book of the drift skill | `make design refs` writes it, `make design refs-check` (part of `make docs all`) fails when it is old |
| git hooks on | `make dev hooks` |
| install the workspace | `make dev install` (`pnpm install --frozen-lockfile`) |

## Files

| Path | Role |
|---|---|
| `Makefile` | Sets `help` as the default goal, then includes `mk/help.mk` and each other `mk/*.mk` |
| `mk/` | The make targets: `help.mk` holds the groups and the help, and each other file holds the targets of one area. `mk/AGENTS.md` lists them |
| `scripts/` | The check scripts, the red-line scripts, the hook scripts and their tests. `scripts/AGENTS.md` lists each file |
| `.githooks/` | The git hooks: `pre-commit`, `commit-msg`, `pre-push` |
| `.claude/settings.json` | The plugins and the hooks of Claude Code for this repo |
| `package.json` | The private root package: the scripts `build`, `typecheck`, `test` and `lint` run through Turborepo |
| `pnpm-lock.yaml` | The lock file of pnpm. `make dev install` uses it with `--frozen-lockfile` |
| `pnpm-workspace.yaml` | The workspace globs (`packages/*`, `test-kit`) and the version catalog |
| `turbo.json` | The Turborepo tasks (`build`, `lint`, `typecheck`, `test`, `pack-check`, `build-storybook`), their outputs and the global inputs of the cache. `mk/AGENTS.md` tells how `--affected` selects a task |
| `tsconfig.base.json` | The strict TypeScript settings that each package extends |
| `.npmrc`, `.nvmrc` | The pnpm settings: strict engines, exact versions, auto-installed peers. The Node version of the repo |
| `eslint.config.mjs` | ESLint for JavaScript, TypeScript and `.astro` files, and the boundaries rule for the layer order `tokens`, `css`, `core`, `markdown`, `test-kit`, then the libraries |
| `stylelint.config.mjs` | Stylelint with the standard config |
| `.prettierrc.json`, `.prettierignore` | The Prettier settings, and the files that Prettier does not check. `packages/astro/AGENTS.md` tells why `astroCompressHTML` is `none` |
| `.size-limit.js` | The size budget of each package |
| `fixtures/astro-app/` | The Astro app that installs the packed tarballs. Its `AGENTS.md` tells how the check works |
| `.changeset/` | The Changesets config and the pending changesets |
| `.github/workflows/` | `ci.yml` (each command of `make check`, `make test measure`, the package checks and the visual regression on each pull request and on `main`), `pages.yml` (Storybook to GitHub Pages), `nightly.yml` (`make check-all`, `make test visual`), `release.yml` (the manual release, with a dry run by default) |
| `packages/` | The packages `tokens`, `css`, `core`, `icons`, `markdown` and `astro`. Each has its own `AGENTS.md` |
| `test-kit/` | The private package with the story checks that each library shares. It is never published |
| `plugins/`, `.claude-plugin/` | The Claude Code plugins and the marketplace list. `plugins/AGENTS.md` holds their rules, `tests/`, `pyproject.toml` and `uv.lock` their Python tests and tools |
| `docs/design/` | The design system: one home for each design rule, in the 8 sections of the design system guide. Its `AGENTS.md` tells how to read and change a rule |
| `docs/references/` | The research record: verdicts of the owner, sources, rejected options and `licences.md`. Its `AGENTS.md` tells how to run a review board |
| `docs/adr/` | The architecture decision records and their index |
| `.claude/skills/` | The skills of the repo. `docs/standard/skill-standard.md` tells what each holds |
| `.claude/agents/` | The project agents |
| `.claude/evals/` | The eval cases of the skills and the agents, in the format of `claude plugin eval` |
| `tmp/plan/` | The plan, the profile and the task files. Local working files: git ignores `tmp/`, so they are not in the repo |

## Hooks

The red-line scripts are the one place where the rules live. 3 triggers run them.

| Trigger | When | What it stops |
|---|---|---|
| Claude Code `PreToolUse` hook (`scripts/hook-redlines.mjs`) | Before each `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash` call of a session, a sub-agent or the role team | RL-1: a secret in a change. RL-2: the import source in a change, a file path or a commit message. RL-4: a publish command, a tag push or a release start. DS-4: a "Do not use" word in the lines that a `Write`, `Edit` or `MultiEdit` adds |
| Git hooks (`.githooks/`) | `pre-commit`, `commit-msg`, `pre-push` | RL-1 to RL-4 on the staged files and the message. `pre-push` refuses each tag ref, clears the local git variables, then runs `make check` |
| `ci.yml` in CI | Each pull request and each push to `main` | Each command of `make check`: `scripts/ci-checks.test.mjs` compares the two. This trigger cannot be skipped |

- The hooks, the git hooks and the `make` targets call `node` directly. The scripts are plain JavaScript modules, so any current Node runs them. `.nvmrc` gives the Node version of the repository. If a hook cannot find `node` on `PATH`, Claude Code shows a hook error on each call. Then put Node on `PATH`. The git hooks and CI still check.
- The hook checks only files in the repository and its worktrees that git does not ignore. A write outside them or to `tmp/` passes.
- The hook checks a `Bash` command for RL-2 only when it is a `git commit`, `git tag` or `git notes` command. Then a command can still read the import source.
- The hook fails closed: if it cannot read its input or load a script, it blocks the call.
- A Claude Code session runs `git config core.hooksPath .githooks` at start. Without Claude Code, run `make dev hooks` once.
- `pre-push` unsets each local git variable (`git rev-parse --local-env-vars`) before `make check`. Git sets them for a hook, and the tests make temporary repos that then act on this repo.
- `git commit --no-verify` skips the git hooks. CI does not skip. A blocked call shows the red line and a count, never the secret or the term.

### Hooks of the plugins

The plugins of `agentic-dev-kit` add their own hooks, and the project hook does not do their checks again. `.claude/AGENTS.md` tells which hook owns each check.

## Rules

- Scripts are plain JavaScript modules (`.mjs`) that Node runs with no build step. They use only the standard library of Node. Tests run with `node --test`.
- Exception: a check script or a test under `scripts/` can import a pinned workspace dev tool (ESLint, actionlint). The hook scripts and the red-line scripts use only the standard library.
- Each module has 300 lines or less.
- Do not add comments or docstrings in code. Put facts in `AGENTS.md`.
