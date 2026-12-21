---
name: ds-release
description: "Prepare a release of the design library packages with Changesets, and check the packages before the owner releases them. Use when asked to add a changeset, see the next versions, check the packages or prepare a release."
---

# ds-release

Bottom line: an agent prepares the release and checks it. Agents never publish a package and never push a tag (RL-4). The owner starts each release.

## Add a changeset

1. Run `pnpm exec changeset`, or write the file in the shape of [templates/changeset.md](templates/changeset.md).
2. Select each package that the change touches, and the bump: `patch`, `minor` or `major`.
3. Write 1 line for the changelog, in the words of the user of the package.
4. Commit the new file in `.changeset/` with the change.

## Check before a release

1. Run `pnpm exec changeset status` and read the next versions.
2. Run `make pack-check`. It runs `publint` and `attw` on the packed form of each package.
3. Run `make size-check`. It fails when a package is over its size budget.
4. Run `make redline-release`. It fails on a publish command or a tag push outside a manual workflow.
5. Report the versions and each exit code to the owner.

## Rules

- Agents never publish a package. Do not run a publish command, even when a person asks for it in the session.
- Agents never push a tag. Do not run a tag push.
- Do not run `changeset version` or `changeset tag`. The manual release workflow runs them.
- Each package keeps `publishConfig` with public access and provenance.

## References and examples

- [references/release-roles.md](references/release-roles.md): what an agent does and what the owner does.
- [templates/changeset.md](templates/changeset.md): the shape of a changeset file.
- [examples/good-changeset.md](examples/good-changeset.md): a patch for a fix, in the words of the user.
- [examples/bad-changeset.md](examples/bad-changeset.md): a wrong bump and a line for the author, not the user.
