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
| Run `make pack-check`, `make size-check` and `make redline-release` | Yes | Yes |
| Bump the versions and write the changelogs | No | The manual release workflow |
| Publish a package or push a tag | No | The manual release workflow, started by the owner |
