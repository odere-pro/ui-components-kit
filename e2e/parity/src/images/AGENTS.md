---
description: 'The image check of the parity package: it compares the baseline images of the Astro and the Svelte library, story by story and mode by mode.'
tags: [testing, visual, parity]
timestamp: 2026-12-24T14:15:00Z
---

# images

**Bottom line:** `node src/images/run.ts` in `e2e/parity` lists each story whose Svelte image differs from its Astro image, and exits with 1. It needs no Docker, because it reads the committed baselines of the 2 libraries.

## Why

The HTML check does not see a style that does not load, a script that changes the page or a part with another size. Each library compares its stories with its own baselines, so 2 equal sets of baselines prove that the libraries look the same. [ADR 0028](../../../../docs/adr/0028-separate-libraries-equal-output.md) asks for this check.

## How

1. Update the baselines of the library that changed: `node visual/run.ts update` in its package. It needs Docker.
2. Run `node src/images/run.ts`. To compare 1 part only, add a piece of the story id, such as `components-button--default`.
3. Read the report. It gives the look (`light`, `dark`, `classic-light`, `classic-dark`, `narrow-dark`, `print`), the size, the count of pixels, the largest change of a colour channel and the place.
4. Look at the images in `e2e/parity/out/`: `-astro`, `-svelte` and `-diff`. The diff is red where the images differ.
5. Correct the library. Do not add a tolerance.
6. If a page of the guide shows the code of its own framework, it can differ. `own-code.ts` lists these pages. Look at the diff: only the code, the file names and the space that they take can differ.

| Result                                    | Meaning                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------ |
| `different`                               | 1 pixel or more differs by 1 level or more. The visual regression has the same limit |
| `only in Astro`, `only in Svelte`         | A story, or a tag of a story, that the other library does not have                   |
| `the same, so take it out of own-code.ts` | A listed page does not differ, so the entry is wrong                                 |
| `no Svelte image to compare`              | The folder is empty, or no story has the given name. An empty folder never passes    |

## React

`react.ts` compares the pictures of the React stories with the images of Astro. React has no full set of its own ([ADR 0034](../../../../docs/adr/0034-react-uses-the-images-of-astro.md)), so the script takes the pictures first, and that needs Docker. `packages/react/visual/AGENTS.md` tells how to correct a difference.

| Command                            | Meaning                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| `node src/images/react.ts compare` | Takes the pictures of both modes and compares them. Add `light` or `dark` for 1 mode |
| `node src/images/react.ts update`  | Takes the pictures and keeps those of the pages in `reactOwnCode`                    |

## Files

| Path              | Role                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| `run.ts`          | The command                                                                                        |
| `image-parity.ts` | Finds the pairs, compares them and writes the images of a difference                               |
| `difference.ts`   | Counts the pixels that differ and draws them                                                       |
| `png.ts`          | Reads and writes a PNG file with the standard library of Node: 8 bits, RGB or RGBA, not interlaced |
| `react.ts`        | The command for React                                                                              |
| `react-images.ts` | Compares the pictures of React with Astro, and the pages with own code with their baselines        |
| `own-code.ts`     | The pages that can differ. A test holds the list equal to the pages of `exceptions.ts`             |
| `report.ts`       | Writes the report                                                                                  |
