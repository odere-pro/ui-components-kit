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

`make release-dry-run` runs the steps of the dry run of `release.yml` on the local checkout. It publishes nothing and pushes no tag.

1. Run `make release-dry-run`. It runs `make check-all` first, so it takes as long as that check and about 10 s more.
2. Read the report: the next version of each package, its changelog entry and the files of its tarball.
3. If the report shows a wrong version, a missing changelog line or a wrong file, fix the changeset or the `files` field of the package. Then run the dry run again.

| Command | What it does |
|---|---|
| `make release-dry-run` | Runs `make install` and `make check-all` in the checkout. Then, in a temp copy, it runs `changeset version`, the build and `make pack-check`, and prints the report |
| `node scripts/release-dry-run.mjs --skip-checks` | The same, without `make check-all`. Use it for a fast look at the versions and the contents |
| `node scripts/release-dry-run.mjs --keep` | Keeps the temp copy and prints its path |
| `make fixture-check` | Packs each package, installs the tarballs in the fixture Astro app outside the workspace, and builds it |

The dry run changes no file of the checkout. A test proves that it calls no publish command and no tag push: `node --test scripts/release-dry-run.test.mjs`.

## The steps of release.yml

The workflow runs only when a person starts it on `main`. The input `dry-run` is true by default. It has 2 jobs.

| Job | Rights | Runs when | Steps |
|---|---|---|---|
| `verify` | Read only. The checkout keeps no token | Each run | Install, `make check-all`, `changeset version`, the build, `make pack-check`, then the report of the versions, the changelog and the package contents to the job summary |
| `publish` | Write to the repo, and an OpenID Connect (OIDC) token for npm | `dry-run` is off and `verify` passed. It waits for the approval of the environment `npm` | Install with no dependency scripts, `changeset version`, the build, then a commit of the versions to `main`, the publish with provenance, the push of the new tags and one GitHub release for each tag |

The commit stages only `.changeset/`, the `package.json` and the `CHANGELOG.md` files of the packages. The tags and the release notes go out also after a partial publish.

The publish uses npm trusted publishing. The `publish` job gets a short-lived OIDC token from GitHub (`id-token: write`). The repo and the workflow hold no npm token.

## Steps of the owner

Do these steps once, before the first release.

1. Create the organisation `odere-pro` on npmjs.com.
2. In the GitHub settings of the repo, add the environment `npm`. Add yourself as the required reviewer.
3. For each package, add a trusted publisher on npmjs.com: the repository `odere-pro/design-library`, the workflow file `release.yml` and the environment `npm`.
4. If npm does not let you add a trusted publisher to a package that does not exist yet, publish the first version of that package by hand from your own machine. Then add the trusted publisher.
5. Let the workflow push to `main`: the branch rules of `main` must let GitHub Actions push the version commit. The commit is not signed.

Do these steps for each release.

1. Merge each pull request of the release into `main`.
2. Run `make release-dry-run` and read the report.
3. On GitHub, open Actions, then Release, then Run workflow. Keep `dry-run` on. Read the job summary.
4. If the summary is correct, start a new run with `dry-run` off. Approve the `publish` job when GitHub asks.
5. Check the new versions on npmjs.com and the provenance mark of each package.

If the publish fails after the version commit, start a new run with `dry-run` off. Do not use "Re-run jobs": it checks out the old commit, and the push to `main` fails. `changeset version` finds no changeset and changes nothing. `changeset publish` publishes only the versions that npm does not have.
