---
description: "Colour and contrast principles for the design library: WCAG 2.2 contrast, colour roles, one accent and dark mode, each with a source."
tags: [principles, colour, contrast, dark-mode]
timestamp: 2026-12-20T21:50:00Z
---

# Colour and contrast

Bottom line: each text pair must pass the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, in light mode, in dark mode and in print. Name colours by role, keep one accent for one job, and never use colour as the only cue.

| Principle | Source | Example in a component |
|---|---|---|
| Body text needs a contrast of 4.5:1 or more. Large text (24 px, or 18.5 px bold) needs 3:1 or more. Do not round a ratio up. | [WCAG 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | A token test checks each text and background pair. |
| Control edges, states and the focus indicator need 3:1 or more against the colours next to them. | [WCAG 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | The border of `Checkbox`, the track of `Switch` and the focus ring pass 3:1. |
| Never use colour as the only signal. An inline link needs a second cue. | [WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | A `Link` in a line of text has an underline (K-11). A `Badge` has a word. The tones `pass`, `fail` and `warn` also have a square mark (K-3). |
| Keep a small palette: neutrals and one accent. Use the accent only for the most important thing. | [NN/g: Using colour to enhance design](https://www.nngroup.com/articles/color-enhance-design/) | Ink and paper make most of the surface. The seal goes only to the one seal `Button` of a page, the focus ring and one mark (C-3). An error uses its own colour, its icon and its word (C-4, K-5). |
| Name colours by role on a stepped scale (background, border, solid, text), not by hue. | [Radix: Understanding the scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) | Tokens such as `--ui-color-seal` and `--ui-color-muted`. Dark mode changes the values and keeps the names. |
| In dark mode, do not put pure white on near-black, dim the images, and give a manual override. | [web.dev: prefers-color-scheme](https://web.dev/articles/prefers-color-scheme), [NN/g: Dark mode](https://www.nngroup.com/articles/dark-mode/) | **Rejected in part (K-10): the library does not dim a picture.** Dark-mode text is `#F5F5F5`, not `#FFFFFF`. A picture keeps its own tones in both modes. `ModeSwitch` follows the system until the user changes it. |
| Support forced-colours mode with system colours and real borders. | [MDN: forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors) | `Button` adds a `ButtonText` border when `forced-colors: active`, because the browser removes shadows and backgrounds. |
| APCA is information only. It is a draft and is not part of WCAG 2.2. | [APCA project](https://git.apcacontrast.com/) | The contrast report can show an APCA value. A component passes or fails on WCAG 2.2 only. |


The palettes of the library and the contrast of each pair are in [../colour.md](../colour.md).
