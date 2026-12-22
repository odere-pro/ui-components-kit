---
description: "The private package with the story checks that each library shares: colours, computed styles, layout, motion and navigation pages."
tags: [testing, storybook]
timestamp: 2026-12-22T12:00:00Z
---

# @odere-pro/test-kit

**Bottom line:** the story checks that use no Astro, Svelte or React code. Each library imports them in its stories. The package is private and is never published.

## Why

The 3 libraries must prove the same look and behaviour, so they use the same checks. The checks do not belong in `core`, because `core` ships to users. The package is not in `packages/`, because each folder there is a published package with a size budget and a release step.

## How

| File | What it gives |
|---|---|
| `src/colour.ts` | A token colour in the mode of an element, a colour with alpha on its ground, and the contrast of 2 colours |
| `src/computed.ts` | A token and a computed style |
| `src/layout.ts` | The story text, the gap between 2 boxes and the reflow check at a width |
| `src/motion.ts` | A rule inside a media block, and the play time of the animations of an element |
| `src/nav-page.ts` | A page of parts and sections for the Toc, the PartNav and the ProgressBar stories, with its scroll steps and link checks |
| `src/wait.ts` | `nextFrame` waits for 1 animation frame. `settled` waits until the animations of an element end |

A library adds `"@odere-pro/test-kit": "workspace:*"` to its `devDependencies`. A story imports a file by its name, such as `@odere-pro/test-kit/colour.ts`.

## Rules

- The layer is between `core` and the libraries. The boundaries rule of `eslint.config.mjs` holds the order. A helper never imports a library.
- Only stories and tests import this package. Shipped code never does.
- A helper waits for a cause: a frame, an event or the end of an animation. It never waits for a time.
- A helper that needs an `.astro` file stays in `packages/astro/src/test/`.
