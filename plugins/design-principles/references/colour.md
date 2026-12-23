---
description: "Colour and contrast principles with a source and a check: the WCAG 2.2 ratios, colour roles, one accent, dark mode and forced colours."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Colour and contrast

Bottom line: each text pair passes the Web Content Accessibility Guidelines (WCAG) 2.2 at the middle level (AA), in each mode. Name colours by role, keep one accent, and never use colour as the only cue.

| ID | Principle | Source | How to check |
|---|---|---|---|
| COL-01 | Body text needs a contrast of 4.5:1 or more. Large text (24 px, or 18.5 px bold) needs 3:1 or more. Do not round a ratio up. | [WCAG 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Run `ui_principles.contrast` on each text pair, in light mode and in dark mode. A ratio of 4.49 is a fail. |
| COL-02 | Control edges, states and the focus indicator need 3:1 or more against the colours next to them. | [WCAG 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | Run `ui_principles.contrast` with `--need 3` on the edge of each field, the track of each switch and the focus ring. |
| COL-03 | Never use colour as the only signal. An inline link needs a second cue. | [WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | Look at the screen in greyscale. A link in a line of text has an underline. A status has a word or a shape. |
| COL-04 | Keep a small palette: neutrals and one accent. Use the accent only for the most important thing. | [NN/g: Using colour to enhance design](https://www.nngroup.com/articles/color-enhance-design/) | Count the uses of the accent on one screen. Each use marks the main action or the current item. An error has its own colour. |
| COL-05 | Name colours by role on a stepped scale (background, border, solid, text), not by hue. | [Radix: Understanding the scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) | Read the names of the colour variables. `--text-muted` is a role. `--grey-500` in a component is a finding. Dark mode changes the values and keeps the names. |
| COL-06 | In dark mode, do not put pure white on near-black, dim the images, and give a manual override. | [web.dev: prefers-color-scheme](https://web.dev/articles/prefers-color-scheme), [NN/g: Dark mode](https://www.nngroup.com/articles/dark-mode/) | The dark text is off-white, a bright picture does not glare, and a setting offers light, dark and system. |
| COL-07 | Support forced-colours mode with system colours and real borders. | [MDN: forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors) | Emulate `forced-colors: active` in the browser tools. Each button and field keeps an edge, because the browser removes shadows and backgrounds. |
| COL-08 | The Accessible Perceptual Contrast Algorithm (APCA) is information only. It is a draft and is not part of WCAG 2.2. | [APCA project](https://git.apcacontrast.com/) | A report passes or fails a pair on the WCAG 2.2 ratio only. |
