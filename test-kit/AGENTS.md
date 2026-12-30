---
description: "The private package with the story checks that each library shares: colours, computed styles, layout, motion and navigation pages."
tags: [testing, storybook]
timestamp: 2026-12-22T12:00:00Z
---

# @odere-pro/ui-components-kit-test-kit

**Bottom line:** the story checks that use no Astro, Svelte or React code. Each library imports them in its stories. The package is private and is never published.

## Why

The 3 libraries must prove the same look and behaviour, so they use the same checks. The checks do not belong in `core`, because `core` ships to users. The package is not in `packages/`, because each folder there is a published package with a size budget and a release step.

## How

| File | What it gives |
|---|---|
| `src/bar-numbers.ts` | The numbers of a BarChart (K-9): their look (`numbersStyled`), each in its column with no overlap (`numbersFit`), and their place 5 px over the bar or a near target line, which crosses no number (`numbersPlaced`). The box of a number is the box of its text, so a text out of its column fails |
| `src/colour.ts` | A token colour in the mode of an element, a colour with alpha on its ground, and the contrast of 2 colours |
| `src/computed.ts` | A token and a computed style. `tokenOf`, `tokenRgb` and `colourOf` throw on a token that does not exist, or that is not a colour |
| `src/filled-line.ts` | The line that says who filled a control (K-4): its place, its colour, its icon and the description of the control. The `Filled` story of each form part uses it |
| `src/focus-ring.ts` | `cutSides` names each side where a scroll box cuts the focus ring of a control. `showsEachRing` moves the focus with Tab through each control of a box, scrolls to it, and fails for a ring that is cut or for content that moves |
| `src/layout.ts` | The story text, the gap between 2 boxes, the reflow check at a width, and `takesTextWidth`: each block of text is as wide as its content, or 672 px when the page sets the limit. `textNodesOf` gives the text nodes of an element, because Chromium can draw 2 nodes with other pixels than 1 |
| `src/motion.ts` | A rule inside a media block, and the play time of the animations of an element |
| `src/nav-page.ts` | A page of parts and sections for the Toc, the PartNav and the ProgressBar stories, with its scroll steps and link checks |
| `src/choose-by-need.ts` | The rows of the guide page "Choose by need", from `packages/core/advice/needs.json`, with the address of the first story of each component |
| `src/side-controls.ts` | The width of a side slot of a Frame (S-6), and its controls with a storage of the story. `keepSides` puts the page root back after the story |
| `src/progress-parts.ts` | The `detail` of a ProgressBar on a page of Parts: `namesThePart` reads the part in view, and `startsBeforeTheParts` reads the text of `detailStart` |
| `src/progress-work.ts` | The ProgressBar: `barWords` reads the label and the value text, `noKnownEnd` reads the broken line and its 1 move (K-12), and `stopsWork` presses the button of `stopLabel` and hears `stop` |
| `src/toggle.ts` | The fill of a button with `aria-expanded`: `fillsWithInk` while open, `fillsQuiet` while closed. `looksQuiet` reads the fill alone, also over the side ground in the top bar of a phone. It has no wait, for a Frame that restores a collapsed column before its script runs. `fillsQuiet` reads the quiet fill 1 time, before its wait: `waitFor` runs again at each change of the page, so a probe element in it never ends. The stories of the AppNav, the Frame, the Menu and the Popover use them |
| `src/wait.ts` | `nextFrame` waits for 1 animation frame. `settled` waits until the animations of an element end |
| `src/advice/` | The panel "When to use" of each Storybook, with the words of the facts. [src/advice/AGENTS.md](src/advice/AGENTS.md) tells how |
| `src/code/` | The panel "Code" of each Storybook, and the code that it shows. [src/code/AGENTS.md](src/code/AGENTS.md) tells how |
| `src/<name>.test.ts` | The test of each helper file, with a case that passes and a case that must fail |
| `src/testing/page.ts` | The page of a test: `clearPage`, `addStyle` and `addHtml`. Only the tests use it |
| `vitest.config.ts` | Runs the tests in Chromium, and each `*.node.test.ts` in Node |

A library adds `"@odere-pro/ui-components-kit-test-kit": "workspace:*"` to its `devDependencies`. A story imports a file by its name, such as `@odere-pro/ui-components-kit-test-kit/colour.ts`.

## Tests

Run `pnpm --filter @odere-pro/ui-components-kit-test-kit run test`. It needs the Chromium of the Astro package: see [`packages/astro/AGENTS.md`](../packages/astro/AGENTS.md).

- The tests run in a real browser. The helpers read boxes, scroll positions, media blocks, animations and the focus. A simulated page has no layout, so a test there checks only its own fake values.
- A helper that always passes hides a defect in each library. So each check, such as `reflowsAt` or `focusRing`, has a test for each fault that it must find.
- A test never waits for a time. It holds a frame, or it ends a long animation itself.

## Rules

- [docs/guides/test-a-component.md](../docs/guides/test-a-component.md) tells which layer a test goes to, and how to prove it.
- The layer is between `core` and the libraries. The boundaries rule of `eslint.config.mjs` holds the order. A helper never imports a library.
- Only stories and tests import this package. Shipped code never does.
- A helper waits for a cause: a frame, an event or the end of an animation. It never waits for a time.
- A helper that needs an `.astro` file stays in `packages/astro/src/test/`.
