# ui-components-kit

One design system, component libraries for Astro, SvelteKit and React, and Claude Code plugins that teach an agent to use them.

## Goal

This repo holds design tokens, themes, rules for the interface, patterns and component specs. Each component has one spec and 3 native versions: Astro, Svelte for SvelteKit, and React. The versions share the tokens, the styles, the behaviour code and the fixtures. Tests prove that they look and behave the same.

Developers and agents use the packages to build sites and apps with a consistent look.

## Packages

The packages have the npm scope `@odere-pro`. The folder `packages/` holds these 6 packages now.

| Package | What it holds |
|---|---|
| `@odere-pro/tokens` | Design tokens in the DTCG form, compatible with Figma token tools |
| `@odere-pro/css` | The theme and the styles of each component |
| `@odere-pro/core` | Behaviour code and the contract of each component, with no framework |
| `@odere-pro/icons` | The icon set |
| `@odere-pro/markdown` | Reads Markdown into a safe tree that the components draw |
| `@odere-pro/astro` | The Astro component library |

The packages `@odere-pro/svelte` and `@odere-pro/react` are planned. They are not in `packages/` yet.

## Plugins

The folder `plugins/` holds 3 Claude Code plugins: `astro-kit`, `design-principles` and `storybook-kit`. [plugins/README.md](plugins/README.md) tells how to install them.

## Status

The repo is a pnpm workspace with Turborepo, strict TypeScript and lint tools. `@odere-pro/astro` has a Storybook 11 workbench with each component. No package is published yet.

The owner starts each release from a manual workflow.

## Install

You need Node 26 and pnpm. Run this command from the repo root:

```bash
make dev install
```

`make dev install` runs `pnpm install --frozen-lockfile`. It installs each package of the workspace from the lock file.

## Checks

```bash
make check
make check-all
```

- `make check` runs the document checks, the red lines, the script tests, and lint and the format check on the whole repo. Then it runs lint, typecheck and test of the affected packages only: the packages that changed since `main` and the packages that depend on them. CI runs the same checks.
- `make check-all` runs the checks on each package and on each line.
- `make pkg pack` checks the packed form of each package.
- `make plugin all` checks the plugins. It needs `uv` and a clone of `odere-pro/agentic-dev-kit` next to this repo.

The package tests of `@odere-pro/astro` run the stories in Chromium, in the light and the dark mode, with an accessibility check.

## Read more

| Read | Path |
|---|---|
| The guides | [docs/README.md](docs/README.md) |
| The rules for agents | [AGENTS.md](AGENTS.md) |

Remote: https://github.com/odere-pro/ui-components-kit
