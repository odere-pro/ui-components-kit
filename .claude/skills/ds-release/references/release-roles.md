---
description: "What an agent does and what the owner does in a release."
tags: [skills, ds-release, reference]
timestamp: 2026-12-21T12:54:24Z
---

# The roles in a release

Bottom line: an agent prepares and checks. The owner releases. Red line RL-4 in [standards.md](../../../../docs/standards.md) holds the rule.

| Step | Agent | Owner |
|---|---|---|
| Add a changeset | Yes | Yes |
| Read the next versions | Yes | Yes |
| Run `make pkg pack`, `make pkg size` and `make redline release` | Yes | Yes |
| Bump the versions and write the changelogs, in a pull request | Yes, when the owner asks for the release | Yes |
| Set the version tag that starts the release | No | Yes |
| Approve the environment `npm` | No | Yes |
| Publish a package or push the tag of a package | No | The release workflow, started by the tag of the owner |
