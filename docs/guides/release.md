---
description: "How to add a changeset, see the next versions, run the release dry run, and the steps of the owner for a release."
tags: [guide, release]
timestamp: 2026-12-21T16:00:00Z
---

# Release the packages

Bottom line: a contributor adds a changeset with each package change and runs the dry run. Only the owner starts a release, from the manual workflow `release.yml`. No agent publishes a package or pushes a tag (red line RL-4 in [the standards register](../standards.md)).

## Add a changeset

1. Run `pnpm exec changeset`.
2. Select each package that the change touches.
3. Select the bump: `patch` for a fix, `minor` for a new feature, `major` for a change that breaks a user.
4. Write 1 line for the changelog, in the words of the user of the package.
5. Commit the new file in `.changeset/` with the change.

[The Changesets folder](../../.changeset/README.md) holds the pending changesets.

## See the next versions

1. Run `pnpm exec changeset status --verbose`.
2. Read the bump and the next version of each package.

## Run the dry run

`make pkg dry-run` runs the steps of the dry run of `release.yml` on the local checkout. It publishes nothing and pushes no tag.

1. Run `make pkg dry-run`. It runs `make check-all` first, so it takes as long as that check and about 10 s more.
2. Read the report: the next version of each package, its changelog entry and the files of its tarball.
3. If the report shows a wrong version, a missing changelog line or a wrong file, fix the changeset or the `files` field of the package. Then run the dry run again.

| Command | What it does |
|---|---|
| `make pkg dry-run` | Runs `make dev install`, the check of the `repository` field and `make check-all` in the checkout. Then, in a temp copy, it runs `changeset version`, the build and `make pkg pack`, and prints the report |
| `node scripts/release-dry-run.mjs --skip-checks` | The same, without `make check-all`. Use it for a fast look at the versions and the contents |
| `node scripts/release-dry-run.mjs --keep` | Keeps the temp copy and prints its path |
| `node scripts/release-check.mjs` | Checks the `repository` field of each package. `--environment npm` checks that the environment has a required reviewer |
| `make pkg fixture` | Packs each package, installs the tarballs in the fixture app of each library outside the workspace, and builds it. `LIBRARY=svelte` runs 1 app only |

The dry run changes no file of the checkout. A test proves that it calls no publish command and no tag push: `node --test scripts/release-dry-run.test.mjs`.

## The steps of release.yml

The workflow runs only when a person starts it on `main`. The input `dry-run` is true by default. It has 2 jobs.

| Job | Rights | Runs when | Steps |
|---|---|---|---|
| `verify` | Read only. The checkout keeps no token | Each run | With `dry-run` off, the check of the environment `npm`. Then the install, the check of the `repository` field, `make check-all`, `changeset version`, the build, `make pkg pack`, then the report of the versions, the changelog and the package contents to the job summary |
| `publish` | Write to the repo, and an OpenID Connect (OIDC) token for npm | `dry-run` is off and `verify` passed. It waits for the approval of the environment `npm` | Install with no dependency scripts, `changeset version`, the build, the check of the `repository` field, then a commit of the versions to `main`, the publish with provenance, the missing tags, the push of the tags and one GitHub release for each tag |

The commit stages only `.changeset/`, the `package.json` and the `CHANGELOG.md` files of the packages. The tags and the release notes go out also after a partial publish.

The publish uses npm trusted publishing. The `publish` job gets a short-lived OIDC token from GitHub (`id-token: write`). The repo and the workflow hold no npm token.

- `changeset publish` calls pnpm. pnpm 12.14 gets the token itself and does not call the npm CLI.
- The workflow sets `PNPM_CONFIG_PROVENANCE`. pnpm 12 does not read `NPM_CONFIG_PROVENANCE` or `publishConfig.provenance`.
- npm refuses the provenance of a package when its `repository.url` is not this repo. `node scripts/release-check.mjs` checks that field.

## Steps of the owner

Do these steps once, before the first release.

1. Create the organisation `odere-pro` on npmjs.com.
2. In the GitHub settings of the repo, add the environment `npm`. Add yourself as the required reviewer.
3. Run `node scripts/release-check.mjs --environment npm`. It must print `passed` before the first run with `dry-run` off.
4. Let the workflow push to `main`: the branch rules of `main` must let GitHub Actions push the version commit. The commit is not signed.
5. Publish version 0.0.0 of each package by hand, as the next section tells. npm adds a trusted publisher only to a package that exists.
6. On npmjs.com, add a trusted publisher to each package, with the values of the table below.
7. Start the first release in less than 2 days. npm removes a trusted publisher that publishes nothing in that time.

If the environment `npm` does not exist, GitHub creates it with no reviewer when the `publish` job starts. Then no person approves the publish. The `verify` job does the same check as step 3 and stops the run.

| Field of the trusted publisher | Value |
|---|---|
| Organisation or user | `odere-pro` |
| Repository | `ui-components-kit` |
| Workflow filename | `release.yml`, with no path |
| Environment name | `npm` |
| Allowed actions | Select `npm publish`. By default, npm allows only a staged publish |

npm compares each value in upper and lower case.

### Publish version 0.0.0 by hand

Version 0.0.0 only makes the name of each package on npm. The workflow then publishes 0.1.0 with provenance.

1. Check out a clean and current `main`. Each `package.json` must have the version 0.0.0.
2. Run `make dev install`, then `pnpm exec turbo run build`.
3. Run `pnpm login`.
4. Run `pnpm --recursive publish --access public --no-provenance`.

Do not leave out `--no-provenance`. npm makes provenance only in a workflow, and each package asks for it in `publishConfig`.

Do not use `npm publish` for this step. It keeps the range `workspace:*` in the dependencies, and then no user can install the package.

### Add a package after the first release

The release skips a package with `"private": true`. `@odere-pro/svelte` is private until its library is complete. The owner does these steps 1 time for such a package:

1. Remove `"private": true` from its `package.json`, and merge the change.
2. Run `make pkg pack`, `make pkg size` and `make pkg fixture LIBRARY=svelte`.
3. Make the name of the package on npm with version 0.0.0. Follow the section before this one, for this package only.
4. Add the trusted publisher to the package on npmjs.com, with the values of the table above.

## Steps for each release

1. Merge each pull request of the release into `main`.
2. Run `make pkg dry-run` and read the report.
3. On GitHub, open Actions, then Release, then Run workflow. Keep `dry-run` on. Read the job summary.
4. If the summary is correct, start a new run with `dry-run` off. Approve the `publish` job when GitHub asks.
5. Check the new versions on npmjs.com and the provenance mark of each package.

## Continue a release that failed

If a step after the version commit fails, start a new run with `dry-run` off. The new run does only the work that is missing.

- Do not merge a pull request before the new run. The new tags point at the last commit of `main`.
- Do not use "Re-run jobs". It checks out the old commit, and the push to `main` fails.
- `changeset version` finds no changeset and changes nothing.
- `changeset publish` publishes only the versions that npm does not have. It makes a tag only for a version that it publishes in the same run.
- `changeset git-tag` makes the tag of each version that has none, on GitHub too. It runs only after a publish step that passed.
- The last step writes the GitHub release of each current tag that has none.
