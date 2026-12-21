# Changesets

Bottom line: each change to a package adds 1 changeset file in this folder. The release workflow turns the files into versions and changelogs.

1. Run `pnpm exec changeset`.
2. Select the packages that the change touches.
3. Select the bump: `patch`, `minor` or `major`.
4. Write 1 line for the changelog.
5. Commit the new file with the change.

Run `pnpm exec changeset status` to see the next versions, and `make release-dry-run` to see the release report. No agent versions or publishes a package. The owner starts each release from the manual workflow. [The release guide](../docs/guides/release.md) gives each step.
