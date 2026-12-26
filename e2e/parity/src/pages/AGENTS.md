---
description: 'The page check of the parity package: it opens each React story and the same Astro story in Chromium, and compares the accessibility tree and the look.'
tags: [testing, visual, accessibility, parity]
timestamp: 2026-12-26T13:40:00Z
---

# pages

**Bottom line:** `make test pages-parity` opens each story of React and the same story of Astro in the same browser. It fails on 1 pixel or 1 line of the accessibility tree that differs. It needs no Docker and no baseline image.

## Why

React has no baseline images until its last step, so `src/images/` cannot compare it. The HTML check does not see the page after the scripts run. This check looks at the 2 pages after the play test of the story.

## How

1. Build the 2 Storybooks. `make test pages-parity` does this.
2. Run `node src/pages/run.ts` in `e2e/parity`. To compare 1 component only, add a piece of the story id, such as `dialog--long`.
3. Read the report. `out/pages/<look>/` holds the 2 images and the difference.
4. Correct React. Do not add a tolerance.

| File            | Role                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| `run.ts`        | The command                                                                                                      |
| `compare.ts`    | Opens the stories in 4 pairs of tabs, and finds the faults                                                       |
| `looks.ts`      | The looks of a story: light and dark for each. The default story also has the classic theme and a page of 390 px |
| `story-page.ts` | Opens 1 story, waits for its play test, ends each transition, then reads the tree and takes the image            |
| `site.ts`       | Serves a static Storybook                                                                                        |

- The 2 pages open at the same time in 1 browser, so the fonts and the engine are the same.
- An example can show the package name of its own library, such as an install command. Before the picture, the text `ui-components-kit-astro` of the Astro page becomes `ui-components-kit-react`. The rest of the page must be equal, and a React page that names the Astro package fails.
- Chromium starts with `--disable-partial-raster`, so it always draws a whole tile. Without it, Chromium draws only the changed part again, and the rounded corner of a button can differ by 6 to 17 pixels from 1 picture to the next. Astro alone showed this in a Dialog and in a Toast. With the switch, each of 13 looks gave 1 image in all tries, the same in Astro and React.
- A transition stays, because some play tests read its time. They fail with reduced motion. The check ends each transition before it takes the image.
- Before the picture, the check adds 1 font that no text uses. Then Chromium looks up the fonts again and draws the text anew. The Storybook of Astro declares its font 2 times, so it does this by itself, and React does not. Without the extra font, the text of an open menu moved by less than 1 pixel.
- The check makes the window as tall as the page, waits until the page rests, and then takes the picture. Do not use `fullPage` of Playwright: it changes the window while it takes the picture. The scrollspy answers to the new size with another current link, and half of the pictures came before that answer. The accessibility tree is read before, at the normal size.
