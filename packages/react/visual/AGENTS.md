---
description: "The pictures of the React stories: how the container takes them, what they are compared with and how a picture stays the same in each run."
tags: [react, testing, visual]
timestamp: 2026-12-26T19:10:00Z
---

# visual

**Bottom line:** `make test visual LIBRARY=react` takes a picture of each React story and compares it with the committed image of Astro. It needs Docker and runs in the same Linux container as CI. CI has 1 job for each mode.

## Why

React must look the same as Astro, so a second full set of images gives no new information. The architecture decision record (ADR) [0034](../../../docs/adr/0034-react-uses-the-images-of-astro.md) gives the decision. This folder only takes the pictures, because a library reads no file of another library. `e2e/parity/src/images/react.ts` compares them.

## How

### Correct a difference

1. Run `make test visual LIBRARY=react`. The output names each story that differs, the look and the place.
2. Look at the images in `out/with-astro/`: `-astro`, `-react` and `-diff`.
3. Correct React. Do not add a tolerance.
4. If the look of the design changed, run `make test visual-update LIBRARY=astro` in the same change.

### Change a page that shows React code

The list `reactOwnCode` in `e2e/parity/src/images/own-code.ts` names these pages. Their images are in `baselines/`.

1. Run `make test visual LIBRARY=react`. Look at the images in `out/with-baseline/`.
2. If the change is intended, run `make test visual-update LIBRARY=react`. It writes only the images of the list.
3. Look at each changed image, then commit it with the change.

### Names

`shotsOf` in `shots.ts` gives the images of a story. The path is `<variant>/<story id>.png`, with `__` in place of `--`. The variants are `light` and `dark`. The story `Default` also has `classic-light`, `classic-dark`, `narrow-dark` and `print`. Print does not read the mode, so one image is sufficient.

A story with long content can need more images. Add `tags: ['visual-narrow']` for 390 px or `tags: ['visual-print']` for print.

A story that sets its own mode looks the same in light and dark. Add `tags: ['visual-one-mode']` for the `light` image only. A story that only tests a behaviour has `visual-none`, so it has no image.

A page of the guide follows the toolbar, so its story has a `light` and a `dark` image, as each other story. The window grows to the full height of the page, and no option is necessary: the longest page is 15 629 px, and an image of 24 000 px is complete.

### Why each run gives the same image

- **State.** `setup.ts` takes the screenshot after the `play` checks. Vitest hides the caret.
- **Scripts.** A behaviour starts when its part mounts, so it runs before the `play`. The setup waits for no script.
- **Motion.** Chromium paints an element on its own layer while its opacity moves. After the end it merges the layers, and colours change by 1 to 3 of 255 levels. `endMotion` ends each animation, turns motion off and waits 2 frames.
- **Fade of the AgentAura.** The checks in `src/test/aura.ts` wait up to 8 s for the end of a fade. When both modes run at the same time, 1 story takes about 3 s, and the usual limit of 1 s is too short.
- **Marker of the Toc.** After a click on a link, the marker stays on the target until the page scrolls away from it. The window grows for the image, and the marker can let go or not. A `play` that follows such a link ends with `leaveTheTarget` of the test kit, so the marker follows the position only.
- **Copied.** A Copy button says "Copied" for 1.5 s, and a story can need more images than fit in that time. A `play` that presses it binds the button with `resetMs: 60_000`.
- **Fonts.** The setup loads each font face before the screenshot. A character that Geist and Fragment Mono do not have comes from the system font. The container thus keeps only the Liberation fonts and checks their checksum. In `fonts.conf`, `system-ui` and `sans-serif` are Liberation Sans. The value `monospace` is Liberation Mono. If the image build fails at that step, set the new checksum and update the baselines.
- **Clock.** `Date` has a fixed value during a story.
- **Size.** The page is 1200 px wide. If a story is wider or taller, the browser window grows to hold it. The setup measures again when the page grew with the window. The variants `narrow-dark` and `print` remove the width that `play` sets.
- **Window height.** A value in `vh` grows with the window. `fixHeights` uses its value in a window of 900 px.
- **Raster.** `--disable-partial-raster` makes Chromium draw a full tile again after a change. Without it, a button that changed had 2 results. The corners differed in 20 pixels, by 7 of 255 levels or less.
- **Machine.** The container pins the Node image, the browser and the processor type. The files come from `git ls-files`, so a file that git ignores is not in it. No baseline goes into it.

The threshold is 0 pixels. If a run differs with no change of the code, find the cause. Do not add a tolerance or a retry.

## Files

| Path | Role |
|---|---|
| `Dockerfile` | The Node image, the browser, the packages and the build of the packages that React uses |
| `fonts.conf` | The system font of the container |
| `run.ts` | Takes the pictures of both modes, or of the mode that it gets, into `taken/` |
| `container.ts` | Builds the image, makes and removes the container, and copies files in and out |
| `vitest.config.ts` | The projects `visual-light` and `visual-dark` |
| `setup.ts` | Takes the pictures of a story after its test |
| `storyPage.ts` | Loads the fonts and makes the page as large as the story |
| `shots.ts` | The pictures of each story, with the 4 tags |
| `fixedHeight.ts` | Changes the window height units to pixels |
| `baselines/` | The committed images of the pages that show React code |
| `taken/` | The pictures of the last run. Git ignores it |
| `out/` | The images that differ. Git ignores it |
