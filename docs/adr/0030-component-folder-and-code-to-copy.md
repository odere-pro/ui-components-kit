---
description: 'Decision record: all files of a component are in its folder, and each story shows code that works after a paste.'
tags: [adr, storybook]
timestamp: 2026-12-25T23:55:00Z
---

# ADR 0030: Keep all files of a component in its folder, and show code to copy in each story

Bottom line: a component has 1 folder with its code, tests, stories, example and guide. Each story shows the code to paste in an app, and the code follows Controls. This record is Accepted.

## Status

Accepted on 2026-12-25. The owner asked for both, and said yes to the drawings of the panel and the folder.

## Context

- The files of a component were in 3 places: `src/components/`, `src/test/` and `examples/`.
- A story showed the component, but not how to use it. The examples were only in the facts for agents.
- Astro renders on a server. So the published Astro Storybook showed stored HTML, and Controls did nothing.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | A person writes the code to copy in each story | The code gets old. No check finds it |
| B | The source panel of Storybook | It shows no import and no needs. For Astro it has no correct code |
| C (chosen) | A panel that reads the files of the story | A panel of our own in `test-kit/src/code/` |

## Decision

- All files of a component are in `src/components/<Name>/`. When a component has more story files, they are in `stories/`. The example is in `example/`.
- `make docs guides` writes the `AGENTS.md` of each folder from its files and imports. Facts that a person writes stay in it.
- The spec, the advice and the styles stay outside, because the libraries share them. The guide links to them.
- Each component, composition and screen has the panel "Code". The guide pages do not.
- The static Astro site holds the Astro render code as a script for the browser. So Controls works with no server.

## Consequences

- The code to copy has 3 checks: the same page as the story, correct types in an app, and a run in a browser.
- The build of the static Astro Storybook compares the page that the browser draws with the HTML of Astro, for each story.
- The panel uses the add-on interface of Storybook. An update of Storybook can need a change of `manager.ts`.
- An update of Astro can need a change of `packages/astro/.storybook/live/`.

Back to the [index of the records](README.md).
