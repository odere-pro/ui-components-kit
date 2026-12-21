---
description: "The fixture Astro app: it installs the packed tarballs of the packages outside the workspace and builds."
tags: [fixtures, release]
timestamp: 2026-12-21T15:45:00Z
---

# fixtures/astro-app

Bottom line: a small Astro app outside the workspace. It installs the packed tarballs of the packages, imports each entry and builds. `make fixture-check` runs it.

## Why

A package can pass its own tests and still fail for a user: a file that is not in `files`, a wrong `exports` path, or an entry that does not load. The app sees each package as a user sees it, from the tarball that `pnpm pack` writes.

## How

1. `scripts/fixture-check.mjs` builds the packages with turbo.
2. It copies this folder to a temp folder outside the repo, so pnpm does not see the workspace.
3. It packs each package that `package.json` names to `tarballs/<name>.tgz` in the copy. `pnpm-workspace.yaml` overrides each `@odere-pro` package with its tarball, so a package that depends on another one also gets the tarball, not the registry version.
4. It installs the app and loads each entry. Each entry must have an export, and each named import of `src/` must exist.
5. It runs `astro build` and checks `dist/index.html`.

| Command | What it does |
|---|---|
| `make fixture-check` | Packs, installs and builds. `make check-all` runs it |
| `make fixture-affected` | The same, only when `packages/`, `fixtures/`, the check or the lock file changed since `TURBO_SCM_BASE` (default `origin/main`). `make check` runs it |
| `node scripts/fixture-check.mjs --keep` | Keeps the temp folder and prints its path |
| `node scripts/fixture-check.mjs --verify <app>` | Runs only the export check on an installed app. Exits 2 with no path |

## Rules

- The page imports each entry as a namespace (`import * as`). Then a rename of an export in a package does not break the fixture.
- Add a named import only for an export that is part of the contract of a package. The check fails when the export goes.
- A new package gets a row in `dependencies` (`file:tarballs/<name>.tgz`) and an import in `src/pages/index.astro`.
- A new package also gets a row in `overrides` of `pnpm-workspace.yaml`. A test checks that each `@odere-pro` dependency has its override.
- Astro is pinned to the version of the catalog in the root `pnpm-workspace.yaml`.
- The app has no lock file, because the tarballs change on each build. pnpm resolves the dependencies of Astro again on each run, with `--prefer-offline`. `TODO.md` holds the open item.
