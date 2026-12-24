---
description: "The goal, the hard rules and the commands of the Claude Code plugins."
tags: [agents]
timestamp: 2026-12-23T12:00:00Z
---

# plugins

**Bottom line:** this folder and `.claude-plugin/` are a public Claude Code marketplace. `make plugin all` is the gate.

## Goal

The marketplace ships plugins for work on user interfaces:

- `astro-kit` teaches an agent to build an Astro app with the `@odere-pro` components.
- `design-principles` holds skills to design and review an interface. It works with any framework.
- `storybook-kit` holds skills, dated references and read-only commands for work on a Storybook.

Later, each new component library adds its own plugin: `svelte-kit` and `react-kit`. The shape of each plugin follows `odere-pro/agentic-dev-kit`.

## Hard rules

1. **Facts of a component live in its npm package.** A skill of `astro-kit` reads `node_modules/@odere-pro/astro/dist/facts/` of the app. It holds no list of props, because the app can have another version ([ADR 0024](../docs/adr/0024-component-facts-in-the-packages.md)).
2. **The code of each plugin runs alone.** `PYTHONPATH=<plugin>/src python3 -m <package>` works when only that plugin folder exists. A plugin links to no file outside its folder.
   - Only `astro-kit` has `dependencies`: `design-principles` and `storybook-kit`. Its skills name the skills of the 2.
   - The other 2 plugins name no other plugin. `tests/test_marketplace.py` checks both rules.
3. **Code before model.** Code computes a contrast ratio, a count and a version. The model keeps the judgement.
4. **Plugin code uses the Python standard library only, and each module has a test.** It opens no network and makes no shell call. Each command reads files only.
5. **Test first.** Each test asserts an outcome and carries `@pytest.mark.req("<ID>")`. No network, no sleep, no unseeded randomness.
6. **No comments and no docstrings in Python.** A fact goes to the folder `AGENTS.md`. An open item goes to the folder `TODO.md`.
7. **Small code.** A module has 300 lines or less. A function has complexity 10 or less.
8. **Simplified Technical English** in every Markdown file.
9. **Each change of a plugin changes its version.** The version is in `plugin.json` and in `marketplace.json`, and the 2 are equal. Users get an update only when it changes.
10. **Git.** Commit only after `make check` is green. Add no AI attribution. Push only when the owner asks.
11. **Model evals cost money.** Write the eval cases, and ask the owner before a run.

## Commands

- `make plugin setup`: install the test tools with uv.
- `make plugin all`: each check of the plugins. `make check` runs it when a plugin changed. It needs a clone of `odere-pro/agentic-dev-kit` next to this repo, or `DEVKIT=<path>`, because its lints check the plugins too.
- `make plugin new SPEC=<file>`: make a skill at the skill standard.
- `make plugin standard`: report each skill that is not at the standard.
- `make plugin evals PLUGIN=<name>`: run the eval cases with a model. Ask the owner first. `PLUGIN=joined` runs the cases of `tests/evals/`, which load 2 plugins.
- `make plugin facts`: copy the facts of the built `packages/astro` to the fixture of `astro-kit`. Run it after a component changes, and read each test that fails.
- `make plugin tag`: tag each plugin at its manifest version. Only the owner pushes a tag.

## Map

| Path | What it holds |
|---|---|
| `.claude-plugin/marketplace.json` | The list of the plugins |
| `plugins/<name>/` | One plugin: `skills`, `evals`, `references`, `src` with the code and its tests, and `tests/fixtures` |
| `docs/adr/` | The architecture decisions |
| `tests/` | Tests of the marketplace as a whole. `tests/evals/` holds the eval cases that load 2 plugins, because a case in a plugin can load only that plugin |
| `devkit.toml` | The settings of the lints |

## Context layers

Read the layers in order, and stop at the first file that answers.

| Layer | What | Where | When |
|---|---|---|---|
| L0 | The rules of this repo, then of this folder | `AGENTS.md`, `plugins/AGENTS.md` | Always, at the start of a task |
| L1 | The standing rules of `house-rules` | The session hook of the plugin prints them | Always |
| L2 | The rules of one folder | The `AGENTS.md` of each folder, such as `plugins/storybook-kit/src/AGENTS.md` | Before a change in that folder |
| L3 | The decisions | `docs/adr` | Only when L0 to L2 do not answer |
| L4 | The skills | `plugins/storybook-kit/skills` and the skills of the other plugins | Only when a step needs the procedure |
