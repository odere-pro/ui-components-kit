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

| File             | Role                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| `run.ts`         | The command                                                                                                      |
| `compare.ts`     | Opens the stories in 4 pairs of tabs, and finds the faults                                                       |
| `looks.ts`       | The looks of a story: light and dark for each. The default story also has the classic theme and a page of 390 px |
| `story-page.ts`  | Opens 1 story, waits for its play test, ends each transition, then reads the tree and takes the image            |
| `live-frames.ts` | Loads each `iframe` of a page and waits for its story                                                            |
| `words.ts`       | Gives the texts that the Astro page takes from React: the listed exceptions and the name of the package          |
| `site.ts`        | Serves a static Storybook                                                                                        |

- The 2 pages open at the same time in 1 browser, so the fonts and the engine are the same.
- Chromium starts with `--disable-partial-raster`, so it always draws a whole tile. Without it, Chromium draws only the changed part again, and the rounded corner of a button can differ by 6 to 17 pixels from 1 picture to the next. Astro alone showed this in a Dialog and in a Toast. With the switch, each of 13 looks gave 1 image in all tries, the same in Astro and React.
- A transition stays, because some play tests read its time. They fail with reduced motion. The check ends each transition before it takes the image.
- A guide page shows code of its own framework. Before the picture, each text that `../react-exceptions.ts` lists for the story file replaces the text of Astro. So the whole page must be equal, also the pages of `../images/own-code.ts`. `words.ts` gives the texts, and `run.ts` loads it with Vite, because the data of the pages imports pictures.
- `leftOut` in `run.ts` lists each story that the check does not compare, with its reason. The HTML check still compares it.
- The inspector of the guide keeps its tallest height. That height depends on the time when the font comes, so the check clears it before the picture.
- A page can hold live screens in an `iframe` that loads late. `live-frames.ts` loads each one at once and waits for the end of its story.
- Before the picture, the check adds 1 font that no text uses. Then Chromium looks up the fonts again and draws the text anew. The Storybook of Astro declares its font 2 times, so it does this by itself, and React does not. Without the extra font, the text of an open menu moved by less than 1 pixel.
- The check makes the window as tall as the page, waits until the page rests, and then takes the picture. Do not use `fullPage` of Playwright: it changes the window while it takes the picture. The scrollspy answers to the new size with another current link, and half of the pictures came before that answer. The accessibility tree is read before, at the normal size.
- Some play tests stop the scripts of the page. The Storybook of React starts them again after each test, and the Storybook of Astro does not. So the check sends the event `astro:page-load`, which starts them in Astro. A script that still runs does not start again.
- The scrollspy keeps the place of the last jump until a scroll ends. So the check scrolls to 1 px and back to the top before it reads the page.
- The page Layout has a known fault in Astro: a `<script>` stands between `.layout-steps` and the next `.kit-rule`, so the rule with `+` does not match and 34 px of space are missing. The check takes this 1 tag out. Delete `dropScriptBetweenNeighbours` when Astro is correct.
