# design-library

One design system and 3 component libraries.

## Goal

This repo holds a design system: design tokens, themes, UX and UI rules, patterns and component specs. Each component has one spec and 3 native versions: Astro, Svelte for SvelteKit, and React. The versions share the tokens, the styles, the behaviour code and the fixtures, and tests prove that they look and behave the same.

The packages have the npm scope `@odere-pro`:

| Package | What it holds |
|---|---|
| `@odere-pro/tokens` | Design tokens in the DTCG form, compatible with Figma token tools |
| `@odere-pro/css` | The theme and the styles of each component |
| `@odere-pro/core` | Behaviour code and the contract of each component, with no framework |
| `@odere-pro/icons` | The icon set |
| `@odere-pro/astro`, `@odere-pro/svelte`, `@odere-pro/react` | The component libraries |

Developers and agents use the packages to build sites and apps with a consistent look.

## Status

Phase 0, bootstrap. The repo holds the first checks, the guide index and the agent files. No package exists yet.

| Read | Path |
|---|---|
| The guides | [docs/README.md](docs/README.md) |
| The rules for agents | [AGENTS.md](AGENTS.md) |

## Checks

```bash
make check
```

`make check` runs each check of the repo. It needs Node 26.

Remote: https://github.com/odere-pro/design-library
