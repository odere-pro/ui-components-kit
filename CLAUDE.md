# design-library

See `~/Git/CLAUDE.md` for workspace rules.

## Plans

- Plans, task files, the team profile and handover notes live in `tmp/plan/`. Git ignores `tmp/`:
  never commit them, and never link to them from a tracked file. Start a session by reading
  `tmp/plan/HANDOVER.md`.
- A session in a git worktree uses the main checkout's `tmp/plan/` by absolute path.
- A decision that must last goes to `docs/adr/`, which is committed.
- The repo is standalone: no tracked file or commit message names the import source.
  `make redline-source` checks it.

## Git

- **Exception to the workspace rule:** this repo's remote is GitHub, `odere-pro/design-library`
  (public), at the user's request on 2026-12-18. Other repos stay GitLab/local.
- Commits are signed via 1Password SSH signing. Repo-local `user.email` is `odere.pro@gmail.com`.
