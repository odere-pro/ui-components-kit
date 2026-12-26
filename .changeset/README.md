# Changesets

Bottom line: each change to a package adds 1 changeset file in this folder. The version pull request turns the files into versions and changelogs.

1. Run `pnpm exec changeset`.
2. Select the packages that the change touches.
3. Select the bump: `patch`, `minor` or `major`.
4. Write 1 line for the changelog.
5. Commit the new file with the change.

Run `pnpm exec changeset status` to see the next versions, and `make pkg dry-run` to see the release report. No agent publishes a package. The owner starts each release with a version tag. [The release guide](../docs/guides/release.md) gives each step.
