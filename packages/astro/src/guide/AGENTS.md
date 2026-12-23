---
description: "The pages of the design guide, made from the components of the Astro package: what a page can hold and how a specimen is listed."
tags: [astro, storybook, design]
timestamp: 2026-12-22T12:20:00Z
---

# src/guide

**Bottom line:** each story in this folder draws 1 section of the design guide with the real components. `make test guide` compares it with the guide. The stories have the tag `guide`, and the story tests, axe and the visual regression test cover them too.

## Why

A page made only from the public props and the tokens shows what the library can draw. A copy of the guide markup would match, and it would prove nothing.

## How

- A part that the library has is the component, with its public props. Do not change its style on the page.
- The text, the swatches and the rulers of the page itself are plain markup with tokens. If a colour or a font has no token, keep the difference. The width of a column of the page itself can be a literal, because it hides no difference of the library.
- A part that the library does not have is `Missing`. It shows the name of the part.
- A card in the dark or the light mode is `Card`, with `data-mode`.
- A screen has one seal button, the main button of its `ChangePreview` (C-3). So New run is quiet, and the guide draws it in the seal.
- Do not change a page to hide a difference of a component. The difference is the result of the test.

### Specimens

A specimen is 1 thing to compare. The folder `specimens/` has 1 list for each section.

| Field | What it holds |
|---|---|
| `id` | The name of the specimen, and the value of `data-specimen` in the story |
| `drawnBy` | `component`, `token`, `page` (the frame of the page) or `missing` |
| `part` | The component, the token or the part |
| `guide` | A CSS selector that finds 1 element in the guide page |
| `outside` | The space around the part in px, if the part draws a shadow outside its box |
| `state` | `hover`, `pressed` or `focus`, if the browser must force it |

`drawsSection` in `play.ts` fails a story if a specimen of its section is not there 1 time.

## Files

| Path | Role |
|---|---|
| `<Section>.stories.ts` | The story of each section, and `WholeGuide.stories.ts` for the full page |
| `sections/` | The content of each section and its page style |
| `specimens/` | The list of the specimens of each section |
| `GuidePage.astro`, `GuideSection.astro`, `GuideGroup.astro`, `Card.astro` | The frame of the page |
| `Missing.astro` | The place of a part that the library does not have |
| `guide.css` | The page style that the sections share |
| `play.ts` | The check of each story |
| `screens.test.ts` | The count of the seal buttons on each screen (C-3) |
| `TODO.md` | The open items |
