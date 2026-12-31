---
description: "The script files of the ui-components-kit repo: what each check, red-line and hook script does, and its test."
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
| `scripts/link-check.mjs` | Checks the links of each Markdown file: the target exists, and a Markdown target has the anchor after `#`. It makes the anchors as GitHub does. A folder link reads the anchors of its `README.md` |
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
| `scripts/vocab-diff.mjs` | Finds the changed lines (`changedLines`) for the vocabulary check, the design check and the token lint, and the changed files (`changedFiles`) for the spec check. It compares with the merge base. The prefix settings of git do not change the result. When a git command fails, it stops with an error |
| `scripts/vocab-diff.test.mjs` | Test of the changed lines and files, with temp repos |
| `scripts/repo.mjs` | Shared helpers: tracked files, staged files, text read and `isPrivate`, which tells if a package is private. A check of the public packages leaves a private one out |
| `scripts/redline-secrets.mjs` | RL-1: finds secret-shaped content and tracked `.env` files. A value with no quotes counts when its key names a secret and the value has 16 or more characters with a letter and a digit |
| `scripts/redline-secrets.test.mjs` | Test of RL-1 |
| `scripts/redline-source.mjs` | RL-2: finds hashed terms in files and commit messages. `--hash "<term>"` prints a hash. The check fails when the hash file has no hash, or has a line that is not a hash or a comment |
| `scripts/redline-source.test.mjs` | Test of RL-2 |
| `scripts/redline-source.hashes` | One SHA-256 hash for each forbidden term. The owner adds them |
| `scripts/redline-licences.mjs` | RL-3: checks that each third-party asset has a row in `docs/references/licences.md`, and that the `Licence` cell of each row starts with a name of `OPEN_LICENCES`. A note can follow after a comma. The owner decides on a new name |
| `scripts/redline-licences.test.mjs` | Test of RL-3 |
| `scripts/redline-release.mjs` | RL-4: finds publish commands, tag pushes and release starts (`gh release`, `gh workflow run`, `gh api`) outside a workflow that the owner starts, by hand or with a version tag. It reads each command as words, so an option between the words changes nothing. It does not scan Markdown files |
| `scripts/shell-words.mjs` | Splits command text into words for RL-4: continued lines, quotes, substitutions and separators. The RL-4 test covers it |
| `scripts/redline-release.test.mjs` | Test of RL-4 |
| `scripts/spec-check.mjs` | The spec check: sections, rule IDs, index rows, coverage, DS rows, props and token parity. `--all` checks each spec, the coverage of the vocabulary, and that each library has a part for each spec and a spec for each part. A library with `"private": true` can miss a part. `--changed` checks the specs that changed since the merge base with `--base <ref>` (default `origin/main`, then `main`) |
| `scripts/spec-check.test.mjs` | Test of the spec check, with temp folders only |
| `scripts/spec-private.test.mjs` | Test that a private library can miss the part of a spec, and cannot have a part with no spec |
| `scripts/spec-hover.test.mjs` | Compares each `:hover` rule of `packages/css/styles/` with the States of the spec: a part with a hover look says it, and a part with "No change" has none |
| `scripts/spec-changed.test.mjs` | Test of `--changed`, with temp repos |
| `scripts/spec-props.mjs` | The props check of `--props`. It loads `packages/core/src/contracts/index.ts` (Node strips the types) and takes each exported contract by its name. For a spec with a contract, the prop names, the kind, the required mark, the enum values, the default and the fixture names must equal the contract. The Values cell gives an enum value in backticks, or in quotes when the vocabulary does not permit it as a name, such as `"search"`. A Prop row that cites an owner question (`Q-n` or `SQ-n`) skips the name and value checks. With no contract index, it passes |
| `scripts/spec-props.test.mjs` | Test of the props check, with temp folders only |
| `scripts/spec-tokens.mjs` | The token parity check of `--tokens`. `TOKEN_SOURCE` is the token source that `packages/tokens/AGENTS.md` names. The exported paths are the paths of the sets that `$themes` enables, without the set name. A path of the token table of `specs/README.md` is exported or marked proposal, and a marked path is not exported. A spec path is exported or in that table. A group path, for example `type.button`, counts as exported when a token is under it. `expandRange` gives no items and 1 problem for a range of more than 100 items |
| `scripts/speed-check.mjs` | Runs turbo twice and fails when the second run has a cache miss. `--from-file <file>` reads a saved summary |
| `scripts/speed-check.test.mjs` | Test of the speed check |
| `scripts/staged-lint.mjs` | Runs ESLint (`.mjs`, `.cjs`, `.js`, `.ts`, `.tsx`, `.mts`, `.astro`, `.svelte`), Stylelint and Prettier on the staged files only. A staged `.astro` file of `packages/astro`, `.svelte` file of `packages/svelte` or `.ts` or `.tsx` file of `packages/react` also starts the type check of that package. It fails when git cannot list the files |
| `scripts/staged-lint.test.mjs` | Test of the staged lint plan |
| `scripts/redline-staged.mjs` | RL-1 and RL-2 on the staged files, or on a commit message with `--message <file>` |
| `scripts/redline-staged.test.mjs` | Test of the staged check |
| `scripts/hook-redlines.mjs` | The entry of the Claude Code hook. It loads `hook-rules.mjs` inside a `try`, so a failed import blocks the call |
| `scripts/hook-rules.mjs` | The rules of the Claude Code hook: RL-1, RL-2 and RL-4 before each edit and command, and DS-4 before each edit. `rootOf` finds the repo root from the edited file, so each worktree of the project is checked |
| `scripts/hook-redlines.test.mjs` | Test of the Claude Code hook |
| `scripts/vocab-edit.mjs` | DS-4 for the Claude Code hook: the vocabulary check on the lines that an edit adds |
| `scripts/vocab-edit.test.mjs` | Test of the vocabulary check of the hook |
| `scripts/hooks-wiring.test.mjs` | Test that the git hooks and the settings call scripts that exist, and that `pre-push` runs only the light checks |
| `scripts/pre-push-base.test.mjs` | Test of the base that `pre-push` gives to the checks, with a temp repo and 4 remotes |
| `scripts/workspace.test.mjs` | Test of the workspace files |
| `scripts/boundaries.test.mjs` | Test of the boundaries rule, from the repo root and from a package folder |
| `scripts/packages.test.mjs` | Test of the package rules, for each package, `react` too: scope, `publishConfig`, `repository`, keywords, `engines`, README, exports, no outside runtime dependency, Vitest |
| `scripts/release.test.mjs` | Test of Changesets, `make pkg pack`, the size budget and the rule that no script publishes. The size budget covers each public package |
| `scripts/git-env.mjs` | Clears the `GIT_*` variables, so a test that makes a temp repo never acts on the repo of a git hook |
| `scripts/git-env.test.mjs` | Test that the temp-repo tests leave the repo of `GIT_DIR` alone, and that `pre-push` clears the local git variables |
| `scripts/ci-lint.mjs` | Lints each workflow file with actionlint. `NEW_RUNNERS` lists the GitHub runners that this actionlint does not know |
| `scripts/ci-lint.test.mjs` | Test of the workflow lint and of the content of the 4 workflows |
| `scripts/ci-checks.mjs` | Reads the commands of `make check` with `make -n` and the `run` lines of a workflow, and gives the commands that the workflow does not run |
| `scripts/ci-base.test.mjs` | Test that a pull request selects each changed package with the base of `ci.yml`, also when `main` moved or took the branch. It runs turbo in small git repos in a temp folder |
| `scripts/ci-checks.test.mjs` | Test that `ci.yml` runs each command of `make check` and the size budget, that a checkout as in CI finds the merge base, and that a push to `main` cancels no run |
| `scripts/ci-passed.test.mjs` | Test that the job `CI passed` waits for each other job of `ci.yml`, always runs, and fails when a job did not succeed. GitHub takes a skipped required check as passed, so the job must run also after a cancelled run |
| `scripts/ci-parts.test.mjs` | Test that `SHARD` splits only the libraries, that `LIBRARY` runs 1 of them alone, also `react`, that the fixture commands stop for `react`, what `test pages-parity` runs, that part 1 runs the other packages whole, that `ci.yml` runs each part of each library, that `ci.yml` tests each fixture app in Chromium and in WebKit in its own job, that 1 more job checks the packed packages and the size budget, that `nightly.yml` checks each known fault in 1 job and gives each fault of the measures its own job, and that the jobs of `nightly.yml` and of `release.yml` together run each command of `make check-all`. No job runs 2 groups of faults at once, because the page tests are then too slow for their limit on a machine with 4 cores |
| `scripts/docs-inputs.mjs` | Finds each path of `docs/` in the code of a package that the inputs of its `test` task do not list |
| `scripts/docs-inputs.test.mjs` | Test of the docs inputs, and of the tasks that a commit of `docs/` selects |
| `scripts/astro-files.test.mjs` | Test of the lint, the layer rule, the format and the type check of the `.astro` files |
| `scripts/svelte-files.test.mjs` | Test of the lint, the layer rule, the format, the type check and the shipped files of the Svelte package, and that the 2 libraries have the same commands |
| `scripts/react-files.test.mjs` | Test of the lint, the layer rule, the rules of hooks, the shipped files, the commands and the Storybook port of the React package |
| `scripts/design-rules.mjs` | Reads the rule sections of `docs/design/` by ID, and the allowed values of their tables: spacing, padding, border, corners, type, palette and motion |
| `scripts/design-css.mjs` | Reads the CSS of a style file or of the `<style>` blocks of a component into declarations with line numbers, and finds the nearest palette colour |
| `scripts/design-drift.mjs` | Finds each declaration value outside the rules, with the rule ID and the nearest allowed value |
| `scripts/design-check.mjs` | The design drift check. With no path it reads the changed lines of `packages/`. `--all` reads each style file. A path reads that file. `--json` prints JSON. It allows 1 px and -1 px in the clip box of `visually-hidden.css` (DS-3) |
| `scripts/design-check.test.mjs` | Test of the design rules, the drift check, the examples of `ds-design-drift` and its rule book |
| `scripts/design-refs.mjs` | Writes or checks `.claude/skills/ds-design-drift/references/rules.md`, the copy of each rule section with its ID |
| `scripts/changed-images.mjs` | Lists each baseline image that changed since the merge base with `TURBO_SCM_BASE` (default `origin/main`). In CI it also writes a table to the job summary, with each image before and after. It finds no fault: it exits 1 only when git fails. If the base is a commit that a new history left out, it says so and exits 0 |
| `scripts/changed-images.test.mjs` | Test of the list and the table, in a temp repo |
| `scripts/faults.mjs` | Puts each known fault in a temp copy, runs the 1 layer that must find it, and exits 1 when no test fails, when no test runs or when the tests fail with no fault. `FAULTS` takes ids or layers. An image fault can also change the pages of the guide and the examples that its field `also` names, but no other component. A change of an example is no catch. An image fault that stops a story before its image is broken, not caught or missed: it proves nothing. The page faults, the image faults, the Svelte faults and the others run at the same time, each in its own copy |
| `scripts/faults-core.mjs` | The known faults of the layer `core` |
| `scripts/faults-data.mjs` | The known faults of the layers `css`, `render` and `tokens`, and the full list `faults`: id, layer, the text to find, the text to put in, and the tests to run. [Test a component](../docs/guides/test-a-component.md) tells when to add one |
| `scripts/faults-page.mjs` | The known faults of the layer `page`, which run in the fixture app |
| `scripts/faults-browser.mjs` | The known faults of the layers `story`, `image` and `measure`, which run in a browser |
| `scripts/faults-svelte.mjs` | The known faults of the layers `svelte-render` and `svelte-story`, in the files of the Svelte library |
| `scripts/faults-paths.mjs` | The path of a component of each library, a behaviour or a style, for the lists of faults |
| `scripts/faults-layers.mjs` | Copies the repo, runs each layer and counts the failed tests. The page layer uses the `test` command of the fixture app, so its test files run 1 at a time, as in the fixture check. The output ends with the name and the message of each failed test. For the images, it also finds each story that fails with another error than a changed image |
| `scripts/faults.test.mjs` | Test of the fault check. It fails when the text of a fault is not in its file exactly 1 time, so a change of that line also changes the fault |
| `scripts/fixture-check.mjs` | Packs the packages that the app needs, installs the tarballs in a temp copy of the app, checks each entry and each named import, checks the types, builds the app and runs its browser tests in each browser of `FIXTURE_BROWSERS` (`chromium`, `webkit` or both, default `chromium`). `--app astro` is the default: `fixtures/astro-app` with `astro check`. `--app sveltekit` uses `fixtures/sveltekit-app` with `svelte-check`, and `--app react` uses `fixtures/react-app` with `tsc`. `--if-changed` skips the app when none of its packages changed since `TURBO_SCM_BASE` (default `origin/main`). `--verify <app>` runs only the export check |
| `scripts/fixture-check.test.mjs` | Test of the fixture check: a missing export fails it |
| `scripts/fixture-browser.mjs`, `scripts/fixture-browser.test.mjs` | Runs the browser tests of the fixture check. In CI, WebKit runs in the pinned Docker image of Playwright ([ADR 0036](../docs/adr/0036-webkit-tests-in-the-playwright-image.md)). The test fails when the image has another Playwright version than a fixture app |
| `scripts/fixture-apps.test.mjs` | Test of what the SvelteKit app and the React app install. The React app has the versions of the catalog, and no framework or router |
| `scripts/fixture-copied.mjs`, `scripts/fixture-copied.test.mjs` | Puts the code of the Code panel in the temp copy of an app, with 1 page for each example, composition and screen. It takes the code from `copied-code.test.ts` of the library |
| `scripts/component-guides.mjs`, `scripts/component-guides.test.mjs` | Writes the `AGENTS.md` of each component folder of Astro, Svelte and React from its files and imports. `--check` fails when one is old |
| `scripts/component-folders.mjs` | Finds a file of a component that is missing or outside its folder. `ENDINGS` gives the file ending of each library. In a private library, a helper of `src/test/` can have 1 user, because the other components that use it are not built yet. `component-guides.mjs --check` runs it |
| `scripts/fixture-names.test.mjs` | Test of the import reader of the fixture check: each import form gives the right names |
| `scripts/install-line.test.mjs` | Test of the README of each library, React too: its first install line names each package that an example imports |
| `scripts/readme-components.mjs` | Writes the component list in the README of each library (a private library lists only the components that it has): the name with a link to its story in the published Storybook, and the use from `packages/core/advice/` |
| `scripts/readme-components.test.mjs` | Test of the component list: it is up to date, it is the same in each library (a private library: for the components that it has), and the `homepage` of a library is its Storybook |
| `scripts/release-dry-run.mjs` | The steps of the release (`STEPS`). With no option it runs the dry run in a temp copy. `--report` prints the versions, the changelog and the package contents. `--notes <tag>` prints the changelog entry of a tag. `--tags` prints the tag of each current version that git has, and fails when it has none. `--check-tags` fails when 1 of them is missing. Each option leaves out the private packages |
| `scripts/release-check.mjs` | Checks that the `repository` field of each package names this repo and its folder. `--environment <name>` asks GitHub, through `gh`, if the environment has a required reviewer. `--names` asks npm, through `npm view`, if each public package has its name, and fails when 1 is missing |
| `scripts/release-check.test.mjs` | Test of the release check, with temp folders, a fake `gh` and a fake `npm` |
| `scripts/release-dry-run.test.mjs` | Test that the dry run calls no publish command and no tag push, and of its report, `--tags` and `--notes` |
| `scripts/release-package-tags.test.mjs` | Test that the tag steps of `release.yml` put each package tag on the origin, and stop when git makes none. It runs the text of the steps in a temp repo where git has no name |
| `scripts/release-workflow.test.mjs` | Test that `release.yml` runs the steps of the dry run, publishes only after `verify` and `fixtures`, starts from a version tag, and never publishes after a start by hand |
| `scripts/release-notes.mjs` | Joins the changelogs of the packages for the GitHub release of a version tag. It gives an equal change 1 time, and fails when the tag is not the version of each public package. A private package is not in the notes |
| `scripts/release-notes.test.mjs` | Test of these notes, with temp folders |
| `scripts/release-tag.mjs` | Checks the tag that starts a release: it equals the version of each public package, no changeset waits, and its commit is on `main` |
| `scripts/release-tag.test.mjs` | Test of the tag check, with small git repos in a temp folder |
| `scripts/figma-check.mjs`, `scripts/figma-check.test.mjs` | The test uses token files in a temp folder. The script checks `packages/tokens/tokens.json` against the DTCG and Tokens Studio multi-set form: each token has `$value` and `$type` (a group `$type` counts, and an object with no child token or group is a token), each set is in `$metadata.tokenSetOrder` and active in a theme of `$themes`, each alias `{a.b}` resolves in the sets of each theme, and no alias loops. When no path is given and the file is missing, it prints that the file is missing and exits 0 |
| `scripts/token-lint.mjs` | The token lint (DS-3): each `var(--ui-*)` on a changed line of a code file in `packages/` names a token of `tokens.json`. Each set counts, also a set with the status `source`. A token path `a.b.c` is `--ui-a-b-c`. A name built at run time is not read. `--all` reads each line. Without `tokens.json` it exits 0 |
| `scripts/token-lint.test.mjs` | Test of the token lint, with temp repos for the changed-line scope |
