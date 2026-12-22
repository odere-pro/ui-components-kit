---
description: "The script files of the design-library repo: what each check, red-line and hook script does, and its test."
tags: [agents, scripts]
timestamp: 2026-12-21T09:00:00Z
---

# scripts

**Bottom line:** each file of this folder, with its role. The rules for scripts are in the root `AGENTS.md`.

## Why

The root `AGENTS.md` has a limit of 120 lines. This table moved here from it.

## How

| Path | Role |
|---|---|
| `scripts/link-check.mjs` | Checks the links of each Markdown file |
| `scripts/link-check.test.mjs` | Test of the link check |
| `scripts/make-targets.mjs`, `scripts/make-targets.test.mjs` | Reads the targets of `Makefile` and `mk/*.mk` and the groups of `mk/help.mk`, and resolves `make <group> [command] [help]` to its target. `skill-check` and `standards-check` use it |
| `scripts/skill-check.mjs`, `scripts/skill-check.test.mjs` | The check of the skill standard, SK-1 to SK-7 of `docs/standard/skill-standard.md`, and its test |
| `scripts/eval-scaffold.mjs` | Sets up the fixture repository of an eval case: `fixture/`, `repo-files`, a first commit, then `change/` |
| `scripts/eval-scaffold.test.mjs` | Test of the eval scaffold |
| `scripts/eval-plugin.mjs` | Copies the skills, the agents and the cases into `out/eval-plugin/` with a plugin manifest, for `claude plugin eval` |
| `scripts/eval-plugin.test.mjs` | Test of the eval plugin copy |
| `scripts/standards-check.mjs` | Checks that each rule row of `docs/standards.md` names a command or a check, that each live row names a `make` target or a `make <group> <command>` of `Makefile` or `mk/*.mk` or an existing `node --test` file, and the index of `docs/README.md`: it walks `docs/` and its subfolders, and it fails on a Markdown file with no link row, on a row of an existing file that is not a link, and on a row of an existing file that says planned. A link row to the `README.md` of a subfolder covers each file of that subfolder. A folder row can say planned |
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
| `scripts/spec-check.mjs` | The spec check: sections, rule IDs, index rows, coverage, DS rows, props and token parity. `--all` checks each spec and the coverage of the vocabulary |
| `scripts/spec-check.test.mjs` | Test of the spec check, with temp folders only |
| `scripts/spec-props.mjs` | The props check of `--props`. It loads `packages/core/src/contracts/index.ts` (Node strips the types) and takes each exported contract by its name. For a spec with a contract, the prop names, the kind, the required mark, the enum values, the default and the fixture names must equal the contract. A Prop row that cites an owner question (`Q-n` or `SQ-n`) skips the name and value checks. With no contract index, it passes |
| `scripts/spec-props.test.mjs` | Test of the props check, with temp folders only |
| `scripts/spec-tokens.mjs` | The token parity check of `--tokens`. `TOKEN_SOURCE` is the token source that `packages/tokens/AGENTS.md` names. The exported paths are the paths of the sets that `$themes` enables, without the set name. A path of the token table of `specs/README.md` is exported or marked proposal, and a marked path is not exported. A spec path is exported or in that table. A group path, for example `type.button`, counts as exported when a token is under it. `expandRange` gives no items and 1 problem for a range of more than 100 items |
| `scripts/speed-check.mjs` | Runs turbo twice and fails when the second run has a cache miss. `--from-file <file>` reads a saved summary |
| `scripts/speed-check.test.mjs` | Test of the speed check |
| `scripts/staged-lint.mjs` | Runs ESLint (`.mjs`, `.cjs`, `.js`, `.ts`, `.tsx`, `.mts`), Stylelint and Prettier on the staged files only |
| `scripts/staged-lint.test.mjs` | Test of the staged lint plan |
| `scripts/redline-staged.mjs` | RL-1 and RL-2 on the staged files, or on a commit message with `--message <file>` |
| `scripts/redline-staged.test.mjs` | Test of the staged check |
| `scripts/hook-redlines.mjs` | The Claude Code hook: RL-1, RL-2 and RL-4 before each edit and command, and DS-4 before each edit |
| `scripts/hook-redlines.test.mjs` | Test of the Claude Code hook |
| `scripts/vocab-edit.mjs` | DS-4 for the Claude Code hook: the vocabulary check on the lines that an edit adds |
| `scripts/vocab-edit.test.mjs` | Test of the vocabulary check of the hook |
| `scripts/hooks-wiring.test.mjs` | Test that the git hooks and the settings call scripts that exist |
| `scripts/workspace.test.mjs` | Test of the workspace files |
| `scripts/boundaries.test.mjs` | Test of the boundaries rule, from the repo root and from a package folder |
| `scripts/packages.test.mjs` | Test of the package rules: scope, `publishConfig`, exports, no outside runtime dependency, Vitest |
| `scripts/release.test.mjs` | Test of Changesets, `make pkg pack`, the size budget and the rule that no script publishes |
| `scripts/git-env.mjs` | Clears the `GIT_*` variables, so a test that makes a temp repo never acts on the repo of a git hook |
| `scripts/git-env.test.mjs` | Test that the temp-repo tests leave the repo of `GIT_DIR` alone, and that `pre-push` clears the local git variables |
| `scripts/ci-lint.mjs` | Lints each workflow file with actionlint |
| `scripts/ci-lint.test.mjs` | Test of the workflow lint and of the content of the 4 workflows |
| `scripts/design-rules.mjs` | Reads the rule sections of `docs/design/` by ID, and the allowed values of their tables: spacing, padding, border, corners, type, palette and motion |
| `scripts/design-css.mjs` | Reads the CSS of a style file or of the `<style>` blocks of a component into declarations with line numbers, and finds the nearest palette colour |
| `scripts/design-drift.mjs` | Finds each declaration value outside the rules, with the rule ID and the nearest allowed value |
| `scripts/design-check.mjs` | The design drift check. With no path it reads the changed lines of `packages/`. `--all` reads each style file. A path reads that file. `--json` prints JSON. It allows 1 px and -1 px in the clip box of `visually-hidden.css` (DS-3) |
| `scripts/design-check.test.mjs` | Test of the design rules, the drift check, the examples of `ds-design-drift` and its rule book |
| `scripts/design-refs.mjs` | Writes or checks `.claude/skills/ds-design-drift/references/rules.md`, the copy of each rule section with its ID |
| `scripts/fixture-check.mjs` | Packs each package, installs the tarballs in a temp copy of `fixtures/astro-app`, checks each entry and each named import, and builds the app. `--if-changed` skips it when no package changed since `TURBO_SCM_BASE` (default `origin/main`). `--verify <app>` runs only the export check |
| `scripts/fixture-check.test.mjs` | Test of the fixture check: a missing export fails it |
| `scripts/release-dry-run.mjs` | The steps of the release (`STEPS`). With no option it runs the dry run in a temp copy. `--report` prints the versions, the changelog and the package contents. `--notes <tag>` prints the changelog entry of a tag |
| `scripts/release-dry-run.test.mjs` | Test that the dry run calls no publish command and no tag push, and that `release.yml` runs the same steps and gates the publish on `dry-run` |
| `scripts/figma-check.mjs`, `scripts/figma-check.test.mjs` | The test uses token files in a temp folder. The script checks `packages/tokens/tokens.json` against the DTCG and Tokens Studio multi-set form: each token has `$value` and `$type` (a group `$type` counts, and an object with no child token or group is a token), each set is in `$metadata.tokenSetOrder` and active in a theme of `$themes`, each alias `{a.b}` resolves in the sets of each theme, and no alias loops. When no path is given and the file is missing, it prints that the file is missing and exits 0 |
| `scripts/token-lint.mjs` | The token lint (DS-3): each `var(--ui-*)` on a changed line of a code file in `packages/` names a token of `tokens.json`. Each set counts, also a set with the status `source`. A token path `a.b.c` is `--ui-a-b-c`. A name built at run time is not read. `--all` reads each line. Without `tokens.json` it exits 0 |
| `scripts/token-lint.test.mjs` | Test of the token lint, with temp repos for the changed-line scope |
