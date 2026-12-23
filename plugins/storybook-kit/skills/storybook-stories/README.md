---
description: "The guide to the skill storybook-stories: write stories for each state of a component."
tags: [readme, storybook-kit]
timestamp: 2026-12-22T12:00:00Z
---

# storybook-stories

Write one story for each state that the component can reach, in the format of the project, and prove that each one shows something.

## What it does

The model reads the component and the story format of the project, and gets the rules for stories from the installed Storybook. It writes the stories, runs them and reports the result.

## Commands

Run them from the plugin folder. They show an example project.

```bash
PYTHONPATH=src python3 -m devkit_storybook.facts --root tests/fixtures/react-faults
```

## Code

| Module | Test |
|---|---|
| `src/devkit_storybook/facts.py` | `src/devkit_storybook/test_skill_example_storybook_stories.py` |

## Evals

- `storybook-stories-trigger`
- `storybook-stories-behaviour`
- `storybook-stories-no-trigger`

## References and examples

- [references/csf.md](references/csf.md): the story format and its options.
- [references/mocking.md](references/mocking.md): mocks for modules, network, providers and dates.
- [examples/facts.md](examples/facts.md): an example run.

## Limits

- Do not write facts about Storybook from memory. A model knows the versions before 11 best, and 11 removed many of their options.
- If a hook or a permission rule denies `npx`, do not look for a way around it. Do what its message says, and name each check that did not run.
- Do not change the component to make a story pass. Report the fault.
- For a new library, or to choose the content and the order of many stories, use `storybook-design` first.
- Do not rewrite old stories to a new format, unless the owner asks.
