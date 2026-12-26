# ui-components-kit

One design system, and component libraries for Astro, SvelteKit and React.

## Goal

This repo holds design tokens, themes, rules for the interface, patterns and component specs. Each component has one spec and 3 native versions: Astro, Svelte for SvelteKit, and React. The versions share the tokens, the styles, the behaviour code and the fixtures. Tests prove that they look and behave the same.

Developers and agents use the packages to build sites and apps with a consistent look.

## Packages

Each package has the name `@odere-pro/ui-components-kit-<part>`, and all of them share 1 version. The folder `packages/` holds these 7 packages, and the React library `react`. React is a private library: it is not published until it has each component. For an app, install the library of your framework and the styles: `astro` and `css`, or `svelte` and `css`. npm brings the others.

| Package | What it holds |
|---|---|
| `@odere-pro/ui-components-kit-tokens` | Design tokens in the DTCG form, compatible with Figma token tools |
| `@odere-pro/ui-components-kit-css` | The theme and the styles of each component |
| `@odere-pro/ui-components-kit-core` | Behaviour code and the contract of each component, with no framework |
| `@odere-pro/ui-components-kit-icons` | The icon set |
| `@odere-pro/ui-components-kit-markdown` | Reads Markdown into a safe tree that the components draw |
| `@odere-pro/ui-components-kit-astro` | The Astro component library |
| `@odere-pro/ui-components-kit-svelte` | The Svelte component library, also for SvelteKit |

The package `@odere-pro/ui-components-kit-react` is planned. It is not in `packages/` yet.

## Plugins

The repo `odere-pro/ui-components-marketplace` holds the Claude Code plugins that teach an agent to use these components: `astro-kit`, `svelte-kit`, `design-principles` and `storybook-kit`. They install from there, not from npm.

## Status

The repo is a pnpm workspace with Turborepo, strict TypeScript and lint tools. The Astro and the Svelte library each have a Storybook 11 workbench with each component. The private React library has a workbench with the components that it has.

The owner starts each release with a version tag. [The release guide](docs/guides/release.md) tells how a package gets to npm.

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

The package tests of `@odere-pro/ui-components-kit-astro` run the stories in Chromium, in the light and the dark mode, with an accessibility check.

## Read more

| Read | Path |
|---|---|
| The guides | [docs/README.md](docs/README.md) |
| The rules for agents | [AGENTS.md](AGENTS.md) |

Remote: https://github.com/odere-pro/ui-components-kit
