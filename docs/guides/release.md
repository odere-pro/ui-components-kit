---
description: "How a package gets to npm: the names, the 1 version, the changesets, the dry run, and the tag of the owner that starts a release."
tags: [guide, release]
timestamp: 2026-12-26T13:00:00Z
---

# Release the packages

Bottom line: a contributor adds a changeset with each package change and runs the dry run. Only the owner starts a release: a version tag, such as `v1.2.3`, starts the workflow `release.yml`. No agent publishes a package or pushes a tag (red line RL-4 in [the standards register](../standards.md)).

## How a package gets to npm

A package goes to npm in 1 of 2 ways. The first way makes its name. The second way is for each release.

| Way | When | Who starts it | Where it runs | Provenance |
|---|---|---|---|---|
| By hand, version 0.0.0 | 1 time for each new package | The owner, in a terminal, after `pnpm login` | The Mac of the owner | No |
| The workflow `release.yml` | Each release | The owner, with a version tag | GitHub Actions, after the approval of the owner | Yes |

npm lets a workflow publish a package only when the package exists. That is the one reason for the way by hand.

A change takes this path to a user:

1. A contributor adds a changeset with the change, and the pull request goes into `main`.
2. A pull request sets the versions and writes the changelogs. It goes into `main` when its checks are green.
3. The owner sets the tag `v` and the version on `main`. The tag starts `release.yml`.
4. The workflow compares the tag with the version of each package, and runs all checks.
5. The owner approves the environment `npm`. The workflow builds and publishes each package.
6. The workflow adds 1 tag and 1 GitHub release for each package, then 1 GitHub release for all packages.
7. The plugins of `odere-pro/ui-components-marketplace` follow with their own release.

### The packages and their names

Each name is `@odere-pro/ui-components-kit-` and the name of the folder. The names show that the packages belong together ([ADR 0029](../adr/0029-package-names-and-one-version.md)).

| Package | Who installs it |
|---|---|
| `@odere-pro/ui-components-kit-astro` | An Astro app |
| `@odere-pro/ui-components-kit-svelte` | A Svelte or SvelteKit app |
| `@odere-pro/ui-components-kit-react` | A React 19 app |
| `@odere-pro/ui-components-kit-css` | Each app, for the theme and the fonts |
| `@odere-pro/ui-components-kit-core` | An app that calls the behaviour code in its own scripts |
| `@odere-pro/ui-components-kit-icons` | An app that draws an icon alone |
| `@odere-pro/ui-components-kit-markdown` | An app that reads Markdown |
| `@odere-pro/ui-components-kit-tokens` | An app that needs only the design values |

The 3 libraries depend on `core`, `css`, `icons` and `markdown`, and `css` depends on `tokens`. npm installs these packages with the library. The packages `test-kit` and `parity` are private and never go to npm.

### The version

- All public packages have the same version. The group `fixed` in `.changeset/config.json` holds them, and a test compares the group with `packages/`.
- The first release is 0.4.0. Before it, each `package.json` has the version 0.3.0, and the changesets make 0.4.0 from it. npm never gets 0.3.0.
- A private package is in the list `ignore` of the same file. The release does not change its version and keeps its changesets for later. No package of `packages/` is private now.
- 1 changeset gives a new version to each package, also to a package with no change. The largest bump counts.
- The plugins `astro-kit` and `svelte-kit` have the same major and minor number as the packages. Their patch number is their own.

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
| `node scripts/release-check.mjs` | Checks the `repository` field of each package. `--environment npm` checks that the environment has a required reviewer. `--names` checks that npm has the name of each public package |
| `make pkg fixture` | Packs each package, installs the tarballs in the fixture app of each library outside the workspace, and builds it. `LIBRARY=svelte` runs 1 app only |

The dry run changes no file of the checkout. A test proves that it calls no publish command and no tag push: `node --test scripts/release-dry-run.test.mjs`.

## The steps of release.yml

2 events start the workflow. [ADR 0031](../adr/0031-a-tag-starts-the-release.md) tells why.

| Start | Who | What runs |
|---|---|---|
| A tag of the shape `v1.2.3` | The owner | `verify` and `fixtures`, then `publish` after the approval |
| Run workflow on `main`, by hand | The owner | `verify` and `fixtures`. This is the dry run on GitHub. It cannot publish |

A tag of 1 package, such as `@odere-pro/ui-components-kit-css@0.4.0`, starts nothing. Its name does not have the shape. GitHub also starts no run for a tag that a workflow pushes with its own token.

| Job | Rights | Steps |
|---|---|---|
| `verify` | Read only. The checkout keeps no token | For a tag, the check of the tag, the check of the environment `npm`, and the check of the names on npm. Then the install, the check of the `repository` field, `make test all`, `changeset version`, the build, `make pkg pack`, then the report of the versions, the changelog and the package contents to the job summary |
| `fixtures` | Read only. The checkout keeps no token | 1 job for each library, at the same time as `verify`: the install, then `make pkg fixture`. With `make test all` in `verify`, this is the whole of `make check-all` |
| `publish` | Write to the repo, and an OpenID Connect (OIDC) token for npm. It waits for the approval of the environment `npm` | Install with no dependency scripts, the check of the tag, the build, the check of the `repository` field, the check of the names on npm, a name for git, the publish with provenance, the missing tags, the check that each package has its tag, the push of the tags, one GitHub release for each tag, and one GitHub release for all packages |

`make test all` runs with `TURBO_CONCURRENCY` set to 1 in `verify` and in the nightly run. So the machine of GitHub tests 1 library at a time. With the 3 libraries at the same time, a long story passes its limit of 15 s.

`node scripts/release-tag.mjs <tag>` is the check of the tag. It stops the run in each of these cases:

- The version of a public package is not the version of the tag.
- A changeset waits in `.changeset/`. Then the version pull request is missing, or a later change came in.
- The commit of the tag is not on `main`.

`node scripts/release-check.mjs --names` is the check of the names. It asks npm for each public package. If npm does not have a name, the run stops before the first package goes out. So a new library can wait on `main` for its name.

The workflow changes no version and pushes no commit. So a merge into `main` during a run changes nothing in the release. The tags and the release notes of the packages go out also after a partial publish. The release for all packages goes out only when each step before it passed.

The publish uses npm trusted publishing. The `publish` job gets a short-lived OIDC token from GitHub (`id-token: write`). The repo and the workflow hold no npm token.

- `changeset publish` calls pnpm. pnpm 12.14 gets the token itself and does not call the npm CLI.
- The workflow sets `PNPM_CONFIG_PROVENANCE`. pnpm 12 does not read `NPM_CONFIG_PROVENANCE` or `publishConfig.provenance`.
- npm refuses the provenance of a package when its `repository.url` is not this repo. `node scripts/release-check.mjs` checks that field.

## Steps of the owner

Do these steps once, before the first release.

1. Create the organisation `odere-pro` on npmjs.com.
2. In the GitHub settings of the repo, add the environment `npm`. Add yourself as the required reviewer.
3. Run `node scripts/release-check.mjs --environment npm`. It must print `passed` before the first release.
4. Publish version 0.0.0 of each package by hand, as the next section tells. npm adds a trusted publisher only to a package that exists.
5. On npmjs.com, add a trusted publisher to each package, with the values of the table below.
6. Start the first release in less than 2 days. npm removes a trusted publisher that publishes nothing in that time.

If the environment `npm` does not exist, GitHub creates it with no reviewer when the `publish` job starts. Then no person approves the publish. The `verify` job does the same check as step 3 and stops the run.

| Field of the trusted publisher | Value |
|---|---|
| Organisation or user | `odere-pro` |
| Repository | `ui-components-kit` |
| Workflow filename | `release.yml`, with no path |
| Environment name | `npm` |
| Allowed actions | Select `npm publish`. By default, npm allows only a staged publish |

npm compares each value in upper and lower case.

The npm CLI can add the trusted publisher too. Run `npm login`, then this command for each package. npm asks for a confirmation in the browser:

```bash
npm trust github @odere-pro/ui-components-kit-astro --repo odere-pro/ui-components-kit --file release.yml --env npm --allow-publish
```

`npm trust list <package>` shows the result. npm answers with the error E409 when the package has the publisher already.

### Publish version 0.0.0 by hand

Version 0.0.0 only makes the name of each package on npm. The workflow then publishes the first real version with provenance.

1. Check out a clean and current `main`. Each `package.json` must have the version 0.0.0.
2. Run `make dev install`, then `pnpm exec turbo run build`.
3. Run `pnpm login`.
4. Run `pnpm --recursive publish --access public --no-provenance`.
5. Read the package page on npmjs.com. npm can show the placeholder `0.0.0-stage` or no page for about 10 minutes. Wait before you call it a fault.

The command skips each version that npm has. You can thus run it again after a fault or for 1 more package.

Do not leave out `--no-provenance`. npm makes provenance only in a workflow, and each package asks for it in `publishConfig`.

Do not use `npm publish` in a folder of the checkout. It keeps the range `workspace:*` in the dependencies, and then no user can install the package.

### Remove a wrong name

The owner can remove a package from npm in the first 72 hours, when no other package on npm depends on it. Do not use a name that you removed for a new package. npm closes it for 24 hours, and a version number is never free again.

1. Run `npm login`.
2. Run `npm unpublish <package> --force` for each package. Remove the libraries first, then `css`, then the other packages. npm asks for a confirmation in the browser.
3. If npm refuses, mark the package as deprecated. The text names the new package.

Do not use `pnpm unpublish` for this step. It accepts only a typed code from an authenticator app.

### Add a package after the first release

A new library stays private until it is complete. Then it is public on `main`, and each release stops until npm has its name.

An agent can do these steps:

1. Remove `"private": true` from its `package.json`, and give it the version of the group. In `.changeset/config.json`, move its name from `ignore` to `fixed`.
2. Add a changeset that tells that the library is new.
3. Run `make pkg pack`, `make pkg size` and `make pkg fixture`. Then merge the change.

Only the owner does the next steps, 1 time for each package. Version 0.0.0 comes from a copy, so no tracked file changes. The example is `react`.

1. Check out a clean and current `main`. Run `make dev install`, then `pnpm exec turbo run build`.
2. Pack the library. pnpm writes the real versions in the place of `workspace:*`:

   ```bash
   pnpm --filter @odere-pro/ui-components-kit-react pack --pack-destination "$PWD/tmp/first-version"
   ```

3. Unpack it, and give the copy the version 0.0.0 with no provenance:

   ```bash
   cd tmp/first-version && tar -xzf ./*.tgz && cd package && npm pkg set version=0.0.0 && npm pkg delete publishConfig.provenance
   ```

4. Run `npm login`.
5. In the folder of the copy, see what npm would get. The version is 0.0.0, and no dependency has the range `workspace:*`:

   ```bash
   npm publish --access public --dry-run
   ```

6. Run the command of step 5 again without `--dry-run`.
7. Add the trusted publisher:

   ```bash
   npm trust github @odere-pro/ui-components-kit-react --repo odere-pro/ui-components-kit --file release.yml --env npm --allow-publish
   ```

8. In the checkout, run `node scripts/release-check.mjs --names`. It must print `passed`. npm can need 10 minutes to show a new name.
9. Start the release in less than 2 days. npm removes a trusted publisher that publishes nothing in that time.

## Steps for each release

An agent can do steps 1 to 3. Only the owner does steps 4 to 6.

1. Merge each pull request of the release into `main`.
2. Run `make pkg dry-run` and read the report. On GitHub, "Run workflow" of Release gives the same report.
3. Open the version pull request, as the next section tells. Merge it when its checks are green.
4. Set the version tag on `main`. Use the version of the pull request:

   ```bash
   gh api repos/odere-pro/ui-components-kit/git/refs -f ref=refs/tags/v1.2.3 -f sha="$(gh api repos/odere-pro/ui-components-kit/commits/main --jq .sha)"
   ```

5. The `verify` job takes about 15 minutes. When the run waits, open it on GitHub. Select "Review deployments", then `npm`, then "Approve and deploy".
6. Check the new versions on npmjs.com and the provenance mark of each package. npm can need 10 minutes to show them.
7. In `odere-pro/ui-components-marketplace`, take the facts of the new version into `astro-kit` and `svelte-kit`. Give both the same major and minor number. The owner tags them.

The workflow writes the GitHub release of the version tag from the changelogs, and that release takes the mark "Latest". To see its text before the tag, run `node scripts/release-notes.mjs v1.2.3` with the version of the packages. The owner can edit the release on GitHub, and a new run does not change it.

A push of the tag from a checkout does not work: the `pre-push` hook refuses each tag, so that no agent can push one. The command of step 4 sets the tag on GitHub.

### Open the version pull request

1. Make a branch from a current `main`.
2. Run `pnpm exec changeset version`. It sets the versions, writes the changelogs and removes the changesets.
3. Commit the files of `.changeset/` and `packages/` with the message "Version the packages".
4. Open the pull request, with the new version in its title.

If a new changeset comes into `main` before the tag, open 1 more version pull request.

## Continue a release that failed

| Where it stopped | What to do |
|---|---|
| The check of the tag | Remove the tag, correct `main` with a pull request, then set the tag again |
| Another step of `verify`, by a fault in the code | Remove the tag, correct `main` with a pull request, then set the tag again |
| A step of `publish`, or a fault of GitHub or npm | Select "Re-run failed jobs" on GitHub. The run uses the same commit and does only the work that is missing |

The owner removes a tag with this command:

```bash
gh api -X DELETE repos/odere-pro/ui-components-kit/git/refs/tags/v1.2.3
```

If npm already has 1 package of the version, do not remove the tag. A version number on npm is never free again. Run the failed jobs again, or release the next patch version.

- `changeset publish` publishes only the versions that npm does not have. It makes a tag only for a version that it publishes in the same run.
- `changeset git-tag` makes the tag of each version that has none, on GitHub too. It runs only after a publish step that passed.
- Git needs a name to make these tags. With no name, Changesets makes no tag and reports success. `node scripts/release-dry-run.mjs --check-tags` stops the job in that case.
- One step writes the GitHub release of each current package tag that has none. Such a release never takes the mark "Latest".
- The last step writes the release of the version tag when it has none. `scripts/release-notes.mjs` joins the changelogs of the packages for it.
