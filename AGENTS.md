---
description: "Root guide of the ui-components-kit repo: the goal, the gates, the file table and the rules for agents."
tags: [agents, root]
timestamp: 2026-12-20T19:30:00Z
---

# ui-components-kit

Bottom line: a library of design tokens, components and layouts for Astro, SvelteKit and React, published as the `@odere-pro/ui-components-kit-<part>` packages. Read the team profile `tmp/plan/PROFILE.md` first, if your checkout has it.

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
| repo checks | `make test gates` (part of `make check`, and the `pre-push` hook runs it): script tests, `docs all`, `redline all`, and the changed-line checks of the design, the specs, the tokens, the vocabulary and the skills |
| repo lint | `make test lint` (part of `make check` and `make check-all`): ESLint, Stylelint and Prettier on the repo, also on the `.astro` files |
| all checks, each package | `make check-all`: script tests, `docs all`, `redline all`, `test lint`, then lint, typecheck and test of each package. `make test all` is the same without the fixture apps |
| cache proof | `make test speed`: runs turbo twice and fails on a cache miss in the second run |
| story measures | `make test measure`: opens each story of the static Storybook in Chromium. It fails on cut text, a page that scrolls sideways, low contrast, a missing font, a console error, or a story that depends on the story before it. `packages/astro/measure/AGENTS.md` lists each measure |
| visual regression | `make test visual`: compares each story of the Astro and the Svelte library with its own baseline in a Linux container (needs Docker). `make test visual-update` writes the baselines, `make test visual-changed` lists the changed ones, and `make test visual-parity` compares the images of the 2 libraries. React has no full set: its stories are compared with the images of Astro ([ADR 0034](docs/adr/0034-react-uses-the-images-of-astro.md)). |
| behaviour of the 3 libraries | `make test walk-parity`: uses each story of Astro, Svelte and React with the keyboard and the mouse, and compares each step. `STORY=<piece of a story id>` walks some stories |
| package checks | `make pkg pack`: `publint` and `attw` on the packed form of each package |
| size budget | `make pkg size` (part of `make check-all`, and 1 job of each pull request): `size-limit` on the bundled code, the styles, the fonts and the component files of each library. `.size-limit.js` holds the budgets. `SIZE_BUDGET_BYTES` sets 1 budget for all |
| known faults | `make test faults`: puts each known fault in a temp copy and fails when no test finds it. `docs/guides/test-a-component.md` tells which test goes where |
| workflow lint | `make dev ci-lint`: actionlint on `.github/workflows/` |
| fixture app | `make pkg fixture`: packs each package, installs the tarballs in the fixture app of each library outside the workspace, builds it and tests it in Chromium (part of `make check-all`). `make pkg fixture-webkit` tests it in WebKit, and CI uses both. `make pkg fixture-changed` runs it only when a package changed (part of `make check`) |
| release dry run | `make pkg dry-run`: the steps of the dry run of `release.yml` in a temp copy. It publishes nothing |
| documents | `make docs all` |
| guides of the component folders | `make docs guides` writes them, `make docs guides-check` (part of `make docs all`) fails when one is old |
| standards register | `make docs standards` |
| component list of the library READMEs | `make docs readme` writes it. `make test gates` fails when it is old |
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
| `.githooks/` | The git hooks: `pre-commit`, `commit-msg`, `pre-push`. Its `AGENTS.md` holds the 3 triggers of the red lines and the hook rules |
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
| `fixtures/astro-app/`, `fixtures/sveltekit-app/`, `fixtures/react-app/` | The apps that install the packed tarballs. The `AGENTS.md` of each tells how the check works |
| `e2e/compare/` | The private package with the page that shows the same story of each library side by side. `make dev compare` starts it |
| `e2e/parity/` | The private package that compares what the Astro library and each other library draw. No library imports it |
| `.changeset/` | The Changesets config and the pending changesets |
| `.github/workflows/` | `ci.yml` (each command of `make check`, `make test measure`, the package checks and the visual regression on each pull request and on `main`), `pages.yml` (Storybook to GitHub Pages), `nightly.yml` (`make check-all` in parallel jobs, `make test faults`, `make test visual`), `release.yml` (the release, which a version tag of the owner starts. A start by hand is a dry run) |
| `packages/` | The packages `tokens`, `css`, `core`, `icons`, `markdown`, `astro`, `svelte` and `react`. Each has its own `AGENTS.md` |
| `test-kit/` | The private package with the story checks that each library shares. It is never published |
| `docs/design/` | The design system: one home for each design rule, in the 11 sections of the guide in Storybook. Its `AGENTS.md` tells how to read and change a rule |
| `docs/references/` | The research record: verdicts of the owner, sources, rejected options and `licences.md`. Its `AGENTS.md` tells how to run a review board |
| `docs/adr/` | The architecture decision records and their index |
| `.claude/skills/` | The skills of the repo. `docs/standard/skill-standard.md` tells what each holds |
| `.claude/agents/` | The project agents |
| `.claude/evals/` | The eval cases of the skills and the agents, in the format of `claude plugin eval` |
| `tmp/plan/` | The plan, the profile and the task files. Local working files: git ignores `tmp/`, so they are not in the repo |

## Hooks

The red-line scripts are the one place where the rules live. A Claude Code hook, the git hooks and `ci.yml` run them. Read [`.githooks/AGENTS.md`](.githooks/AGENTS.md) when a hook blocks a call, before you change a hook, and to see which base a push compares with.

## Rules

- Scripts are plain JavaScript modules (`.mjs`) that Node runs with no build step. They use only the standard library of Node. Tests run with `node --test`.
- Exception: a check script or a test under `scripts/` can import a pinned workspace dev tool (ESLint, actionlint). The hook scripts and the red-line scripts use only the standard library.
- Each module has 300 lines or less.
- Do not add comments or docstrings in code. Put facts in `AGENTS.md`.
