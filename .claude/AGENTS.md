---
description: "The Claude Code folder of the ui-components-kit repo: which hook, of a plugin or of the project, owns each check."
tags: [agents, hooks]
timestamp: 2026-12-21T09:00:00Z
---

# .claude

**Bottom line:** the plugin hooks and the project hook split the checks, and no check runs twice. The project hook is `scripts/hook-redlines.mjs`.

## Why

The root `AGENTS.md` has a limit of 120 lines. This table moved here from it.

## How

The plugins of the marketplace `agentic-dev-kit` (`.claude/settings.json`) add their own hooks. The plugin `storybook-kit` of the marketplace `ui-components-marketplace` has no hook. The project hook does not do their checks again.

| Check | Hook that owns it |
|---|---|
| Personal data in a prompt, a change, a read or an output | `pii-guard` |
| A model host off the allowlist, a provider key set in a command | `gateway-guard` |
| The commands that the agents of the role team and the reviewers can run | `team-build`, `house-rules`, `reg-check` |
| Timestamps, folder pointers and the checks at the end of a session | `house-rules` |
| A secret-shaped value (token, private key) in a change | project hook (RL-1) |
| The import source in a change, a path or a commit message | project hook (RL-2) |
| A publish command or a tag push | project hook (RL-4) |
| A "Do not use" word of the vocabulary in a change | project hook (DS-4) |

No plugin hook checks secret-shaped values, the import source, a release command or the vocabulary of DS-4, so the project hook does. A secret in a `Bash` command is left to `gateway-guard` and to the git hooks.

## How the plugins find the rules of this repo

The rules stay in this repo, so no plugin holds a copy.

| Plugin | What it reads |
|---|---|
| `house-rules` | `python3 -m devkit_context for <path>` gives the folder `AGENTS.md` and the guides in `docs/guides/` for that path |
| `storybook-kit` | The `[storybook]` table of `devkit.toml`, each `AGENTS.md`, and each skill of `.claude/skills/` whose description names stories or Storybook. A project rule wins over the plugin |
| `team-build` | The gates of the local file `tmp/plan/PROFILE.md`, then the skills of this folder |
