---
description: "Decision record: the React stories are compared with the baseline images of the Astro library, and React keeps images only for the pages that show its own code."
tags: [adr, testing, visual]
timestamp: 2026-12-26T19:10:00Z
---

# ADR 0034: Compare the React stories with the images of Astro

Bottom line: React has no full set of baseline images. A run takes a picture of each React story, and `e2e/parity` compares it with the committed image of Astro. React keeps an image only for a page of the guide that shows React code.

## Status

Accepted on 2026-12-26 by the owner. This record changes 1 point of [record 0028](0028-separate-libraries-equal-output.md) for React: "Each library has its own baseline images".

## Context

React must look the same as Astro in each story. The baseline images of Astro take about 85 megabytes (MB), and the images of Svelte take the same. A third set that must be equal to the first adds 85 MB and no information.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | React has a full set, as Svelte has. | 85 MB more. A look of React can change while its own test passes, and only the nightly run compares the sets. |
| B (chosen) | React is compared with the images of Astro. | A change of the look needs new images of Astro before the React check passes. |

## Decision

- `packages/react/visual` takes the pictures in the Linux container that the other libraries use. It reads no file of another library.
- `e2e/parity` compares the pictures, because only this package reads more than 1 library. The limit is 0 pixels.
- A page of the guide that shows React code differs from Astro. `reactOwnCode` in `e2e/parity/src/images/own-code.ts` lists these pages. `packages/react/visual/baselines` holds their images, and the check compares them too.
- A page of the list that looks the same as Astro fails the check, so the list stays short.

## Consequences

- Each pull request proves that React looks the same as Astro, not only the nightly run.
- A change of a component changes the 3 libraries in 1 pull request, or the check fails.
- Svelte keeps its own set. This record does not change it.

Back to the [index of the records](README.md).
