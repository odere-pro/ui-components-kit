---
description: "The visual regression test of the Astro package: how to compare, how to update a baseline and how a screenshot stays the same in each run."
tags: [astro, testing, visual]
timestamp: 2026-12-22T11:20:00Z
---

# visual

**Bottom line:** each story has a committed screenshot. `make test visual` compares, and `make test visual-update` writes new baselines. Both need Docker and run in the same Linux container as CI.

## Why

A story test checks computed values. It does not see a part that moves, breaks or has a wrong colour. The architecture decision record (ADR) [0006](../../../docs/adr/0006-self-hosted-visual-regression.md) gives the decision, the coverage and the rejected options.

## How

### Change the look of a story

1. Run `make test visual`. The failed stories are in the output.
2. Look at the images in `out/`: `-expected`, `-actual` and `-diff`.
3. If the change is not intended, correct the style.
4. If the change is intended, run `make test visual-update`.
5. Look at each changed image in `baselines/`. A baseline with a fault keeps the fault.
6. Commit the images with the change.

A new story has no baseline, so it fails until step 4 and has only an `-actual` image. A removed story leaves its baseline, and the run names it and fails. A wrong baseline passes, so the CI job lists each changed baseline in its summary, before and after. `make test visual-changed` prints the same list. In CI, the artifact `visual-differences` holds the images of `out/`.

[docs/guides/test-a-component.md](../../../docs/guides/test-a-component.md) tells which fault needs an image, and how to make an image that shows it.

### Names

`shotsOf` in `shots.ts` gives the images of a story. The path is `<variant>/<story id>.png`, with `__` in place of `--`. The variants are `light` and `dark`. The story `Default` also has `classic-light`, `classic-dark`, `narrow-dark` and `print`. Print does not read the mode, so one image is sufficient.

A story with long content can need more images. Add `tags: ['visual-narrow']` for 390 px or `tags: ['visual-print']` for print.

A story that sets its own mode looks the same in light and dark. Add `tags: ['visual-one-mode']` for the `light` image only. The story of the whole guide has `visual-none`, because each of its sections has its own image.

### Why each run gives the same image

- **State.** `setup.ts` takes the screenshot after the `play` checks. Vitest finishes each transition and animation, and hides the caret.
- **Fonts.** The setup loads each font face before the screenshot. A character that Geist and Fragment Mono do not have comes from the system font. The container thus keeps only the Liberation fonts and checks their checksum. In `fonts.conf`, `system-ui` and `sans-serif` are Liberation Sans. The value `monospace` is Liberation Mono. If the image build fails at that step, set the new checksum and update the baselines.
- **Clock.** `Date` has a fixed value during a story.
- **Size.** The page is 1200 px wide. If a story is wider or taller, the browser window grows to hold it. The variants `narrow-dark` and `print` remove the width that `play` sets.
- **Window height.** A value in `vh` grows with the window. `fixHeights` uses its value in a window of 900 px.
- **Raster.** `--disable-partial-raster` makes Chromium draw a full tile again after a change. Without it, a button that changed had 2 results. The corners differed in 20 pixels, by 7 of 255 levels or less.
- **Machine.** The container pins the Node image, the browser and the processor type. The files come from `git ls-files`, so a file that git ignores is not in it.

The threshold is 0 pixels. If a run differs with no change of the code, find the cause. Do not add a tolerance or a retry.

## Files

| Path | Role |
|---|---|
| `Dockerfile` | The Node image, the browser, the packages and the build of the packages that Astro uses |
| `fonts.conf` | The system font of the container |
| `run.ts` | Runs Vitest in the container and copies the baselines or `out/` back. The modes are `compare` and `update` |
| `container.ts` | Builds the image, makes and removes the container, and copies files in and out |
| `failureImages.ts` | Puts the baseline next to the new image of each failed story |
| `vitest.config.ts` | The projects `visual-light` and `visual-dark`, the threshold and the image paths |
| `setup.ts` | Takes the screenshots of a story after its test |
| `storyPage.ts` | Loads the fonts and makes the page as large as the story |
| `shots.ts` | The images of each story, with the 4 tags |
| `fixedHeight.ts` | Changes the window height units to pixels |
| `baselineReporter.ts` | Fails the run if a baseline has no story or a story has no baseline |
| `guide/` | The comparison of the guide stories with the design guide. [guide/AGENTS.md](guide/AGENTS.md) tells how |
| `baselines/` | The committed images |
| `out/` | The images of a failed run. Git ignores it |

## Use it in another library

Copy this folder to the package and change the framework plugin in `vitest.config.ts`. Add the scripts `visual` and `visual:update` to `package.json`. The 2 make commands and the CI job then include the package.
