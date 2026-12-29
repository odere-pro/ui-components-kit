---
description: "The make files of the ui-components-kit repo: the groups, the help and the targets that each file holds."
tags: [agents, make]
timestamp: 2026-12-21T09:00:00Z
---

# mk

**Bottom line:** `mk/help.mk` holds the groups and the help, and each other file of this folder holds the targets of one area. `Makefile` includes `help.mk` first, then each other file.

## Why

The root `AGENTS.md` has a limit of 120 lines. This table moved here from it. ADR 0019 records the group form.

## How

A target is called as `make <group> [command] [PARAMETER=value ...]`. Its real name is `<group>.<command>`.

- `make` and `make help` list the groups, with the default command of each group.
- `make <group>` runs the default command of the group. `make <group> help` lists its commands and parameters.
- `make <group> <command> help` prints the help line, the parameters with their values and the recipe from `make -n`. It runs nothing.
- An old flat name, an unknown command or a 4th word stops with exit 2.
- `help`, `check` and `check-all` are top-level targets. A group command must not have one of these names.
- `check-all` is `test.all`, then `pkg.fixture`. The fixture apps take most of its time, so `nightly.yml` and `release.yml` run `make test all` in 1 job and `make pkg fixture LIBRARY=<library>` in 1 job for each library. To add a check to `check-all`, make it a prerequisite of `test.all`. `scripts/ci-parts.test.mjs` fails when the jobs together do not run each command of `check-all`.
- `mk/release.mk` adds `pkg.size` to `test.all`. It sets an empty `SIZE_BUDGET_BYTES`, so each entry of `.size-limit.js` keeps its own budget.
- A call with targets of 2 groups uses the dotted names, for example `make redline.licences redline.release` in the `pre-commit` hook.
- To add a check of the repo to `make check`, make it a prerequisite of `test.gates`. The `Gates` job of `ci.yml` runs `make test gates`, so CI gets the check too. If a command of `make check` is not in `ci.yml`, `scripts/ci-checks.test.mjs` fails.
- `BASE` takes its value from `TURBO_SCM_BASE`. CI sets it to `HEAD^1` for a pull request, and to the commit before the push for a push to `main`. GitHub tests a merge commit, and `HEAD^1` is its `main` side. Do not use `origin/main` there: `main` can take the same branch during the run, and then turbo stops with `multiple merge bases found` or selects no package. The `pre-push` hook sets it to `main` of the remote of the push.
- `turbo run --affected` selects a task by its inputs (`affectedUsingTaskInputs` in `turbo.json`). If a package test reads a file of `docs/`, list the file in the `turbo.json` of the package. The test `scripts/docs-inputs.test.mjs` fails when a file is not in the list.
- `LIBRARY` picks 1 library: `astro`, `svelte` or `react`. With no value, `test affected` runs for each package. `LIBRARY=none` runs `test affected` for the packages that are no library. Another name stops with an error. `LIBRARIES` in `mk/workspace.mk` is the list. The 3 fixture commands use each library of `LIBRARIES` that has a `FIXTURE_APP_<library>` in `mk/release.mk`. With a library that has none, they stop with an error.
- `SHARD` splits only the libraries. Part 1 also runs each other package whole, because `core`, `markdown` and `tokens` check the coverage of all their tests. With `LIBRARY`, a part runs that library only. `scripts/ci-parts.test.mjs` checks this, and that `ci.yml` runs each part of each library.
- To add a command: add `<group>.<command>: ## <help line>` and its recipe, add the command to `CMDS_<group>` in `help.mk`, and add `PARAMS_<group>.<command>` and `ABOUT_<PARAMETER>` for each parameter.

| Path | Role |
|---|---|
| `mk/help.mk` | `GROUPS`, `TITLE_`, `CMDS_` and `DEFAULT_` of each group, the dispatch, the help at each level and the stop for an old name |
| `mk/gates.mk` | `check` with its 4 prerequisites, and the targets `test.gates`, `test.scripts`, `docs.all` and `docs.links` |
| `mk/redlines.mk` | `redline.all` and one target for each red line |
| `mk/skills.mk` | `skill.lint` (added to `test.gates` and `test.all`) and `skill.evals` (`EVAL_RUNS`, `EVAL_ARGS`) |
| `mk/docs.mk` | `docs.standards` (added to `docs.all`), `docs.vocab` (added to `test.gates`), `docs.vocab-all` (added to `test.all`), `docs.vocab-keep` and `docs.readme` |
| `mk/hooks.mk` | `dev.hooks`: points git at `.githooks`. `dev.storybook` (`LIBRARY`): starts the Storybook of each library, Astro on port 6006, Svelte on port 6007 and React on port 6008. `dev.compare`: builds the static Storybooks and starts the page of `e2e/compare` on port 6010 |
| `mk/workspace.mk` | `dev.install`, `test.affected` (`TASKS`, `LIBRARY`, `SHARD` for 1 part of the tests or the measures, part of `check`), `test.lint` (part of `check` and `check-all`), `test.all` (each check of `check-all` but the fixture apps), `check-all`, `test.speed`, `test.faults` (`FAULTS`, not in `check`), `test.measure` (not in `check`; `ci.yml` runs it), `test.visual`, `test.visual-update`, `test.visual-changed`, `test.visual-parity` (compares the images of the 2 libraries), `test.pages-parity` (compares the pages of React and Astro, not in `check`), `test.walk-parity` (walks the stories of the 3 libraries, `STORY`, not in `check`), `pkg.pack`, `pkg.size` (`SIZE_BUDGET_BYTES`) and `dev.ci-lint` |
| `mk/design.mk` | `design.changed` (added to `test.gates`, `BASE`), `design.all` (added to `test.all`), `design.refs` and `design.refs-check` (added to `docs.all`). It sets `BASE` and `BASE_OPT`, which `docs.vocab` also uses |
| `mk/core.mk` | `test.coverage` (added to `test.all`) |
| `mk/release.mk` | `pkg.fixture` (added to `check-all`), `pkg.fixture-changed` (part of `check`), `pkg.fixture-webkit` and `pkg.dry-run`. The 3 fixture commands take `LIBRARY`: the app is `astro`, `react` or `sveltekit` |
| `mk/specs.mk` | `spec.all` (each spec, then `--tokens` and `--props`, added to `test.all`) and `spec.changed` (the `specs/` files that changed since the merge base, `BASE`, added to `test.gates`) |
| `mk/tokens.mk` | `token.figma`, `token.lint` (`BASE`) and `token.test` (all added to `test.gates`), and `token.lint-all` (not in `check-all`). `token.test` builds `packages/tokens/dist/tokens.css` and runs each test of the package, the contrast test too. Until `packages/tokens/tokens.json` exists, `token.figma` and `token.lint` print that the file is missing and exit 0 |
