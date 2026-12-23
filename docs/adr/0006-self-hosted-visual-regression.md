---
description: "Decision record: run visual regression in CI, with no hosted service."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0006: Run visual regression in CI, with no hosted service

Bottom line: Playwright screenshots of each story run in the CI of the repo. The baselines live in the repo and come from one Linux container.

## Status

Accepted on 2026-12-20. The section [How the test works](#how-the-test-works) was added on 2026-12-22, when the test was built. It changes one point: the baselines come from a Linux container, not only from Linux CI.

## Context

A hosted visual service adds a vendor, a key and a cost. Screenshots must come from one stable platform to be comparable.

## Decision

The baselines come from Linux and are committed. A test compares each story in each mode against its baseline. A change that moves a baseline needs a review of the new image.

## How the test works

- **The Vitest story run takes the screenshots, not a static Storybook.** The matcher `toMatchScreenshot` of Vitest uses the Playwright browser that the story tests use. The repo gets no new dependency. Each screenshot shows the state after the `play` checks of the story. The warm-up of the render server is the same.
- **One container renders each image.** The Dockerfile `packages/astro/visual/Dockerfile` pins the official image `node:26.15.1-trixie-slim` by digest. It installs Chromium of the Playwright version of `pnpm-workspace.yaml` (1.66.1). A developer machine and the CI job use the same Dockerfile on `linux/arm64`. CI uses the Arm runner of GitHub, so no machine emulates a processor.
- **Coverage.** Each story has an image in light mode and in dark mode. The story `Default` of each component has 4 more images. They show the classic theme in light mode and in dark mode, the print mode, and a screen of 390 px in dark mode.
- **A tag adds more images.** Some looks show only with long content. The story tag `visual-narrow` adds the screen of 390 px, and `visual-print` adds print.
- **Print has 1 image, not 1 for each mode.** Print has its own values (C-8). On 2026-12-22 the print images of all 178 stories were the same from the light mode and from the dark mode.
- **One system font.** Both themes use the fonts of the library (T-1). A character that they do not have comes from the font of the system. The container keeps only the Liberation fonts, and the build fails if their checksum changes.
- **The threshold is 0 pixels.** Repeated runs give the same bytes, so a tolerance can only hide a change.
- **A story with no baseline fails, and a baseline with no story fails.** A failed CI job uploads the baseline, the new image and the difference image.
- **No workflow writes to the repo.** A developer runs `make test visual-update`, looks at the images and commits them.

These options were rejected:

| Option | Why not |
|---|---|
| Playwright on the static Storybook | A second test runner, a second server and a second list of stories. The `play` state needs its own wait |
| The Playwright container image | It adds a second image registry. The official Node image with the pinned browser gives the same result |
| Classic, print and 390 px for each story | About 1000 more images. The themes change tokens only, so the `Default` story of a component shows a fault of a theme |
| A tolerance for small differences | A small change of a colour token can pass |

## Consequences

- Baselines add binary files to the repo: 502 images on 2026-12-22, about 7.1 megabytes (MB).
- A run needs Docker. A run outside the container is not a reference.
- An update of the browser, of the Node image or of a font can change many images. Update the baselines in the same pull request.
- The Svelte and React libraries can use the same names: an image name comes only from the story id, the mode and the variant.

Back to the [index of the records](README.md).
