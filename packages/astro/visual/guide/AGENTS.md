---
description: 'The comparison of the guide stories with the page of the design guide: how to run it, what it measures and how it keeps noise out.'
tags: [astro, testing, visual, design]
timestamp: 2026-12-22T12:20:00Z
---

# visual/guide

**Bottom line:** `make test guide GUIDE=<path>` draws the page of the design guide and the guide stories in the same browser and counts each different pixel. It reports. No other gate and no CI job runs it.

## Why

The owner chose one design guide as the reference of the look. The test asks one question: can the components of the library draw that guide? A story test and a baseline image cannot answer it, because they compare the library with itself.

## How

### Compare

1. Get the HTML page of the guide. It is not in the repo.
2. Run `make test guide GUIDE=<path>`. For 1 section, add its name, such as `SECTION=colour`.
3. Read the summary in the output. It has 1 line for each measurement.
4. Read the table in `out/<section>/report.md`. Without `SECTION`, the folder is `out/all`.
5. Look at the images in `out/<section>/<measurement>/`. Each image holds the guide, the story and the different pixels, from left to right.

The command stops with exit 1 if a pixel differs or if a specimen was not measured. Do not add a tolerance, a mask or a waiver. A difference stays in the report until the library or the guide changes.

### Measurements

| Name          | What it draws                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `shipped`     | The classic theme, as an app gets it                                                                    |
| `guide-fonts` | The classic theme with the fonts and the button weight of the default theme. The guide uses these fonts |

The second measurement shows the differences that stay when the fonts are the same.

### What it counts

- A pixel counts when 1 channel differs by 1 step of 255.
- If the 2 images do not have the same size, each pixel outside the smaller image counts.
- A part that the library does not have shows a text in its place, and each different pixel of it counts.
- A part with a shadow has `outside` in its specimen. Its image then has that space on each side, so it holds the shadow.
- The count of the specimens can hold a pixel 2 times, because a specimen can hold another one. The count of the sections does not.
- The guide draws no review tools in its first state, so the comparison leaves nothing out.

### Why a count is not noise

- **Browser.** The 2 pages use the browser, the container and the font files of the visual regression test. The guide page needs no network.
- **Place.** The browser draws a squircle edge with less precision far down a page. The tool moves each page so that a specimen always starts at the same point, on a full pixel.
- **Neighbours.** An SVG filter in another part changes how the browser blends a part with opacity, by 1 step of 255. The tool hides each element that is not around or in the specimen, on the 2 pages.
- **Rest.** An animation that repeats stops, and each other animation is at its end.
- **States.** The browser forces hover, press and focus on the real part. For focus, the image has 4 px more on each side, so it holds the ring.

### Add a specimen

1. Add an entry to `src/guide/specimens/<section>.ts`. [src/guide/AGENTS.md](../../src/guide/AGENTS.md) tells its fields.
2. Put its `id` in `data-specimen` on the part in the story.
3. Run the comparison for the section.

## Files

| Path               | Role                                                                                           |
| ------------------ | ---------------------------------------------------------------------------------------------- |
| `run.ts`           | Puts the guide in the container, runs Vitest in it and copies the results out                  |
| `vitest.config.ts` | The project `guide`: only the stories with the tag `guide`                                     |
| `setup.ts`         | Measures the specimens of a story after its test, 2 times                                      |
| `guideFonts.ts`    | The style of the measurement `guide-fonts`                                                     |
| `referencePage.ts` | Draws the page of the guide: fills its template, adds the fonts and removes its click handlers |
| `specimenImage.ts` | Takes the image of 1 specimen                                                                  |
| `compareGuide.ts`  | The browser command: takes the 2 images of each specimen and writes the result                 |
| `compareImages.ts` | Counts the different pixels and draws the image with the 3 parts                               |
| `report.ts`        | The summary and the table                                                                      |
| `pages.test.ts`    | Proves in Chromium that the images are counted right and that the guide page is filled          |
| `out/`             | The results. Git ignores it                                                                    |
