# ui-components-kit

See `~/Git/CLAUDE.md` for workspace rules.

## Plans

- Plans, task files, the team profile and handover notes live in `tmp/plan/`. Git ignores `tmp/`:
  never commit them, and never link to them from a tracked file. Start a session by reading
  `tmp/plan/HANDOVER.md`.
- A session in a git worktree uses the main checkout's `tmp/plan/` by absolute path.
- A decision that must last goes to `docs/adr/`, which is committed.
- The repo is standalone: no tracked file or commit message names the import source.
  `make redline source` checks it.

## Workspace commands

Run each command from the repo root. Node 26 and pnpm (the version in `packageManager`) are needed.

| Command | What it does |
|---|---|
| `make help` | Lists the groups and their commands. `make <group> help` and `make <group> <command> help` give more |
| `make dev install` | Installs the workspace from the lock file |
| `make check` | Script tests, `docs all`, `redline all`, then lint, typecheck and test of the affected packages only |
| `make check-all` | Each check on each package, then lint and format on the repo. CI runs it each night |
| `make test speed` | Proves a full turbo cache hit on a second run |
| `make pkg pack` | `publint` and `attw` on the packed form of each package |
| `make pkg size` | The size budget of each package |
| `make dev ci-lint` | Lints the workflow files |
| `make test affected` | Lint, typecheck and test of the affected packages only. `make check` runs it |
| `make dev storybook` | Starts the Storybook of each library: Astro on port 6006, Svelte on port 6007. `LIBRARY=svelte` starts 1 |

The skill `ds-verify` maps a change to the checks to run.

## Git

- **Exception to the workspace rule:** this repo's remote is GitHub, `odere-pro/ui-components-kit`
  (public), at the user's request on 2026-12-18. The library moved to this repository on 2026-12-23. Other repos stay GitLab/local.
- Commits are signed via 1Password SSH signing. Repo-local `user.email` is `odere.pro@gmail.com`.
