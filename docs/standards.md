---
description: "The register of each standard, best practice and rule of the design library, with why, source and the check that enforces it."
tags: [docs, standards]
timestamp: 2026-12-20T21:30:00Z
---

# Standards register

Bottom line: this register lists each rule that the project follows. Each row gives the reason, the source and the check that enforces it. `make docs standards` fails when a rule row names no command or check.

## How to read this register

- Source: the file that states the rule. `AGENTS.md` and `CLAUDE.md` are in the repo root. A guide is in `docs/`.
- Check: the command or hook that fails when a change does not follow the rule. A check with the state "planned" has no code yet. The phase that adds it is named.
- The state "live" means that `make check` or a hook runs the check today. A live check fails when the rule breaks. The target `make docs standards` fails on a live row with another check. A live check is `make <group> <command>` or `make <target>` of `Makefile` or `mk/*.mk`, or `node --test <file>` of a file that exists.
- The state "manual" means that a person checks the rule, and no phase plans a command.

## Red lines

The rules in this table have no exception. Each rule has a proof command.

| Rule | Why | Source | Check | State |
|---|---|---|---|---|
| RL-1: no tracked file holds a secret, a token or the content of `.env` | A leaked key in a public repo cannot be undone | `AGENTS.md` | `make redline secrets` | live |
| RL-2: no tracked file and no commit message names the import source | The repo must stand alone | `CLAUDE.md` | `make redline source` | live |
| RL-3: each third-party font, icon set and data set has a row in the licence register, with a licence of the list of open licences | A user must be free to ship the package | `AGENTS.md` | `make redline licences` | live |
| RL-4: no agent publishes a package, pushes a tag or starts a release | A release is an owner decision | `AGENTS.md` | `make redline release` | live |
| Each package has the name of the kit in front, and the public packages share 1 version | A user sees which packages belong together and fit | `docs/adr/0029-package-names-and-one-version.md` | `node --test scripts/release.test.mjs`, `node --test scripts/packages.test.mjs` | live |
| The release dry run calls no publish command and no tag push, and `release.yml` publishes only for a version tag that equals the version of each package | A start by hand cannot release, and a release has the versions that the checks saw | `docs/adr/0031-a-tag-starts-the-release.md` | `node --test scripts/release-dry-run.test.mjs`, `node --test scripts/release-workflow.test.mjs`, `node --test scripts/release-tag.test.mjs` | live |

## Process rules

| Rule | Why | Source | Check | State |
|---|---|---|---|---|
| Run `make check` before each commit | One gate gives one proof that the repo is green | `AGENTS.md` | `make check` | live |
| A push runs only the light checks, and the job `CI passed` waits for each other job of `ci.yml` | A slow hook makes people skip it | `docs/adr/0035-light-checks-before-a-push.md` | `node --test scripts/hooks-wiring.test.mjs`, `node --test scripts/ci-passed.test.mjs` | live |
| Each Markdown link resolves | A broken link sends a reader to nothing | `docs/README.md` | `make docs all` | live |
| Each guide has a row in the docs index | A reader finds each guide from one place | `docs/README.md` | `make docs standards` | live |
| Each rule row of this register names a command or a check | A rule with no check is a wish | `docs/standards.md` | `make docs standards` | live |
| A change passes the red-line hook before a write or a command | A hook stops a break before it is on disk | `AGENTS.md` | `node --test scripts/hook-redlines.test.mjs` | live |
| A commit passes the git hooks | A local gate stops a break before CI | `AGENTS.md` | `node --test scripts/hooks-wiring.test.mjs` | live |
| Plans and task files stay in `tmp/plan/` and are never committed | The plan is a local working file | `CLAUDE.md` | `manual review of git status` | manual |
| A lasting decision goes to an ADR in the docs folder, which is planned, phase 1 | A later reader finds the reason | `CLAUDE.md` | `manual review of the change` | manual |

## Code rules

| Rule | Why | Source | Check | State |
|---|---|---|---|---|
| Scripts are plain `.mjs` modules; the hook and red-line scripts use only the Node standard library, and another check script can import a pinned workspace dev tool | No build step, and no dependency to patch in the scripts that guard the repo | `AGENTS.md` | `node --test scripts/standards-check.test.mjs` | live |
| Each module has 300 lines or less | Small modules are easy to read and test | `AGENTS.md` | `node --test scripts/standards-check.test.mjs` | live |
| Each package installs from its packed tarball in an Astro app, a SvelteKit app and a React app outside the workspace, each app builds, and each component works in Chromium and WebKit | A package can pass its own tests and still fail for a user | `fixtures/astro-app/AGENTS.md` | `make pkg fixture` | live |
| DS-4: vocabulary | One word has one meaning in a spec, a prop, a token and a Figma file, and an agent fixes only its own lines | `docs/standard/design-standard.md` | `make docs vocab`, `node --test scripts/vocab-edit.test.mjs` | live |
| Use approved terms in prose: deny words that are lower-case or have 1 capital, and qualified deny words | A common word in another sense is correct prose, so a tool cannot judge it | `docs/standard/vocabulary.md` | `manual review of the change` | manual |
| Code has no comments or docstrings; facts go to `AGENTS.md` | One place holds the facts, so they do not drift | `AGENTS.md` | `manual review of the change` | manual |
| Each script has a test | A gate that has no test can fail without a sign | `AGENTS.md` | `manual review of the change` | manual |
| SK-1 to SK-7: each skill has a reference, a template, good and bad examples and eval cases, and each agent has eval cases | A case shows when a change breaks a skill or an agent | `docs/standard/skill-standard.md` | `make skill lint` | live |
| Each eval case of a changed skill or agent passes | A model run shows the result that the layout check cannot | `docs/standard/skill-standard.md` | `make skill evals` | manual |

## Writing rules

| Rule | Why | Source | Check | State |
|---|---|---|---|---|
| Each guide is in Simplified Technical English | Users and agents read the guide with no doubt | `docs/README.md` | `house-rules:ste` skill | manual |
| Each guide has a front matter block with a description, tags and a timestamp | Tools find and date a guide | `docs/README.md` | `house-rules:frontmatter` skill | manual |
| No guide names the import source; write "the import source" | RL-2 holds for each file | `docs/README.md` | `make redline source` | live |

## Design rules

These rules come from the design system guide and `docs/design/`. Some checks are written in later phases.

| Rule | Why | Source | Check | State |
|---|---|---|---|---|
| A package never imports from a package on its right in the layer chain | A one-way chain keeps each layer replaceable | `docs/design-system.md` | `import lint` | planned, phase 1 |
| DS-3: `--ui-*` variables only | A theme can then change each value | `docs/standard/design-standard.md` | `make design changed` finds a raw colour or size on a changed line; `make token lint` finds a `var(--ui-*)` on a changed line that names no token of `packages/tokens/tokens.json` | live |
| A component style uses only the values of `docs/design/`: spacing (L-1), border and focus ring (L-4), corners (L-5), fonts and type roles (T-1, T-2), the palette (C-1, C-2) and motion (M-3, M-5, K-2, S-3) | A component that drifts from the rules breaks the look of the system | `docs/design/README.md` | `make design changed` | live |
| The rule book of the skill `ds-design-drift` is the current copy of `docs/design/` | The skill and the reviewer must read the rules that apply now | `docs/design/AGENTS.md` | `make design refs-check` | live |
| A token layer refers only to the layer before it | A change stays local to one layer | `docs/design-system.md` | `token layer lint` | planned, phase 3 |
| Each spec has the sections of the template, rule IDs that `docs/design/` gives, DS-1 to DS-7 rows, an index row and a vocabulary term | A spec that drifts from the standard gives the 3 libraries a wrong build | `specs/README.md` | `make spec all` | live |
| The Astro and the Svelte library have a part for each spec, and a spec for each part | A library with a missing part is not equal to the other | `docs/adr/0028-separate-libraries-equal-output.md` | `make spec all` | live |
| The Astro and the Svelte library share no code | Each library can be built, tested and released alone | `docs/adr/0028-separate-libraries-equal-output.md` | `node --test scripts/boundaries.test.mjs`, `node --test scripts/svelte-files.test.mjs` | live |
| The Astro and the Svelte library have the same stories, and each story draws the same HTML | The 2 libraries share no code, so nothing else sees a difference | `docs/adr/0028-separate-libraries-equal-output.md` | `make test affected` runs `e2e/parity` | live |
| Each component has one spec, and the 3 libraries follow it | The 3 libraries stay in parity | `docs/design-system.md` | `ds-parity-checker` agent | planned, phase 4 |
| DS-1: accessibility check | All users can use each component | `docs/standard/design-standard.md` | `ds-a11y-reviewer` agent | planned, phase 4 |
| DS-2: token contrast | Text stays readable in each theme and mode | `docs/standard/design-standard.md` | `make token test` | live |
| No colour, font, icon set or scale is the default theme before the owner picks the design direction | The owner judges the look | `docs/design-system.md` | `owner decision, see the profile` | manual |
| The stories of a component, a composition and a layout are in the group of their level | A developer sees which part stands alone and which part joins others | `docs/standard/design-standard.md` | `make test affected` | live |
| DS-5: focus visible | A keyboard user must see where the focus is | `docs/standard/design-standard.md` | `ds-a11y-reviewer` agent | planned, phase 4 |
| DS-6: target size | A user with a pointer or a finger hits a control with no error | `docs/standard/design-standard.md` | `ds-a11y-reviewer` agent | planned, phase 4 |
| DS-7: reduced motion | A user who asks for less motion gets none | `docs/standard/design-standard.md` | `ds-a11y-reviewer` agent | planned, phase 4 |

## Standards in use

These external standards and practices come from the plan. Their checks are written in later phases.

| Rule | Why | Source | Check | State |
|---|---|---|---|---|
| WCAG 2.2 AA: each component meets level AA | All users can use each component | `docs/design-system.md` | `make test affected` runs axe on each story, in light and dark | live |
| WAI-ARIA Authoring Practices: each widget follows the pattern of its role | Keyboard and screen reader users get the expected behaviour | `docs/design-system.md` | `ds-a11y-reviewer` agent | planned, phase 4 |
| DTCG token format: `tokens.json` stays in the DTCG and Tokens Studio multi-set form that Figma tools import | A design tool and the build read the same file | `docs/design-system.md` | `make token figma` | live |
| Semver with Changesets: each package change has a changeset and a version | A user knows the size of each change before an update | `docs/design-system.md` | `changeset status` | planned, phase 5 |
| Coverage target: 90 percent or more in `core` and `tokens` | Behaviours and the token build stay tested | `docs/design-system.md` | `make test affected` | live |
| Size budget: the JS and CSS size of each package stays in budget | A user ships less code | `docs/design-system.md` | `make pkg size` | live |
| Visual regression: each story matches its committed screenshot in light and dark mode | A change of the look needs a review of the image | `docs/adr/0006-self-hosted-visual-regression.md` | `make test visual`, run for each library | live |
| Each story of the static Storybook has no measured render fault, and does not depend on the story before it | A person goes from story to story in 1 page, and the story tests do not | `docs/adr/0022-measure-each-story.md` | `make test measure`, run by `ci.yml` for each library | live |
| Test layers: each test is in the cheapest layer that can see its fault | A fault shows early, and in 1 place | `docs/guides/test-a-component.md` | `make test faults`, `node --test scripts/faults.test.mjs` | live |
| A test is seen to fail before the change is done | A test that cannot fail proves nothing | `docs/guides/test-a-component.md` | `manual review of the change` | manual |
