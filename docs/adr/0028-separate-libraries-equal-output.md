---
description: "Decision record: the Astro and the Svelte library share no code, and an outside check proves that they draw the same."
tags: [adr, testing, storybook]
timestamp: 2026-12-24T12:54:00Z
---

# ADR 0028: Keep the libraries separate and compare what they draw

Bottom line: the Svelte library has its own components, stories, tests and helpers. It never reads a file of the Astro library, and the Astro library never reads a file of the Svelte library. A private package outside both compares their output.

## Status

Accepted on 2026-12-24. The owner asked for 100% parity between Svelte and Astro, and for libraries that are completely separate with no shared code. This record makes the parity test of [record 0001](0001-three-native-implementations.md) concrete.

## Context

The Astro library has 134 story files with their checks, and 72 render tests. The Svelte library needs the same cases. The 2 libraries stand on the same foundation packages: `tokens`, `css`, `core`, `icons` and `markdown`.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | The Svelte Storybook runs the story files of the Astro library. | No second copy. The libraries are not separate: a change in one breaks the other. |
| B | Both libraries read their stories from a neutral package. | Still shared code, and a move of 134 files before the first release. |
| C (chosen) | Each library has its own files, and an outside check compares the output. | A new story is written 2 times. The check finds a missing one. |

## Decision

- ESLint fails when 1 library imports another library. `scripts/boundaries.test.mjs` proves the rule.
- The foundation packages and the private `test-kit` stay the common base. They hold no Astro and no Svelte code.
- `e2e/parity` is private and belongs to no library. It checks that both have the same story files, ids, titles and stories, and that each story draws the same HTML. Only this package reads both libraries.
- Each library has its own baseline images. The outside check compares the 2 sets. [Record 0034](0034-react-uses-the-images-of-astro.md) changes this point for React.

## Consequences

- Each library can be built, tested and released alone.
- A new story or a changed component needs the same change in both libraries.
- The React library follows the same rule.

Back to the [index of the records](README.md).
